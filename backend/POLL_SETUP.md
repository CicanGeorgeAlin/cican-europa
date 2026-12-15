# CICAN EUROPA poll deployment

## 1. Create the services
- Create a Supabase project.
- Create a Cloudflare Turnstile widget for the exact hostname `cicangeorgealin.github.io`.
- Use the Turnstile action name `cican_europa_vote`.

## 2. Create the table
Run `backend/supabase-poll.sql` in the Supabase SQL Editor.

## 3. Configure Edge Function secrets
Set these Supabase Edge Function secrets:
- `SUPABASE_URL`: project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: service-role key. Server-side secret only.
- `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile secret.
- `ALLOWED_ORIGIN`: `https://cicangeorgealin.github.io`.

## 4. Deploy
From the repository root, install/use the Supabase CLI, link the project, then deploy:
```sh
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set SUPABASE_URL=YOUR_URL SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY TURNSTILE_SECRET_KEY=YOUR_TURNSTILE_SECRET ALLOWED_ORIGIN=https://cicangeorgealin.github.io
supabase functions deploy cican-poll
```
The repository's `supabase/config.toml` disables the gateway JWT requirement for this public function. The handler independently restricts the Origin, validates the Turnstile token server-side, and accesses the table using the server-side service-role key.

## 5. Configure the static page
In `index.html`, replace:
- `https://YOUR-PROJECT.supabase.co` with the Supabase project URL.
- `YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY` with the project's publishable/anon key.
- `YOUR_TURNSTILE_SITE_KEY` in both the JavaScript constant and the Turnstile widget attribute with the public site key.

Only public keys belong in the static page. Never put service-role or Turnstile secret keys there.

## 6. Test before announcing the poll
- Confirm the results request works when no votes exist.
- Submit one vote for each option from separate browser profiles.
- Confirm percentages add to 100% when there are votes.
- Retry the same browser identifier and confirm the duplicate is rejected.
- Test an expired/invalid Turnstile token and confirm it is rejected.
- Inspect browser network requests to ensure no secret key is exposed.

## Privacy and integrity limits
This is a voluntary, self-selected public poll, not a representative survey or official ECB vote. A browser-generated identifier and CAPTCHA reduce casual duplicate and automated submissions but do not establish a person's identity or guarantee one person, one vote. Do not collect names, email addresses or unnecessary personal data. Publish a short privacy notice before activation and set a retention/deletion policy for poll data.
