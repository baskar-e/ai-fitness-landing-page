import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());
const required = [
  "SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "MAILERLITE_API_KEY",
  "MAILERLITE_WEBHOOK_SECRET",
];
const missing = required.filter((key) => !process.env[key]?.trim());
if (missing.length) {
  console.error(`Missing server settings: ${missing.join(", ")}`);
  process.exitCode = 1;
} else {
  console.log("Required server settings are present (values are hidden).");
}
for (const key of ["SITE_URL", "SUPABASE_URL"]) {
  const value = process.env[key];
  if (!value) continue;
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error();
  } catch {
    console.error(`${key} must be an absolute HTTP or HTTPS URL.`);
    process.exitCode = 1;
  }
}
for (const key of ["MAILERLITE_WAITLIST_GROUP_ID", "MAILERLITE_FEEDBACK_GROUP_ID"]) {
  if (!process.env[key]?.trim()) {
    console.warn(`${key} is unset; group-based email automations will not run for this form.`);
  }
}
