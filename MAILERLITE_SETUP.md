# Spiritarc MailerLite setup

## Production settings

Open Vercel environment variables for the `spiritarc` project and select Production for each variable:

| Variable | Value to enter |
| --- | --- |
| `MAILERLITE_API_KEY` | API token from MailerLite > Integrations > MailerLite API > API > Use > Generate new token. |
| `MAILERLITE_WAITLIST_GROUP_ID` | Numeric ID of your waitlist group. |
| `MAILERLITE_FEEDBACK_GROUP_ID` | Numeric ID of your beta group. |
| `MAILERLITE_WEBHOOK_SECRET` | Secret of the unsubscribe webhook configured below. This is separate from the API token. |

`SITE_URL=https://spiritarc.fit` is optional because the code defaults to that URL.
The table names default to `waitlist_signups` and `beta_feedback`; set the
`SUPABASE_*_TABLE` overrides only if your database uses different names.

## MailerLite configuration

1. Create the two subscriber groups if they do not already exist.
2. In Subscribers > Fields, create a Number field named `waitlist_position`.
   Confirm its API key matches `waitlist_position` exactly.
3. For welcome emails, create and activate an automation triggered by
   **Joins a group** for each relevant group.
4. In Integrations > MailerLite API > Webhooks, configure an enabled webhook:
   - URL: `https://spiritarc.fit/api/mailerlite/webhook`
   - Event: `subscriber.unsubscribed`
   - Batching: off (`batchable: false`)
   - Copy that webhook's secret into `MAILERLITE_WEBHOOK_SECRET` in Vercel.
