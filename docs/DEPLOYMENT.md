# REVERS CANADA — Deployment runbook

## Contrôle après publication du 26 décembre 2026

La tâche `confirm` interroge par défaut `https://reverscanada.ca` pendant quinze minutes au maximum, hors dernière requête en cours. Si `REVERS_COOLIFY_ORIGIN` désigne un autre hôte, vérifier séparément le domaine public. Pour chaque URL, exiger HTTP 200, `ok=true`, le service `revers-canada-web` et le SHA complet de la version attendue sur `/healthz` et `/readyz`.

La requête HEAD de disponibilité vérifie les colonnes du formulaire sans lire de fiches. Elle ne valide ni le droit d’écriture ni la contrainte unique. Une réponse négative demande une vérification de la configuration et de la base par leur responsable.

## Dernière acceptation publique — 2026-12-12

- Read-only GitHub Actions 48939113505 : DNS apex/www résolus vers 209.145.49.63; HTTPS root HEAD sur apex et www passe validation TLS; /healthz fournit ok:true et release=8277e52983da022872666afa3e62d5c6d6629e1e, identique à main.
- /readyz renvoie HTTP 503 : ok:false, service reverscanada-web, release=8277e52983da022872666afa3e62d5c6d6629e1e. Le workflow d'acceptation est rouge sur le gate readiness, pas sur DNS/TLS/SHA.
- Le code main src/routes/readyz.ts vérifie env PUBLIC_SITE_URL, REVERS_SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY puis fait SELECT id sur contacts avec timeout 3.5 sec; tout échec renvoie 503. La raison spécifique est volontairement masquée publiquement.
- O-09 Coolify et/ou O-11 Supabase/migrations sont les déblocages à examiner par l'opérateur; aucune variable/secret n'a été vue ou modifiée et aucune base n'a été consultée.
- O-12 : run planifié 48927953341 a SUCCESS de garde-fou mais URL/token sont vides et aucune requête POST n'a été émise.
- Aucune publication/activation n'est déclarée prête; aucun deploy, DNS edit, secret, migration, email, paiement ou message externe effectué. Drive disabled admin.
## Recontrôle live — 2026-12-12

- Main SHA `8277e52983da022872666afa3e62d5c6d6629e1e`, CI [47605401413](https://github.com/takatakca/revers-canada-hope/actions/runs/47605401413) SUCCESS. PR #11 exact head `f254c73557c7fa92c4e61ab2b6fb22bfa0d95cc1` : runs 48908751792/48908751813 (push), 48908755860/48908755888 (PR) SUCCESS. PR #12 head `d1f3c7068b647c07819ed1336cbc1fe47164ff31`, run 48859014935 SUCCESS.
- Confirm Coolify [47605476765](https://github.com/takatakca/revers-canada-hope/actions/runs/47605476765) FAILURE le 2026-12-06 après 60 tentatives sur l'ancien origin preview sslip.io; le body /healthz est vide. Ce run n'a pas interrogé https://reverscanada.ca et n'est pas une mesure du site public actuel.
- Run planifié worker [48927953341](https://github.com/takatakca/revers-canada-hope/actions/runs/48927953341) SUCCESS, mais log : SITE_URL vide, WORKER_TOKEN vide, message outbox not configured, `exit 0` avant POST. Aucun événement livré; O-12 non configuré.
- DNS : le runner ne résout pas apex/www et ne résout pas non plus github.com/google.com/cloudflare-dns.com/dns.google. C'est une incapacité du résolveur de cet environnement, pas un verdict DNS public. Les demandes HTTPS locales ne fournissent aucun handshake TLS ni HTTP. `/healthz.release`, `/readyz` et le SHA servi sont non vérifiés.
- Aucun `REVERS_COOLIFY_ORIGIN=https://reverscanada.ca` n'a été présumé ou changé. Pas de dispatch manuel, deploy, DNS change, secret, migration, email ou POST worker effectué.
- Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE`. O-09 runtime Coolify, O-10 Stripe webhook, O-11 project/migrations Supabase, O-12 worker URL/token restent owner-gated.



## Preuve de session — 2026-12-11

- PR #11 code/test SHA `02d4e7d55d3319a601b3904997bbd80b2e2a97ef` : REVERS CI 48908525934 et 48908532972 **SUCCESS**; PostgreSQL 48908525959 et 48908532983 **SUCCESS**. Le présent commit est documentation seulement; son CI exact-head doit être vérifié.
- PR #12 head `d1f3c7068b647c07819ed1336cbc1fe47164ff31` : REVERS CI 48859014935 **SUCCESS**.
- Requêtes du runner : apex reverscanada.ca et www.reverscanada.ca sans résultat getent; curl exit 6 pour https://reverscanada.ca/, /healthz, /readyz et www. Aucun handshake TLS ni réponse HTTP n'a été établi.
- Le résultat ne prouve pas NXDOMAIN ou indisponibilité du site pour le public. Il ne prouve surtout pas le SHA déployé, le TLS externe ou le /readyz public. État production = **NON CERTIFIÉ**.
- Aucun déploiement/accès Coolify, modification DNS, secret, migration de production ou action sur la base n'a été exécuté. PR #11 draft non fusionnée; PR #12 ouverte non fusionnée.
- Google Drive DISABLED_BY_ADMIN / NOT_AVAILABLE; journal de reprise et handoff sont sur GitHub uniquement.


## Contrôle d'accès et état DNS — 2026-12-11

- PR #11 source/test head 01cbffe043783cb02e9c2e3b78c538a8683963fa: [REVERS CI 48908047975](https://github.com/takatakca/revers-canada-hope/actions/runs/48908047975) SUCCESS; [PostgreSQL 48908047972](https://github.com/takatakca/revers-canada-hope/actions/runs/48908047972) SUCCESS. Un commit documentaire succède à ce SHA; vérifier ses propres workflows avant d'annoncer ce dernier head comme CI vert.
- PR #12 exact head d1f3c7068b647c07819ed1336cbc1fe47164ff31: [REVERS CI 48859014935](https://github.com/takatakca/revers-canada-hope/actions/runs/48859014935) SUCCESS.
- DNS observé dans cette session : ni reverscanada.ca ni www.reverscanada.ca ne donnent de réponse via getent; les demandes HTTPS racine, /healthz, /readyz et www échouent avec curl exit 6 « Could not resolve host ». Ce résultat décrit l'accès depuis le runner, pas un statut autoritatif du site.
- Pas de réponse HTTP : ne pas déclarer le domaine hors ligne, et ne pas certifier le release SHA, TLS ni /readyz tant qu'une sonde publique indépendante réussie ne le confirme pas.
- Aucune action de déploiement, DNS, secret, migration de production ou utilisation de Coolify n'a été faite. PR #11 reste draft; PR #12 reste ouverte/non fusionnée.
- Google Drive indisponible administrativement (DISABLED_BY_ADMIN / NOT_AVAILABLE); la documentation de cette session se trouve dans WORKLOG + handoff GitHub, pas dans Drive.

Production target: `https://reverscanada.ca` (domain confirmed by owner, not live-verified). Hosting architecture from repository: MochaHost cPanel / Passenger Node.js 22, immutable Nitro builds performed by GitHub Actions.

## Automatic publication
1. Every push to `main` triggers `REVERS CI`; it currently runs `npm install` (temporary while an out-of-sync lockfile is repaired), migration verification, typecheck, lint and production build.
2. After a successful **push** CI from the same repository's `main`, the deploy workflow runs with `workflow_run`, checking out the exact validated `head_sha`.
3. The deploy job verifies configuration, performs its own quality gates, bundles and uploads `.output`, switches `CURRENT`, restarts Passenger, and checks both endpoints.
4. Health must report `{ ok: true, release: "<exact validated SHA>" }`, and readiness must return `ok: true`; otherwise rollback to `PREVIOUS`, or remove `CURRENT` on an unsuccessful first deployment.
5. Manual workflow dispatch is reserved for authorized operator recovery. Do not use it to bypass failed CI; assess the commit first.

## Required GitHub environment: production
In `https://github.com/takatakca/revers-canada-hope/settings/environments`, set:
- `MOCHAHOST_HOST` (currently confirmed **missing**), `MOCHAHOST_USER`, `MOCHAHOST_SSH_PORT`.
- `MOCHAHOST_APP_ROOT` (must be an application subdirectory within `/home/...`, not `/home`).
- `MOCHAHOST_SSH_PRIVATE_KEY`, `MOCHAHOST_KNOWN_HOSTS` (verified SSH host key, not disabled host checking).
- `REVERS_PRODUCTION_URL=https://reverscanada.ca`.

Never store values in source or build logs. Existing credentials for other TAKATAK projects are not proof of REVERS authorization or path.

## Required cPanel runtime environment
- `PUBLIC_SITE_URL=https://reverscanada.ca`
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- `REVERS_SESSION_SECRET`
- TAKATAK: `TAKATAK_API_BASE_URL`, `TAKATAK_EXPERIENCE_LAUNCH_URL`, `TAKATAK_REVERS_SERVICE_TOKEN`, `TAKATAK_REVERS_HMAC_SECRET`, `REVERS_OUTBOX_WORKER_TOKEN`
- When donations enabled: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.
- Public build-time configuration needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` if the browser connects to Supabase.

Apply migrations separately in the **correct project**, verify RLS and outbox worker. No build or dependency installation should occur on MochaHost.

## Verification / rollback
1. Check GitHub Actions `REVERS CI` and `Deploy REVERS CANADA to MochaHost` conclusions, not just job starts.
2. `curl -fsS https://reverscanada.ca/healthz` — `release` must equal deployed git SHA.
3. `curl -fsS https://reverscanada.ca/readyz` — `ok` true and HTTP 200.
4. Check public pages, contact, newsletter, Stripe signed webhook (test mode) and TAKATAK exchange with authorized test accounts.
5. On production failure, the workflow restores `PREVIOUS` and restarts Passenger. If the first deployment is unhealthy, it removes the bad `CURRENT` pointer.
6. Preserve server logs and last-good release for incident response; do not force deploy a failed build.

## Current evidence
- `REVERS CI` run [38610837318](https://github.com/takatakca/revers-canada-hope/actions/runs/38610837318): success, commit `ede77977`.
- Deploy run [38610837590](https://github.com/takatakca/revers-canada-hope/actions/runs/38610837590): failed before uploading because of missing `MOCHAHOST_HOST`.
- Production release: **unverified**.

## Lockfile drift warning

CI run [38613420293](https://github.com/takatakca/revers-canada-hope/actions/runs/38613420293) failed because the package-lock.json does not satisfy package.json (`npm ci` EUSAGE, missing @supabase/supabase-js, nitro, stripe and transitive dependencies). We have temporarily restored the previously passing `npm install` step. On an authorized Node 22/npm 10 environment, regenerate and commit the correct lockfile, then change both workflows back to `npm ci` and verify the build. Do not claim deterministic supply-chain locking until this succeeds.

## Real database readiness gate

`/readyz` now checks the operational `contacts` table using server-side credentials with a 3.5-second abort timeout. It returns HTTP 503 on failed connectivity or missing migration instead of claiming readiness from the presence of environment variables. The public response reveals no secret configuration detail or contact record. Ensure the correct REVERS Supabase project is ready before deploying; this is intentional and may block activation until migration and network access are fixed.

## Atomic release activation and retention

The deployment writes `CURRENT.next` and uses atomic `mv` to switch the live release pointer. Retention preserves every release referenced by `CURRENT` or `PREVIOUS` even if it falls outside the newest five other releases. The upload uses an immutable commit directory; health checks verify that exact commit. Remote tests still require working SSH/cPanel credentials.

## Deterministic lockfile restored

The [Repair REVERS npm lockfile run 38615786073](https://github.com/takatakca/revers-canada-hope/actions/runs/38615786073) successfully regenerated/verified the npm lockfile with Node 22, producing commit `8f3ba2b`. The main CI and deployment install steps were restored to `npm ci --no-audit --no-fund`. Verify that normal install scripts work on the current main CI, not only the repair job's `--ignore-scripts` validation.


## TAKATAK outbox delivery

A separate [scheduled GitHub Actions workflow](../.github/workflows/deliver-takatak-outbox.yml) calls `POST https://reverscanada.ca/api/internal/takatak/outbox` approximately every 30 minutes, or on operator-requested `workflow_dispatch`. GitHub Actions schedules are best-effort; they may be delayed under load, so delivery latency is **not guaranteed**. The workflow requires **two production GitHub secrets**: `REVERS_PRODUCTION_URL=https://reverscanada.ca` and `REVERS_OUTBOX_WORKER_TOKEN` (minimum 32 characters, equal to the cPanel runtime worker token). If either is missing, scheduled iterations log "not configured" and do no work. The handler obtains pending events from the operational database and signs HMAC events server-side with TAKATAK credentials. No event payload, personal data, or tokens are printed to GitHub logs. Test a real queued event and check delivered status before claiming that TAKATAK is connected.


## Stale-release guard

The deploy workflow compares the *validated* CI head SHA with the **current** `origin/main` SHA before reading secrets or uploading a build. If another agent has already pushed a newer main commit, the old release is rejected rather than rolling production backward. An explicit operator dispatch also needs to target the current main release. `MOCHAHOST_APP_ROOT` must point to an application subdirectory **below** the account's home directory, not directly to `/home/<account>`.

## Required recurring-donation migration (2026-10-15)

Before enabling monthly Stripe subscriptions, apply `supabase/migrations/20261015131500_revers_recurring_invoices.sql` to **REVERS operational Supabase only**, after confirming migration history. This creates server-only `revers_recurring_invoices` with unique Stripe invoice IDs and adds Stripe subscription identity/status to the donation intent. Update the signed Stripe webhook subscriptions to `invoice.payment_succeeded`, `invoice.payment_failed`, `customer.subscription.updated`, `customer.subscription.deleted` in addition to previously configured events. Test live signed webhook delivery in Stripe test mode and duplicate/out-of-order invoice events. If the database schema is missing, handlers return 500 so Stripe can retry; do not silence these failures.

**Fail-closed monthly billing gate:** `isStripeConfigured` now reports `monthlyConfigured=false` when the REVERS `revers_recurring_invoices` table cannot be queried, and `createDonationCheckout` independently refuses monthly Checkout until it can query the ledger. No subscription can start without the private renewal-recording schema.

## Public-form database lockdown

Apply the file `supabase/migrations/20261015133000_lock_down_public_form_writes.sql` after `20261015131500_revers_recurring_invoices.sql`, **only in REVERS operational Supabase**, never shared TAKATAK production. Then verify browser anon INSERT is denied for `contacts`, `newsletter_subscribers` and `donation_intents`; repeat legitimate server-only contact/newsletter/donation submissions to confirm service-role writes and no confidential read access. Keep service-role secret in runtime only. The SQL is committed but was **not applied** from this agent session.

## Most recent pipeline evidence (2026-10-15)
[CI 38776928312](https://github.com/takatakca/revers-canada-hope/actions/runs/38776928312) passed for `dcd339c04cb19f138c0e4ccc0e28a66c2d4881a6`. [Deploy 38777067780](https://github.com/takatakca/revers-canada-hope/actions/runs/38777067780) failed at missing `MOCHAHOST_HOST` before upload. No live version switch, rollback, or production health check occurred. Do not confuse a queued deployment or scheduled outbox workflow with a verified publication.


## Restricted support console runtime settings
- Optional server-only `REVERS_SUPPORT_ADMIN_IDENTITY_IDS`: comma-separated **TAKATAK master identity UUIDs** assigned by the REVERS operator. Empty means no admin can view any requests. This is a temporary, explicit product-role delegation until TAKATAK's REVERS-specific administration entitlement is available; TAKATAK remains sole identity issuer.
- The assigned operator must first complete the ordinary TAKATAK `revers_access` launch/exchange and hold a valid ten-minute signed REVERS product cookie. An arbitrary matching UUID in the browser is never sufficient.
- `/admin/support` is deliberately unlisted and `noindex`. Its GET/PATCH API reads/writes the REVERS `contacts` table with the server-only service role, filters `source=REVERS_CANADA_GAR` and checks operator authorization for every request. PATCH requires `Origin` matching `PUBLIC_SITE_URL`.
- Do not enable the console until the correct REVERS Supabase migrations and RLS restrictions are verified. Acceptance: an anonymous caller and ordinary TAKATAK user both receive 403, a delegated authenticated operator can read and update `new → reviewed → archived`, and stale status updates return 409.
- Revocation: remove the UUID from the server setting and restart Passenger, or expire the signed REVERS product session (max ten minutes). Confirm revocation with an API 403.


## Newsletter unsubscribe integration
- Configure cPanel server-only `REVERS_NEWSLETTER_UNSUBSCRIBE_SECRET` with a **stable 32+ character high-entropy secret**. Do not expose it in a Vite/browser variable or GitHub source. Rotation invalidates issued unsub links until old-version verification is implemented.
- For each verified outgoing email, the REVERS server creates `createUnsubscribeToken(subscriber.id, process.env.REVERS_NEWSLETTER_UNSUBSCRIBE_SECRET)` from `src/lib/newsletter/unsubscribe-token.ts`. Link to `https://reverscanada.ca/newsletter/unsubscribe?token=<signed token>`.
- Preview GET is non-mutating. Explicit POST to `/api/public/newsletter/unsubscribe` verifies the signed token, scopes `newsletter_subscribers` to `REVERS_CANADA_GAR`, and saves `consent=false`, `status=unsubscribed`. Replays are idempotent and anonymous email address guesses cannot unsubscribe anyone.
- A newsletter sender/ESP **is not yet integrated or configured**. Verify its list suppression, double opt-in as appropriate, and ability to include the per-subscriber signed unsubscribe link **before sending**.
- Existing opted-out emails are not reactivated by unauthenticated repeated footer submissions; reconfirmation with verified email ownership must be designed before permitting resubscription.
- Acceptance when REVERS Supabase is available: valid token changes real row; GET preview does not; invalid/tampered token cannot change any row; database service-role permissions and error behavior tested.


## Case-change audit migration (2026-10-15)
1. In the authorized **REVERS operational** Supabase project only, verify `contacts` has the known `new/reviewed/archived` status constraint. Do not run this SQL against TAKATAK STAGING, FESTI ICE, ALKAO or other shared tenants.
2. Apply prepared SQL `supabase/migrations/20261015235500_support_status_audit.sql` **after** `20261015131500_revers_recurring_invoices.sql` and `20261015133000_lock_down_public_form_writes.sql`, with the correct migration history.
3. Verify `revers_support_status_audit` RLS enabled and no `anon`/`authenticated` SELECT, INSERT, UPDATE or DELETE grants. Confirm `has_function_privilege('anon','public.revers_transition_support_status(uuid,text,text,uuid)','EXECUTE')` and the same for `authenticated` are both false.
4. With an authorized, delegated TAKATAK operator in a nonproduction test environment, transition a `REVERS_CANADA_GAR` case `new → reviewed`. Confirm exactly one audit row with old/new status and the verified server-side TAKATAK identity UUID. Repeat with stale expected status; expect HTTP 409 and no extra row. Simulate audit insertion failure in an isolated transaction; the status update must roll back. Unauthorized callers must see HTTP 403.
5. Confirm `GET /api/internal/revers/support?history=<contact UUID>` gives a private, no-store history of at most 50 entries solely to authorized operators; other REVERS source records must not appear.
6. Deploy only after correct GitHub MochaHost secrets, runtime settings, migrations and domain DNS/TLS are verified. Source CI [CI 38848287271](https://github.com/takatakca/revers-canada-hope/actions/runs/38848287271) passed; production [deployment 38848381314](https://github.com/takatakca/revers-canada-hope/actions/runs/38848381314) **failed before upload**, `MOCHAHOST_HOST` absent. Do not treat the scheduled TAKATAK outbox's success as production confirmation.

The SQL migration is committed but **not applied**; the Supabase CLI/database client was not available for a real Postgres execution in this session.


## Outbox worker durable-state verification — 2026-10-16
- Validated source `5fff67c33bcbe067149450409d7ecc76e8f67ccc` by [CI 38942916738](https://github.com/takatakca/revers-canada-hope/actions/runs/38942916738): worker checks errors on stale processing recovery and event claims, and acknowledges `delivered`/retry only after database confirms the matching row was updated. Any failed acknowledgement must be treated as at-least-once delivery; the TAKATAK receiving service must deduplicate by `eventId`.
- Production [MochaHost 38943041446](https://github.com/takatakca/revers-canada-hope/actions/runs/38943041446) **failed** at `Validate deployment configuration`: `Missing required deployment secret: MOCHAHOST_HOST`. **No files uploaded.** The scheduled workflow's green run may only mean it skipped due to missing `REVERS_PRODUCTION_URL` or worker token; it is not proof events were delivered.
- Once the correct REVERS host and database are connected, check: (1) generated event enqueued `pending`, (2) authorized worker POST changes row to `delivered`, (3) deliberate TAKATAK or Supabase failure increments `attempts` and schedules retry, (4) repeated same `event_id` cannot create two TAKATAK records, (5) failed database persistence makes worker endpoint 503; no worker-token or personal-data leak in logs.
- The 2026-10-16 direct DNS check for `https://reverscanada.ca/healthz` and `/readyz` failed name resolution in this runtime. Fix/verify authoritative DNS, TLS, MochaHost runtime configuration before declaring `/healthz.release` and `/readyz` successful.


## Directory update follow-up (2026-10-16)
- The verified-resource source changes on `48bf4f4534c8bd9b16faf22fe16419f02eda74d9` passed [CI 38943633417](https://github.com/takatakca/revers-canada-hope/actions/runs/38943633417). Publication is not implied by CI.
- Automatic [Deploy 38943739162](https://github.com/takatakca/revers-canada-hope/actions/runs/38943739162) was triggered as a consequence. Inspect its **terminal status and validation-step logs** before claiming any upload. If it again fails at `MOCHAHOST_HOST`, stop retrying unchanged secrets.
- After a real release, check `/ressources` in French/English, responsive/mobile keyboard navigation, external links (211, JuridiQC, Québec family mediation, Retraite Québec shared custody), and the explicit no-partnership/eligibility disclaimer.

## Coolify preview (vps2) — prepared 2026-10-26, production unchanged
- Application `reverscanada-preview` (uuid `awgyeyiknkiq2vwshfdlg3f6`) on Coolify server vps2 (`209.145.49.63`) builds `main` on every push (Coolify GitHub App). Build: Nixpacks, Node 22, `npm ci --no-audit --no-fund`, `npm run build` (`NITRO_PRESET=node-server`), start `node .output/server/index.mjs`, health check `/healthz`.
- Preview URL: `http://awgyeyiknkiq2vwshfdlg3f6.209.145.49.63.sslip.io`. Public Supabase values only; server secrets are absent, so `/readyz` is 503 and server-side features fail closed.
- `reverscanada.ca` still resolves to MochaHost `209.42.24.129` (reseller account `reverscanada`, older build). A Coolify release needs: server secrets in Coolify (names in "Required cPanel runtime environment"), migrations applied to the correct project, domains `reverscanada.ca` and `www.reverscanada.ca` attached to the application, then **only** the website A records changed to `209.145.49.63` (mail/MX/SPF/DKIM stay at MochaHost), then a redeploy so Traefik issues the certificate, then `/healthz` and `/readyz` checks on the real domain.

## Automatic publication since 2026-10-27
- **Coolify builds `main` itself** (application `reverscanada-preview`, GitHub App auto-deploy). `.github/workflows/confirm-coolify.yml` uploads nothing. After a successful `REVERS CI` push run it requires `/healthz.release` to equal the CI-validated SHA, which Coolify supplies as `SOURCE_COMMIT`.
- **Origin:** `vars.REVERS_COOLIFY_ORIGIN`, defaulting to the preview address. Set it to `https://reverscanada.ca` when the domain moves to Coolify; `/readyz` must then also return 200.
- **MochaHost publication** (`deploy-mochahost.yml`) is opt-in: automatic runs need the repository variable `REVERS_MOCHAHOST_DEPLOY=true` plus the `production` secrets listed above. Without that variable the job is skipped rather than failing at the secret check.

## Production on Coolify (2026-10-27)
`reverscanada.ca` and `www` point to Coolify vps2 (`209.145.49.63`); the application is `reverscanada`. Mail stays at MochaHost. Server secrets still missing: `SUPABASE_SERVICE_ROLE_KEY`, `REVERS_SESSION_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `TAKATAK_API_BASE_URL`, `TAKATAK_EXPERIENCE_LAUNCH_URL`, `TAKATAK_REVERS_SERVICE_TOKEN`, `TAKATAK_REVERS_HMAC_SECRET`, `REVERS_OUTBOX_WORKER_TOKEN`, `REVERS_SUPPORT_ADMIN_IDENTITY_IDS`, `REVERS_NEWSLETTER_UNSUBSCRIBE_SECRET`. Add them in Coolify as runtime-only variables, then set `REVERS_COOLIFY_ORIGIN=https://reverscanada.ca`.

## Owner checklist (2026-10-29)
The step-by-step owner actions for the Coolify release (keys, webhook events, migrations, GitHub secrets) are in `docs/OWNER_ACTIONS.md`.

## Reprise Taktak — 2026-12-05

- Audited current `main`: HEAD at start of this pass was `fe26e18594e239c006c172bfee5a4a45d27294f5`; that commit is documentation-only (merge of PR #8). GitHub reports its `REVERS CI` push run completed successfully. No open PRs or open issues were returned by repository searches.
- The newer deployment architecture supersedes the old README/hand-off MochaHost instructions: `reverscanada.ca` and `www` point to Coolify vps2, app `reverscanada`, auto-deploying `main`; MochaHost remains mail/cPanel only. MochaHost deploy is opt-in and is not the active website release path.
- Last dated live proof in the 2026-11-04 Google Drive hosting MAIN FILE: `https://reverscanada.ca/healthz` returned release `91c6618` (then-current main); `/readyz` was still HTTP 503 because owner activation items O-09/O-11 remained incomplete. The same Drive file was modified 2026-11-22 but records no completion of REVERS owner items. Fresh `/healthz` and `/readyz` requests could not be completed in this session because the web fetch endpoint could not access the site; current live release/readiness is NOT re-certified.
- Owner dependencies still recorded: O-09 Coolify runtime keys, O-10 Stripe webhook signing secret/events, O-11 apply only missing REVERS-specific migrations after checking migration history, O-12 GitHub worker secret + production URL and set `REVERS_COOLIFY_ORIGIN` only after C-09 proves readiness. C-09 depends on O-09/O-11. O-19 is needed if the agent is to use Coolify directly; the previous agent token was rotated/invalid. O-17 token rotation remains partly done.
- No credentials were available to this pass for the REVERS Supabase project, Stripe, or Coolify. No keys were created, deleted, expired, rotated, or replaced; no migration, payment, webhook, customer email, or external message was sent. No database was touched. MongoDB is not part of the intended stack; do not introduce it.
- Next safe sequence: owner completes O-09 and O-11 manually in the correct services; then run C-09 against the public production domain and prove exact `/healthz.release` plus `/readyz` HTTP 200; only then owner completes O-12. After that, run the full C-08 production smoke suite (forms, SMTP-only delivery, Stripe signed events, TAKATAK exchange/outbox, restricted support access) and record exact evidence. Do not mark 100% until each passes.

Signed: Taktak.

## Current release gate — 2026-12-08

- Latest working branch: feat/smtp-server-only (not deployed); production auto-deploy remains tied to main. Main SHA 8277e52983da022872666afa3e62d5c6d6629e1e; no merge/deployment performed.
- Contact submission idempotency migration 20261208010000_contact_submission_key.sql and UI/API wiring are committed on the feature branch. Migration is tested only in an isolated PostgreSQL 17 GitHub Actions service. It is not applied to production.
- Production Supabase project cmcbsbjxrrwtmxvcsbsg was not present in the connected Supabase project list. Do not target another project. Owner must restore the correct project access and complete O-09/O-11 before readiness can pass.
- Latest CI and PostgreSQL integration runs for the current branch head are queued/pending; no release certification until completed. /healthz and /readyz remain not live-certified.
- No SMTP credentials were configured or read; no real email sent. No deployment or merge.


## Current release certification — 2026-12-11

- Main baseline at this audit: 8277e52983da022872666afa3e62d5c6d6629e1e. The application changes in PR #11 and resource-directory changes in PR #12 are on feature branches and remain unmerged. No production deployment was triggered or performed from this session.
- PR #11 current head e0a8d60d7aafd9685d6e25ff239ab373fb54be9e: [REVERS CI 48802830633](https://github.com/takatakca/revers-canada-hope/actions/runs/48802830633) and [PostgreSQL integration 48802830629](https://github.com/takatakca/revers-canada-hope/actions/runs/48802830629) both SUCCESS.
- PR #12 head 8a93eb985bb7cdef754fc4a9bb6dcd7019d9c2b4: [REVERS CI 48801538896](https://github.com/takatakca/revers-canada-hope/actions/runs/48801538896) SUCCESS.
- Live DNS failed to resolve reverscanada.ca in this session. No HTTP response could be obtained from the root, /healthz or /readyz; the current production release and readiness are not certified. Historical project/Drive evidence from 2026-11-04 says /healthz release 91c6618 and /readyz HTTP 503.
- Coolify runtime settings (O-09), Stripe webhook settings (O-10), REVERS-only database migration review/application (O-11), and GitHub outbox worker settings (O-12) remain owner-managed prerequisites. Check the correct operational database ref cmcbsbjxrrwtmxvcsbsg; do not substitute another project.
- A green GitHub Actions build does not deploy a feature branch or certify the production website. SMTP transport tests use mocked failures; no production email was sent. Stripe, TAKATAK, support authorization and full production flows remain unverified.

Release gate remains closed until owner configuration, exact SHA health proof, /readyz HTTP 200, and authorized end-to-end integration tests pass. Do not dispatch deployment or merge these PRs without Matt's decision.



## Signed continuation — 2026-12-11 (after additional resource verification)

- PR #12 [Add verified Montréal father-support resources](https://github.com/takatakca/revers-canada-hope/pull/12) remains open/unmerged. Current head: `d1f3c7068b647c07819ed1336cbc1fe47164ff31`; its final commit changes only the signed audit note.
- The resource-directory implementation commit `d3690e5b594a96dcd331285d653b5de3a338c88c` passed [REVERS CI run 48858669962](https://github.com/takatakca/revers-canada-hope/actions/runs/48858669962): install, migration verification, TypeScript, lint, unit tests, build and output validation all succeeded.
- Updated the Pères Séparés inc. FR/EN card to disclose the organization's published annual membership fee of **$40** and advise users to confirm current terms directly; the regression test asserts both language disclosures. Source: https://www.peres-separes.qc.ca/nos-principaux-services.
- Re-opened and rechecked the Maison Oxygène Montréal and CooPÈRE official service pages. Their descriptions remain limited to services those pages list.
- PR #11 remains open/draft/unmerged at `23349cf139069b9c60bf6fc232d3c76b7deb4434`; its latest code/notes CI and PostgreSQL integration runs 48803454600 and 48803454603 succeeded. No approval was submitted.
- GitHub has no open issues for this repository in the latest search.
- Live verification was repeated from browser and terminal. DNS for `reverscanada.ca` and `www.reverscanada.ca` did not resolve; requests to site root, `/healthz` and `/readyz` failed before HTTP. Production release SHA/readiness remain **unverified**, not declared offline.
- Google Drive integration search returned `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`; no Drive write or workaround was possible. GitHub notes are signed, but Drive synchronization is still outstanding.
- An automated PR #12 review was skipped because organization extra-usage credits were unavailable. No credits or payment were purchased; no review approval or merge was submitted.
- No email/SMS, purchase/payment, secret access/change, production database/migration, personal-data handling, disconnect, reset, DNS change, merge or deployment was performed.

Signed: ChatGPT GPT-6 — continuation audit, 2026-12-11.
