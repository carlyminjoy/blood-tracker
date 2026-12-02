# Accounts and private workspaces

The existing static app is progressively modularised: `src/app.js` and `src/index.html`
are now authoritative for those two files. New auth and persistence code is strict
TypeScript under `src/auth/`. `npm ci && npm run typecheck && npm test && npm run build`
checks and builds them into `dist`. Other legacy assets in `dist` remain unchanged.

Supabase email/password authentication gates application startup. Each account has
one JSON workspace, preserving the existing imported marker schema and action plan.
The primary key is the authenticated user's UUID. Database RLS checks ownership on
select, insert, update and delete. Only a publishable key is bundled in the browser.

Writes are serialised and compare the last loaded revision. A concurrent write is
reported, never silently overwritten. Failed saves remain in memory with retry and
download options, and block ordinary sign-out. Closing the tab can still lose unsaved
changes; a before-unload warning is registered. No health data is automatically
copied from the old shared localStorage workspace into a newly registered account.

## Hosted database rollout

Applied migrations: `add_optional_record_ownership` and
`create_private_forma_workspaces`. SQL copies are under `supabase/sql`.
Existing ingestion tables received nullable `user_id` columns and indexes only.
Their existing grants, policies and sync jobs were not changed.

Historical and incoming legacy sync rows remain unassigned. A trusted administrator
must verify the owner's authenticated UUID before backfilling that owner's records
and configuring each ingestion integration to write its owner UUID. Never assign
all unowned records to the first registrant. This commit does not implement that
linking flow or expose legacy sync data to newly registered users.

Legacy Garmin credential scripts are not loaded in this account-based entry point:
their shared-device credential storage and server routes are not tenant isolated.
File-based wearable and blood imports remain available after login.

## Deployment and manual verification

Use Supabase's email provider configuration; sign-up confirmation follows project
settings. Confirm the email, then return to the site and sign in. Configure the
Supabase Site URL/allowed redirects for the deployed domain. No account is created
by the build or tests. Password recovery UI is not part of this change.

Before rollout, sign up with two test accounts and verify: imports survive reload,
sign-out removes visible health data, the second account starts empty, and switching
devices works. Test an offline save and a simultaneous two-tab edit. Automated tests
cover validation, write ordering, failed writes and optimistic concurrency, but do
not substitute for email delivery and real-account end-to-end tests.
