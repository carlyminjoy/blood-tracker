# Private Sites Garmin adapter

Source synced from published Sites commit `3708878a9195be514cbe77a225585d388174f45e`.
This adapter relies on the Sites gateway verifying and setting `oai-authenticated-user-id`.
It must not be exposed on an ordinary server that accepts this header from clients.
GitHub Pages is static and does not run this adapter. Supabase auth is preserved in the
GitHub frontend; a Supabase JWT-verified backend adapter is still needed for live Garmin
connections there. The legacy connection scripts are intentionally not loaded there.

Run the mocked upstream and session-isolation tests with:
`node --test server/sites/garmin.test.mjs`.
