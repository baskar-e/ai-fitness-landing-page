import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const root = path.resolve("src");

// Load the real route and helpers with isolated, mocked service boundaries.
function loadRoute(name, { env = {}, database, sync = async () => {} } = {}) {
  const cache = new Map();
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const mod = { exports: {} };
    cache.set(file, mod);
    const code = ts.transpileModule(readFileSync(file, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    const localRequire = (id) => {
      if (id === "@/lib/supabase-server") return { createSupabaseServerClient: () => database };
      if (id === "@/lib/mailerlite") return { syncMailerLiteSubscriber: sync, getMailerLiteGroupId: () => "test-group" };
      if (id.startsWith("@/")) return load(path.join(root, `${id.slice(2)}.ts`));
      if (id.startsWith(".")) return load(path.resolve(path.dirname(file), `${id}.ts`));
      return require(id);
    };
    vm.runInNewContext(code, {
      exports: mod.exports, module: mod, require: localRequire,
      process: { env }, console: { error() {} }, Buffer, Error, SyntaxError,
    }, { filename: file });
    return mod.exports;
  }
  return load(path.join(root, "app/api", name, "route.ts"));
}

function request(body, headers = {}) {
  return new Request("https://spiritarc.fit/api/test", {
    method: "POST", body, headers: { "Content-Type": "application/json", ...headers },
  });
}

function fakeDatabase() {
  const rows = new Map();
  const deletes = [];
  let inserts = 0;
  return {
    rows, deletes, get inserts() { return inserts; },
    from(table) {
      let payload;
      let email;
      let deleting = false;
      const query = {
        select() { return query; },
        eq(_key, value) { email = value; return query; },
        maybeSingle: async () => ({ data: rows.get(`${table}:${email}`) || null, error: null }),
        insert(value) { payload = value; return query; },
        delete() { deleting = true; return query; },
        single: async () => save(),
        then(resolve, reject) { return Promise.resolve(deleting ? remove() : save()).then(resolve, reject); },
      };
      function save() {
        const data = { id: ++inserts, ...payload };
        rows.set(`${table}:${payload.email}`, data);
        return { data, error: null };
      }
      function remove() { deletes.push([table, email]); return { error: null }; }
      return query;
    },
  };
}

for (const route of ["waitlist", "feedback"]) {
  test(`${route}: malformed inputs return 400`, async () => {
    const api = loadRoute(route);
    for (const body of ["{", "null", "[]", '{}', '{"email":"invalid"}']) {
      assert.equal((await api.POST(request(body))).status, 400);
    }
  });

  test(`${route}: missing configuration is a generic 503`, async () => {
    const api = loadRoute(route, { database: fakeDatabase() });
    const response = await api.POST(request('{"email":"test@example.com"}'));
    assert.equal(response.status, 503);
    assert.doesNotMatch(await response.text(), /MAILERLITE|SUPABASE|KEY/);
  });

  test(`${route}: retry recovers MailerLite failure without a duplicate row`, async () => {
    const database = fakeDatabase();
    const calls = [];
    const api = loadRoute(route, {
      database, env: { MAILERLITE_API_KEY: "test-only" },
      sync: async (value) => {
        calls.push(value);
        if (calls.length === 1) throw new Error("provider error containing private data");
      },
    });
    const body = '{"email":" Test@Example.com "}';
    const failed = await api.POST(request(body));
    assert.equal(failed.status, 500);
    assert.doesNotMatch(await failed.text(), /private data/);
    const retry = await api.POST(request(body));
    assert.equal(retry.status, 200);
    assert.equal((await retry.json()).alreadyJoined, true);
    assert.equal(database.inserts, 1);
    assert.equal(calls.length, 2);
    assert.equal(calls[1].email, "test@example.com");
    if (route === "waitlist") assert.equal(calls[1].fields.waitlist_position, 1);
  });
}

test("webhook: rejects unsigned, tampered, and malformed signatures", async () => {
  const api = loadRoute("mailerlite/webhook", { env: { MAILERLITE_WEBHOOK_SECRET: "test-secret" } });
  const body = '{"event":"subscriber.unsubscribed","email":"test@example.com"}';
  const signature = createHmac("sha256", "test-secret").update(body).digest("hex");
  assert.equal((await api.POST(request(body))).status, 401);
  assert.equal((await api.POST(request(`${body} `, { Signature: signature }))).status, 401);
  assert.equal((await api.POST(request(body, { Signature: `${signature}garbage` }))).status, 401);
});

test("webhook: validates the payload and deletes only authenticated unsubscribe emails", async () => {
  const database = fakeDatabase();
  const api = loadRoute("mailerlite/webhook", { database, env: { MAILERLITE_WEBHOOK_SECRET: "test-secret" } });
  async function send(body) {
    const signature = createHmac("sha256", "test-secret").update(body).digest("hex");
    return api.POST(request(body, { Signature: signature }));
  }
  assert.equal((await send("null")).status, 400);
  assert.equal((await send('{"event":"subscriber.created"}')).status, 200);
  assert.equal(database.deletes.length, 0);
  assert.equal((await send('{"event":"subscriber.unsubscribed","email":" Test@Example.com "}')).status, 200);
  assert.deepEqual(database.deletes, [["waitlist_signups", "test@example.com"], ["beta_feedback", "test@example.com"]]);
});
