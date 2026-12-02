import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const appRootIndex = args.indexOf("--app-root");
if (appRootIndex !== -1 && !args[appRootIndex + 1]) throw new Error("--app-root requires the Android repository path.");
const appRoot = resolve(appRootIndex === -1 ? resolve(root, "../FitAura") : args[appRootIndex + 1]);
const check = args.includes("--check");
const read = (file) => readFile(resolve(appRoot, file), "utf8");
const [allowanceSource, config, contacts, expoSource, legalSource] = await Promise.all([
  read("supabase/functions/_shared/aiAllowances.ts"), read("src/constants/config.ts"),
  read("src/constants/support.ts"), read("app.json"), read("docs/legal/public-preview/website-content.json"),
]);
const capture = (source, pattern, label) => {
  const value = source.match(pattern)?.[1];
  if (!value) throw new Error(`Cannot read ${label}; review the app source format before syncing.`);
  return value;
};
const allowances = Object.fromEntries(["free", "pro", "elite"].map((tier) => {
  const block = capture(allowanceSource, new RegExp(`\\b${tier}:\\s*\\{([^}]+)\\}`), tier);
  return [tier, Object.fromEntries(["program", "meal_plan", "coach"].map((feature) => [feature, Number(capture(block, new RegExp(`\\b${feature}:\\s*(\\d+)`), `${tier}.${feature}`))]))];
}));
const platforms = JSON.parse(expoSource).expo.platforms;
if (JSON.stringify(platforms) !== '["android"]' || !/formCorrection:\s*false/.test(config) || !/mealReplacement:\s*false/.test(config)) {
  throw new Error("Release scope changed: review the website's platform, form correction, and meal replacement copy before syncing.");
}
const app = {
  name: capture(config, /name:\s*'([^']+)'/, "app name"),
  platforms,
  supportEmail: capture(contacts, /SUPPORT_EMAIL\s*=\s*'([^']+)'/, "support email"),
  privacyEmail: capture(contacts, /PRIVACY_EMAIL\s*=\s*'([^']+)'/, "privacy email"),
  allowances,
};
if (app.name !== "SpiritArc") throw new Error("App branding changed; review the complete website before syncing.");
// Copy generated legal output verbatim; policy text is maintained in the app repository.
JSON.parse(legalSource);
for (const [file, expected] of [["src/content/app.json", JSON.stringify(app, null, 2) + "\n"], ["src/content/legal/website-content.json", legalSource]]) {
  const target = resolve(root, file);
  if (check) {
    const actual = await readFile(target, "utf8");
    if (actual !== expected) throw new Error(`${file} differs from the app. Run npm run sync:app -- --app-root <path>.`);
  } else {
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, expected);
  }
}
console.log(check ? "App allowances, contacts, release scope, and generated legal content match." : "Synchronized app allowances, contacts, and generated legal content. Legal review status is unchanged.");
