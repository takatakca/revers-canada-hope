# REVERS CANADA — Canonical agent handoff

## Relève du 26 décembre 2026 après la fusion de #14

La CI de main a réussi sur `c85d9f27`. Le contrôle [51892802393](https://github.com/takatakca/revers-canada-hope/actions/runs/51892802393) a pris fin après 44 tentatives sur l’ancienne adresse de prévisualisation. Les deux points de contrôle publics servent encore `7d7d5510`. Suspendre la publication automatique tant que VPS2 reste instable. Voir [la procédure de vérification](DEPLOYMENT.md).

## Handoff courant — 2026-12-12 — SHA servi prouvé, readiness bloquée

- main : 8277e52983da022872666afa3e62d5c6d6629e1e.
- PR #11 : ouverte, draft, non fusionnée. HEAD a82c0d29d83b8ec995adfd0a6f6a9c2f0fea91b9. CI push/PR vertes : 48939108527, 48939113424; Postgres push/PR vertes : 48939108530, 48939113410.
- PR #12 : ouverte/non fusionnée. HEAD note c30a7ac47e9d07a9fed327a89642db90a6c6396f; CI docs-only précédent 48938842262 SUCCESS; resource code/test commit d3690e5b, CI 48858669962 SUCCESS. Description PR mise à jour avec résultats production.
- Live acceptance : la sonde read-only 48939113505 prouve DNS apex+www vers 209.145.49.63, TLS HTTPS HEAD correct, /healthz release exact main SHA. Elle échoue avec /readyz HTTP 503, corps ok:false/release main SHA. Le site est joignable et sert le SHA correct, mais l'app ne satisfait pas readiness.
- Le code main src/routes/readyz.ts exige PUBLIC_SITE_URL, REVERS_SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY et query SELECT contacts réussie. L'échec est masqué à l'endpoint public; O-09 et/ou O-11 requièrent l'opérateur, ne pas deviner ni exposer.
- Worker run 48927953341 : succès apparent mais les variables URL/token sont vides; garde-fou sort avant POST, aucun event livré; O-12 bloque.
- O-10 Stripe reste non testé, O-09/O-11/O-12 owner-gated; Drive disabled admin.
- Aucun merge, approval, deploy, reset, secret, migration DB, payment, email/outbound send, DNS edit, disconnect ou personal-data handling.

Next : Owner vérifie O-09 et O-11 dans les systèmes exacts et active O-12/O-10 selon le handoff. Après preuve autorisée, relancer la même sonde read-only et tests fonctionnels autorisés; garder NOT 100% jusque /readyz HTTP 200 et intégrations testées.
## Handoff courant — 2026-12-12 — acceptance non certifiée

**Repo:** `takatakca/revers-canada-hope`. **main:** `8277e52983da022872666afa3e62d5c6d6629e1e`.

- PR #11 (brouillon) : head f254c73557c7fa92c4e61ab2b6fb22bfa0d95cc1, ouverte/non fusionnée; quatre contrôles exact-head verts : 48908751792, 48908751813, 48908755860, 48908755888.
- PR #12 : head d1f3c7068b647c07819ed1336cbc1fe47164ff31, ouverte/non fusionnée; CI 48859014935 vert. La revue bot est seulement COMMENTED, faute de crédits, pas APPROVE.
- main 8277e529 : CI 47605401413 SUCCESS; 47796591843 annulé.
- Coolify preview confirmation 47605476765 (2026-12-06) FAILURE après 60 tentatives; l'ORIGIN effectif était l'ancien `sslip.io` preview, pas le domaine de production. Le champ release est resté vide. Pas de vérification actuelle du domaine public.
- Le workflow worker planifié 48927953341 s'est conclu SUCCESS mais a sauté le POST parce que SITE_URL/WORKER_TOKEN étaient vides; aucun événement TAKATAK livré. O-12 est bloquant.
- DNS/TLS : résolution du runner échoue aussi pour les témoins github.com/google.com/cloudflare-dns.com/dns.google; on ne peut pas en déduire NXDOMAIN pour reverscanada.ca. Aucune réponse HTTPS, TLS, release SHA ou /readyz HTTP 200 obtenue. La connexion directe à l'ancien IP de preview a été refusée; cela ne certifie pas l'IP publique actuelle.
- Google Drive désactivé administrativement; Supabase plugin disponible mais non connecté; aucune base n'a été consultée ou migrée.
- O-09, O-10, O-11, O-12 requièrent encore l'opérateur. Aucun merge/approve/deploy/reset/secret/migration prod/paiement/courriel/envoi externe/déconnexion/DNS edit/donnée personnelle.

**Prochaine étape sûre :** attendre les opérations owner O-09/O-10/O-11/O-12 et le rétablissement admin de Drive; ensuite relancer la sonde publique d'acceptation. **NOT LIVE-VERIFIED / NOT 100%.**



## Handoff de clôture — 2026-12-11 — homepage ES

**Repo:** takatakca/revers-canada-hope. **PR #11:** feat/smtp-server-only. **PR #12:** agent/revers-resource-directory-20261211.

- **PR #11** est ouverte, draft et non fusionnée. Code/test head validé `02d4e7d55d3319a601b3904997bbd80b2e2a97ef`. REVERS CI push [48908525934](https://github.com/takatakca/revers-canada-hope/actions/runs/48908525934) + PR [48908532972](https://github.com/takatakca/revers-canada-hope/actions/runs/48908532972) SUCCESS, étapes qualité complètes. PostgreSQL push [48908525959](https://github.com/takatakca/revers-canada-hope/actions/runs/48908525959) + PR [48908532983](https://github.com/takatakca/revers-canada-hope/actions/runs/48908532983) SUCCESS, toutes étapes intégration complètes.
- **Espagnol homepage :** src/content/home.ts — homeCopy.es reprend la structure EN/FR et toutes les sections; src/routes/index.tsx — sélection locale, textes alternatifs ES et metadata browser/Open Graph ES au changement de langue; SiteHeader — labels CTA, menu et compte TAKATAK ES; tests/homepage-spanish-copy.test.mjs — parité de structure, labels et meta.
- **PR #12** reste ouverte/non fusionnée; head `d1f3c7068b647c07819ed1336cbc1fe47164ff31`; REVERS CI 48859014935 SUCCESS.
- **Production** : DNS apex/www n'est pas résolu depuis ce runner; curl exit 6 pour racine, /healthz et /readyz. Ne pas conclure que le site est hors ligne sur cette seule observation. SHA actif, TLS et readiness n'ont pas pu être certifiés; aucun deploy tenté.
- **Drive** : administrativement désactivé (DISABLED_BY_ADMIN / NOT_AVAILABLE), aucune écriture possible; pas de substitut via un autre compte/outil.
- **Sécurité / autonomie** : aucune approbation, merge, reset, secret, migration de production, transaction, courriel, modification DNS ni données personnelles traitées.

**Prochaine étape :** contrôler CI du commit documentaire courant; actualiser PR #11 description; laisser les PR ouvertes. Publication impossible à certifier sans DNS public, `healthz.release` exact et `readyz` HTTP 200. **NOT LIVE-VERIFIED / NOT 100%.**


## Handoff courant — 2026-12-11 (session espagnole)

**Source:** takatakca/revers-canada-hope, PR #11 feat/smtp-server-only; PR #12 reste indépendante.

- **PR #11 :** ouverte, draft, non fusionnée. Code/test SHA 01cbffe043783cb02e9c2e3b78c538a8683963fa. [REVERS CI 48908047975](https://github.com/takatakca/revers-canada-hope/actions/runs/48908047975) SUCCESS (qualité complète); [PostgreSQL 48908047972](https://github.com/takatakca/revers-canada-hope/actions/runs/48908047972) SUCCESS (base de test isolée). Ne pas confondre avec la base opérationnelle.
- **Travail ES :** src/content/home.ts possède maintenant homeCopy.es complet avec parité structurelle EN; src/routes/index.tsx sélectionne le locale courant; les textes alt des trois volets sont espagnols; src/components/SiteHeader.tsx traduit l'accès, le menu et le compte TAKATAK; tests/homepage-spanish-copy.test.mjs couvre la parité et les libellés.
- **PR #12 :** ouverte/non fusionnée, head d1f3c7068b647c07819ed1336cbc1fe47164ff31; [REVERS CI 48859014935](https://github.com/takatakca/revers-canada-hope/actions/runs/48859014935) SUCCESS.
- **Production :** DNS apex et www non résolus par le runner; racine, /healthz, /readyz échouent en curl 6. Le release SHA, TLS et readiness restent non certifiés. Aucun déploiement effectué.
- **Drive :** statut officiel DISABLED_BY_ADMIN / NOT_AVAILABLE; consigner les notes seulement dans GitHub jusqu'à activation administrateur.
- **Restrictions tenues :** aucune approbation, merge, déploiement, reset, modification DNS, migration de production, secret, achat, paiement, courriel/session email ou traitement de données personnelles.

**Prochaine étape autonome :** recontrôler le CI après ce commit documentaire et mettre à jour la description de PR #11 avec les résultats verts du SHA final. Les blocages owner restent Coolify/runtime, Stripe, base REVERS/migrations et worker; ne pas tenter d'accès non autorisé. **NOT LIVE-VERIFIED / NOT 100%.**

**Updated:** 2026-10-15. **Repository:** `takatakca/revers-canada-hope`. **Branch:** `main`.
**Last completed pushed code commit verified at handoff preparation:** `8165bd3bb4476f70ee28aef6550ea55c66f5a154` (recurring ledger). This handoff commit itself follows that SHA; inspect GitHub `main` for actual latest SHA.

## Last completed work
- Recurring donation invoice ledger implemented with private RLS, per-invoice uniqueness and paid-wins handling.
- Stripe signed event handler now processes `invoice.payment_succeeded` / `invoice.payment_failed` and subscription lifecycle events. Validation checks subscription metadata and exact expected CAD amount, Stripe customer and source intent; a delayed failed event cannot overwrite an already paid invoice.
- Added typed REVERS Supabase schema and pure Node unit tests for invoice shapes and amount rules.
- Migration file `supabase/migrations/20261015131500_revers_recurring_invoices.sql` is **prepared but not applied**. The correct REVERS database remains inaccessible. Do not apply to another TAKATAK project.
- Original validated public site and deployment architecture remain intact.

## Current task
1. Check `main` SHA; GitHub Actions `REVERS CI` outcome for this handoff commit (typecheck, lint, Node tests and Vite/Nitro build); fix any reported errors.
2. Verify deployed-production credentials and DNS; production remains blocked, **not live-verified**.
3. Apply REVERS-only migration to the correct connected Supabase project after verifying migration history, then test signed Stripe events with test-mode account; do not enable production recurring payments until then.
4. Continue P1 newsletter unsubscribe/delivery and authenticated case management if independent of unavailable external credentials.

## Changed files in this batch
- `src/routes/api/public/stripe-webhook.ts`
- `src/lib/stripe/recurring.ts` (new)
- `supabase/migrations/20261015131500_revers_recurring_invoices.sql` (new)
- `src/integrations/supabase/types.ts`
- `tests/stripe-recurring.test.mjs` (new)
- `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `docs/GITHUB_TAKATAK_DEPLOYMENT.md`, `WORKLOG.md`.

## Checks and evidence
- GitHub latest starting source SHA: `f0fb45493309d845206975b9d76ce5d8e4c74ebe`.
- CI [38617635439](https://github.com/takatakca/revers-canada-hope/actions/runs/38617635439) **success** for the previous main commit.
- Deploy [38617755402](https://github.com/takatakca/revers-canada-hope/actions/runs/38617755402) **failure** before live deployment; GitHub production `MOCHAHOST_HOST` missing as documented by prior logs.
- New recurring ledger code commit `8165bd3bb4476f70ee28aef6550ea55c66f5a154` pushed to `main`.
- No direct `npm ci` or live Stripe event was executed in this workspace: use resulting GitHub Actions logs to validate.
- No access to REVERS operational Supabase project `cmcbsbjxrrwtmxvcsbsg` confirmed; do not migrate unrelated datasets.
- No confirmed `https://reverscanada.ca/healthz` release SHA, DNS or production TLS.

## Production configuration required (secret names only)
GitHub `production`: `MOCHAHOST_HOST`, `MOCHAHOST_USER`, `MOCHAHOST_SSH_PORT`, `MOCHAHOST_APP_ROOT`, `MOCHAHOST_SSH_PRIVATE_KEY`, `MOCHAHOST_KNOWN_HOSTS`, `REVERS_PRODUCTION_URL`.
cPanel: `PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `REVERS_SESSION_SECRET`, TAKATAK token/HMAC/outbox worker, Stripe key/webhook signing secret.
The actual REVERS Supabase instance must become accessible before applying migrations or validating RLS.

## Exact next action
Read `AGENTS.md`, this handoff and `docs/TASK_QUEUE.md`, retrieve the latest GitHub CI jobs. Fix anything red on `main`. When production secrets and correct REVERS Supabase are available, apply migration, verify signed Stripe invoice success/failure/cancel and run MochaHost deployment; prove exact `/healthz.release` SHA and `/readyz` HTTP 200 before marking deployed.

**Status: source progressing; migration pending; production unverified; NOT 100%.**

## Verified pipeline follow-up (2026-10-15)
- The recurring-ledger code and test formatting fix at `0be884a53bc1bbe139607f02950745ab78f390fb` passed [CI 38775784157](https://github.com/takatakca/revers-canada-hope/actions/runs/38775784157): dependency installation, typecheck, lint, unit tests, build and output check all succeeded.
- Automatic production release [38775967756](https://github.com/takatakca/revers-canada-hope/actions/runs/38775967756) started only after that successful CI but **failed before upload at missing `MOCHAHOST_HOST`**, verified from logs.
- Additional safety code on the following commit disables monthly Stripe Checkout until the new private ledger table is present in the operational REVERS database. The latest post-guard CI must be checked before any release.

## Public database access follow-up (2026-10-15)
- After confirming the server-only form handlers and successful main CI on `a0feb15c` (run 38776251714), added pending REVERS-only SQL migration `20261015133000_lock_down_public_form_writes.sql` to revoke old `anon` and `authenticated` form-table INSERT privileges/policies.
- Next action on correct REVERS Supabase access: verify migration history; apply recurring ledger migration first, then public-form grant revocation; run negative anon tests and positive server-handler smoke tests before enabling production billing.
- The upcoming commit has not been locally applied to Supabase. CI and deployment must be inspected on its exact SHA.

## Subsequent request-size safeguard (2026-10-15)
- [REVERS CI 38776537435](https://github.com/takatakca/revers-canada-hope/actions/runs/38776537435) passed the preceding REVERS-only public-write revoke migration commit `c29737a9` (source only; migration unapplied).
- Implemented `src/lib/http/read-limited-body.ts` with new `tests/http-body.test.mjs`: contact limit 16 KiB and Stripe webhook 256 KiB; oversized requests receive HTTP 413 before parsing. No real production runtime verification yet.
- After this commit, inspect the exact commit CI, deploy failure and logs, then pursue only tasks independent of missing hosting/Supabase/Stripe secrets.

## Verified closing evidence — 2026-10-15

- **Latest independently verified source SHA:** `dcd339c04cb19f138c0e4ccc0e28a66c2d4881a6`. This handoff update itself is committed after that code SHA; consult the current GitHub main ref for the exact latest head.
- [REVERS CI 38776928312](https://github.com/takatakca/revers-canada-hope/actions/runs/38776928312) **SUCCESS** for the above SHA. All gates passed: npm ci, migration QA, TypeScript, lint, Node unit tests including Stripe invoices and bounded bodies, Nitro build and release-artifact validation.
- [MochaHost deploy 38777067780](https://github.com/takatakca/revers-canada-hope/actions/runs/38777067780) **FAILURE**, before uploading files, at Validate deployment configuration. Verified job log: `Missing required deployment secret: MOCHAHOST_HOST`.
- Both REVERS-only migrations (`20261015131500_revers_recurring_invoices.sql` and `20261015133000_lock_down_public_form_writes.sql`) are prepared in source, **not applied**. The operational REVERS Supabase project `cmcbsbjxrrwtmxvcsbsg` is not in the available connected project list; never run these on another TAKATAK project.
- Live `https://reverscanada.ca/healthz` and `/readyz` could not be verified. The production site must not be reported as deployed or 100% finished.
- Latest finished work: monthly Stripe renewal invoice ledger and fail-closed activation, server-only form write-lockdown migration, and 16 KiB contact / 256 KiB webhook request body caps. Exact affected files are identified in recent WORKLOG and commits.
- Current unresolved tasks: production credentials and DNS, REVERS database migrations/RLS validation, signed Stripe webhook tests, TAKATAK service-token exchange/HMAC delivery, newsletter provider/opt-out, scoped support admin portal and production QA.

**Next exact action:** check the GitHub main SHA and latest CI. Configure production secret `MOCHAHOST_HOST` and the other named MochaHost credentials through approved GitHub environment settings (never source); connect correct REVERS Supabase, apply both migrations and test negative anon permissions; test Stripe/TakataK; deploy and prove both /healthz.release SHA and /readyz 200. Do not rerun the unchanged failed deploy.


## Support operations development (2026-10-15)
- **Last source task completed:** case-management screen `src/routes/admin/support.tsx`, authenticated server endpoints `src/routes/api/internal/revers/support.ts`, strict TAKATAK operator helper `src/lib/support/access.ts`, and unit tests `tests/support-admin.test.mjs`, pushed as [e8991116](https://github.com/takatakca/revers-canada-hope/commit/e89911160766e7e798bf7027f04bc3a7780e7f43).
- **Current task:** verify CI for this commit (workflow 38791034845 initially in progress), fix any lint/build/tests, and enable only after authorized cPanel configuration.
- **Exact permissions:** a valid signed REVERS product session with `revers_access` *and* a matching server-only `REVERS_SUPPORT_ADMIN_IDENTITY_IDS` TAKATAK master identity UUID. No access is granted by default. Protected API implements status constraints, strict same-origin mutation, pagination and optimistic conflict checks. GET exposes private contact data solely on this authorized API; do not add a public link or anonymous access.
- **Files also modified for continuity:** `.env.example`, `WORKLOG.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`.
- **Checks at start:** CI [38777285234](https://github.com/takatakca/revers-canada-hope/actions/runs/38777285234) successful for prior SHA `a76c9db218c04bd0e00ceb3f3297ba22b8d2a036`; deploy [38777430045](https://github.com/takatakca/revers-canada-hope/actions/runs/38777430045) failed. Live `https://reverscanada.ca/healthz` and `/readyz` could not be read from web; no successful release verified.
- **Blocking:** cPanel and REVERS Supabase access absent, `MOCHAHOST_HOST` previously missing in GitHub `production`, live Stripe/TAKATAK flow unverified. Do not set operator UUIDs from public inputs or expose case details in logs.
- **Next exact action:** check latest `main` and CI for the handoff successor SHA; inspect failed step logs and fix red gates. Then configure an authorized TAKATAK master identity UUID in cPanel `REVERS_SUPPORT_ADMIN_IDENTITY_IDS`, deploy after GitHub secrets/DNS are correctly configured, sign in through TAKATAK, prove non-operator 403 and operator case read/update in the actual REVERS environment. Verify full production /healthz SHA and /readyz 200 before claiming deployment.


## Verified handoff after support + newsletter work — October 15, 2026
**Current branch:** `main`. **Latest tested code SHA:** `460992911d43b153ca3c6b7624384c032cf1fbe5`. A documentation commit follows this SHA; obtain the exact final head from the GitHub main ref rather than interpreting the code SHA as the last documentation commit.

**Last completed tasks and files:**
- Support administration code `e89911160766e7e798bf7027f04bc3a7780e7f43`: `src/lib/support/access.ts`, `src/routes/api/internal/revers/support.ts`, `src/routes/admin/support.tsx`, `tests/support-admin.test.mjs` and `src/routeTree.gen.ts`.
- Newsletter privacy lifecycle code `460992911d43b153ca3c6b7624384c032cf1fbe5`: `src/lib/newsletter/unsubscribe-token.ts`, `src/routes/api/public/newsletter/unsubscribe.ts`, `src/routes/newsletter/unsubscribe.tsx`, `src/lib/newsletter.functions.ts`, `tests/newsletter-unsubscribe.test.mjs`, `src/routeTree.gen.ts`, `.env.example`.
- Supporting changes: `WORKLOG.md` and all five canonical status/decision/deployment/handoff files.

**Commands/checks executed through GitHub Actions:**
- [CI 38791380042](https://github.com/takatakca/revers-canada-hope/actions/runs/38791380042) **SUCCESS** for the updated support route tree (`9a75362eb3c3c72f3ec56e8ced40e575f7ffae54`). Typecheck, lint, Node tests, Nitro build, output artifact all passed.
- [CI 38791857874](https://github.com/takatakca/revers-canada-hope/actions/runs/38791857874) **SUCCESS** for new newsletter code (`46099291...`), including signed-token tests, typecheck, lint, Nitro build and artifact.
- [Deployment 38792000621](https://github.com/takatakca/revers-canada-hope/actions/runs/38792000621) **FAILURE**, validated in the failed job's log: `Missing required deployment secret: MOCHAHOST_HOST`. The gate stopped before SSH, upload or health verification. **Production not deployed or verified**.
- Connected Supabase `list_projects` still does not include operational REVERS project `cmcbsbjxrrwtmxvcsbsg`; do not run pending REVERS migration SQL on any visible TAKATAK/FESTI ICE/ALKAO project.
- Direct public `https://reverscanada.ca/healthz` and `/readyz` requests remained inaccessible; no TLS/release proof.

**Current task:** live deployment, correct database security migrations, authorized admin browser test, Stripe monthly billing, TAKATAK exchange and newsletter sender setup; these depend on external authorized access.

**Configuration still required, values never committed:** GitHub `production` environment `MOCHAHOST_HOST`, `MOCHAHOST_USER`, `MOCHAHOST_SSH_PORT`, `MOCHAHOST_APP_ROOT`, `MOCHAHOST_SSH_PRIVATE_KEY`, `MOCHAHOST_KNOWN_HOSTS`, `REVERS_PRODUCTION_URL`; cPanel `REVERS_SUPPORT_ADMIN_IDENTITY_IDS` (delegated TAKATAK UUID list) and stable 32+ char `REVERS_NEWSLETTER_UNSUBSCRIBE_SECRET` plus prior SUPABASE/TAKATAK/Stripe settings. Newsletter provider not yet connected; **no mailing capability claimed**.

**Next exact action:** verify GitHub head and CI for handoff's new documentation SHA; if green, do not rerun MochaHost deployment without filling missing credentials. Obtain access to **the exact REVERS** Supabase project and verify/apply `20261015131500` then `20261015133000`; check anon write denial and service role. Configure correct authorized operator identity and newsletter HMAC key on cPanel. Verify anonymous/user 403 vs delegated user access to `/api/internal/revers/support`, newsletter signed link opt-out and prevention of accidental GET changes. Integrate actual email sender and include HMAC opt-out links. Verify domain/TLS, successful CI-triggered deploy exact release SHA and /readyz 200 before declaring production.


## Latest operator handoff (2026-10-15; post-status-audit work)

**Repository / branch:** `takatakca/revers-canada-hope` / `main`. **Last verified pushed code SHA:** `98295aa1e3541bfe04a956c6d432dc0a05e39c2e`. This handoff's documentation commit succeeds that SHA: use GitHub `main` as the authoritative latest pushed commit.

**Last task finished:**
- Case-status changes now use atomic `public.revers_transition_support_status(...)` invoker RPC, writing `revers_support_status_audit` with the signed TAKATAK operator UUID. No case narratives/emails/phones in the audit.
- Authorized support operators can view each case's recorded status history via the same private endpoint, with no-store responses, explicit `REVERS_CANADA_GAR` contact verification, and a 50-entry limit. Anonymous and ordinary product users remain 403 by default.
- Migration prepared: `supabase/migrations/20261015235500_support_status_audit.sql`. **Not applied** anywhere; REVERS database access is still missing. Existing changes are not backfilled.

**Files modified (code):** `src/routes/api/internal/revers/support.ts`, `src/routes/admin/support.tsx`, `src/integrations/supabase/types.ts`, `tests/support-admin.test.mjs`, new audit SQL file. **Documentation:** `WORKLOG.md` and all five canonical `docs/` files.

**Commands and verification:** GitHub API source/head/PR/issue inspections, GitHub CI jobs and failed logs reviewed. New integration SQL syntax was researched against current Supabase function/grant documentation, but could not be executed without the real database. First source CI lint identified three Prettier errors (runs `38848126533` and `38848213037`); fixed by code commit `98295aa1`. [CI 38848287271](https://github.com/takatakca/revers-canada-hope/actions/runs/38848287271) **succeeded** through installation, migration QA, TS, lint, Node tests, build and Nitro artifact. [deployment 38848381314](https://github.com/takatakca/revers-canada-hope/actions/runs/38848381314) **failed** at `Validate deployment configuration`: `Missing required deployment secret: MOCHAHOST_HOST`; no transfer occurred.

**Current task:** production connection, database schema/RLS application and signed application smoke tests. Never claim audit behavior was verified in live Postgres. Live `https://reverscanada.ca/healthz` and `/readyz` could not be fetched in the current web environment, so production release SHA and readiness remain unverified.

**Access required (names only, no secret values):**
- GitHub `production`: `MOCHAHOST_HOST` (confirmed missing), `MOCHAHOST_USER`, `MOCHAHOST_SSH_PORT`, `MOCHAHOST_APP_ROOT`, `MOCHAHOST_SSH_PRIVATE_KEY`, `MOCHAHOST_KNOWN_HOSTS`, `REVERS_PRODUCTION_URL`.
- cPanel Node runtime: existing `PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `REVERS_SESSION_SECRET`, TAKATAK service/HMAC/outbox credentials, Stripe secrets, `REVERS_SUPPORT_ADMIN_IDENTITY_IDS` and newsletter signing secret as applicable.
- The actual REVERS-only Supabase instance `cmcbsbjxrrwtmxvcsbsg` must be connected; do not apply SQL to any other visible project.

**Next exact action:** verify latest `main` SHA and new documentation-commit CI. Obtain authorized REVERS Supabase access; inspect migration history and apply `20261015131500`, `20261015133000`, then `20261015235500`, verifying RLS/EXECUTE denials and atomic status/audit rollback. Set authorized TAKATAK operator UUID at runtime; verify real 403 vs authorized list/update/history. Resolve GitHub `production` secrets tracked by [issue #2](https://github.com/takatakca/revers-canada-hope/issues/2), fix DNS/TLS and run a *successful* CI-triggered MochaHost deploy. Check exact `/healthz.release` SHA and HTTP-200 `/readyz`, then test Stripe signed events, live TAKATAK exchange and newsletters. Until then **NOT 100% / NOT LIVE-VERIFIED**.


## Session handoff — 16 octobre 2026 (TAKATAK outbox reliability)

**GitHub authoritative repository:** `takatakca/revers-canada-hope`, branch `main`. **Last verified pushed source SHA:** `5fff67c33bcbe067149450409d7ecc76e8f67ccc`. The documentation-only successor SHA is resolved by fetching the current `refs/heads/main` (this file cannot self-reference the commit containing itself).

**Last task completed:** fail-closed TAKATAK outbox persistence `src/lib/takatak/outbox.ts` with pure policy/check helper `src/lib/takatak/outbox-state.ts` and unit tests `tests/takatak-outbox-state.test.mjs`. Recovery errors, claim errors, delivered acknowledgement errors, retry-state errors are no longer ignored. Only persisted matching event rows count toward response counters. On a remote delivery that succeeded but whose acknowledgement failed, the worker attempts an eventual retry with the SAME immutable `event_id`; receiving TAKATAK must deduplicate. No new identity authority or shared family-support data introduced.

**Checks actually executed:** GitHub latest `main`, open PRs (none), open issue #2, and recent workflows reviewed; files, bridge schema and scheduled worker inspected. Connected Supabase project list inspected: `cmcbsbjxrrwtmxvcsbsg` REVERS operational project **not present**; no SQL run on another account. Direct `curl` for `https://reverscanada.ca/healthz` and `/readyz` could not resolve hostname. Initial [CI 38942784926](https://github.com/takatakca/revers-canada-hope/actions/runs/38942784926) failed one Prettier import formatting error; corrected in `5fff67c33bcbe067149450409d7ecc76e8f67ccc`. [CI 38942916738](https://github.com/takatakca/revers-canada-hope/actions/runs/38942916738) **SUCCEEDED**: `npm ci`, GitHub migration QA, TypeScript, lint, Node tests, Vite/Nitro build, production output. [MochaHost 38943041446](https://github.com/takatakca/revers-canada-hope/actions/runs/38943041446) **FAILED** at `Validate deployment configuration` / `Missing required deployment secret: MOCHAHOST_HOST` before SSH/upload.

**Files changed in current session:** `src/lib/takatak/outbox.ts`, `src/lib/takatak/outbox-state.ts` (new), `tests/takatak-outbox-state.test.mjs` (new), and for continuity `WORKLOG.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`.

**Current task:** production integration/deployment is blocked by missing authorized credentials; independent tasks (newsletter sender integration, directory validation, hardening/privacy/security and product browser tests) remain executable at source level. Pending REVERS-only migrations `20261015131500_revers_recurring_invoices.sql`, `20261015133000_lock_down_public_form_writes.sql`, `20261015235500_support_status_audit.sql` remain unapplied.

**Required access, without values:** GitHub `production` secrets `MOCHAHOST_HOST` (missing), `MOCHAHOST_USER`, `MOCHAHOST_SSH_PORT`, `MOCHAHOST_APP_ROOT`, `MOCHAHOST_SSH_PRIVATE_KEY`, `MOCHAHOST_KNOWN_HOSTS`, `REVERS_PRODUCTION_URL`, `REVERS_OUTBOX_WORKER_TOKEN`; actual REVERS Supabase project `cmcbsbjxrrwtmxvcsbsg`; authorized cPanel runtime SUPABASE/TAKATAK/REVERS session/Stripe/newsletter credentials; valid authoritative DNS/TLS. Never commit values.

**Exact next action:** fetch GitHub `main` and latest CI/deploy; do not repeat unchanged failed deploy. Once authorized, connect **only** the REVERS Supabase project; inspect migration history and apply the three pending migrations in order, verify RLS and service-role access, test real REVERS case state/audit, webhook invoices, and TAKATAK outbox delivery with deliberate retry/dedupe. Configure GitHub MochaHost secrets tracked by [issue #2](https://github.com/takatakca/revers-canada-hope/issues/2), fix DNS, deploy from a successful head SHA and prove exact `/healthz.release` and HTTP 200 `/readyz`. **Not production verified; NOT 100%.**


## Latest session continuation — 16 octobre 2026 (family directory)

**Repository and branch:** `takatakca/revers-canada-hope`, `main`. **Last pushed and CI-verified source SHA:** `48bf4f4534c8bd9b16faf22fe16419f02eda74d9`; this documentation commit is later — fetch the GitHub branch ref for the exact new head. No force pushes, no open PRs at session start.

**Most recent finished task:** Bilingual `/ressources` links to official family mediation instructions from Gouvernement du Québec and shared-custody/Family Allowance guidance from Retraite Québec; preserved 211 Grand Montréal/JuridiQC links; explicit statement external services are independent from REVERS and conditions/timing must be confirmed. No fake partner relationship. Added static source-link/disclaimer tests.

**Modified source files this new batch:** `src/routes/ressources.tsx` and `tests/resource-directory.test.mjs`; earlier in same session `src/lib/takatak/outbox.ts`, `src/lib/takatak/outbox-state.ts`, `tests/takatak-outbox-state.test.mjs`. Also updated `WORKLOG.md` and all five canonical docs.

**Commands and checks:** Inspected GitHub `AGENTS.md`, last handoff, task queue, `main` SHA, no open PRs, issue #2, and workflow logs. Checked 211, JuridiQC, Québec mediation and Retraite Québec public official pages and their content; no live service booking or eligibility inferred. Outbox code CI [38942916738](https://github.com/takatakca/revers-canada-hope/actions/runs/38942916738) successful; deploy [38943041446](https://github.com/takatakca/revers-canada-hope/actions/runs/38943041446) failed at missing `MOCHAHOST_HOST`. First directory code CI `38943492072` failed only three Prettier issues; corrected in SHA `48bf4f4534c8bd9b16faf22fe16419f02eda74d9`. [CI 38943633417](https://github.com/takatakca/revers-canada-hope/actions/runs/38943633417) **SUCCESS** (npm ci, migration QA, TypeScript, lint, Node tests, Nitro build and artifact). [Deploy 38943739162](https://github.com/takatakca/revers-canada-hope/actions/runs/38943739162) triggered after CI; see its completed conclusion in GitHub before assuming any release. Direct production /healthz and /readyz from this runner could not resolve `reverscanada.ca` earlier in session.

**Currently in progress:** Production environment access and release verification; apply all three REVERS-only pending Supabase migrations after verifying history and scope, then real authorized support/audit, Stripe, TAKATAK outbox and newsletter sender end-to-end tests. Correct REVERS Supabase project `cmcbsbjxrrwtmxvcsbsg` remains missing from connected accounts; do not alter other Supabase projects. No producer app currently confirmed live at `reverscanada.ca`.

**Authorization needed, no values:** GitHub environment `production` secrets `MOCHAHOST_HOST`, `MOCHAHOST_USER`, `MOCHAHOST_SSH_PORT`, `MOCHAHOST_APP_ROOT`, `MOCHAHOST_SSH_PRIVATE_KEY`, `MOCHAHOST_KNOWN_HOSTS`, `REVERS_PRODUCTION_URL`, `REVERS_OUTBOX_WORKER_TOKEN`. cPanel runtime proper REVERS Supabase, session, TAKATAK integration, Stripe, support operator and newsletter signing/sending configuration. Correct domain DNS/TLS.

**Next exact action:** Check `main` and CI for documentation successor, and [Deploy 38943739162](https://github.com/takatakca/revers-canada-hope/actions/runs/38943739162) terminal logs; update this record if status differs. If GitHub production `MOCHAHOST_HOST` is still missing, avoid rerunning unchanged broken deploy and retain [issue #2](https://github.com/takatakca/revers-canada-hope/issues/2). Connect real REVERS operational database, verify and apply in order the three pending migrations, test tenant isolation and role denials, test authenticated cases and outbox idempotency, then authorize MochaHost deployment and prove exact Git SHA on `/healthz.release` + HTTP-200 `/readyz`. **Project NOT 100% / publication unverified.**

## Coolify preview and real hosting facts (2026-10-26)
- **What actually serves `reverscanada.ca` today:** DNS A `209.42.24.129`, the MochaHost reseller cPanel account `reverscanada` (Passenger, `apps/reverscanada/server.cjs`), zone serial `2026090300` on `ns1–ns4.mysecurecloudhost.com`. The page served there is an **older build**: `/readyz` returns the HTML app shell (route missing) and the home title is "REVERS CANADA | Espoir, soutien et communauté à LaSalle". It was not produced by `deploy-mochahost.yml`; that workflow still fails before upload (latest [38943995419](https://github.com/takatakca/revers-canada-hope/actions/runs/38943995419) on `bea8bfd`).
- **New non-production preview on Coolify:** application `reverscanada-preview` (uuid `awgyeyiknkiq2vwshfdlg3f6`, project "REVERS CANADA", server vps2 `209.145.49.63`), building `main` automatically through the Coolify GitHub App. Nixpacks Node 22, `npm ci --no-audit --no-fund`, `npm run build` with `NITRO_PRESET=node-server`, start `node .output/server/index.mjs`, health check `/healthz`. Temporary address: `http://awgyeyiknkiq2vwshfdlg3f6.209.145.49.63.sslip.io` (plain HTTP, not indexed by DNS for the real domain).
- First deployment built `bea8bfdcfb9854a43c49ac335fc6e6257a6ff78a` and passed the container health check. `/healthz` → `{"ok":true,"service":"revers-canada-web","release":null}`; `/readyz` → HTTP 503 as expected, because no server secrets are configured. Browser check (Playwright, fr-CA): `/`, `/ressources`, `/contact` and `/en` render without page errors.
- Preview environment holds **public values only**: `VITE_SUPABASE_URL` / `VITE_SUPABASE_PROJECT_ID` / `VITE_SUPABASE_PUBLISHABLE_KEY` (the anon values already shipped in the live bundle, project `cmcbsbjxrrwtmxvcsbsg`), `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `PUBLIC_SITE_URL=https://reverscanada.ca`. **Not set:** `SUPABASE_SERVICE_ROLE_KEY`, `REVERS_SESSION_SECRET`, Stripe, TAKATAK, newsletter and outbox secrets.
- `release` is `null` on the preview because `RELEASE_SHA` is only set by the MochaHost loader (`app.js`). Before a Coolify production release, make `/healthz` report Coolify's commit (for example fall back to `SOURCE_COMMIT`).
- **No domain change was made.** The owner chose to keep the live site as is until they approve the release. The domain also exists as an addon in the bolonca cPanel account (not authoritative: the cluster still serves the reseller zone, serial `2026090300`), prepared for retiring the reseller account.

**Next exact action:** owner decides between (a) keeping MochaHost (configure `MOCHAHOST_*` secrets) or (b) releasing on Coolify: add the server secrets in Coolify, apply the pending migrations to the correct project, attach `reverscanada.ca` + `www` to `reverscanada-preview`, point only the website A records to `209.145.49.63`, then verify `/healthz`, HTTP-200 `/readyz` and TLS on the real domain before retiring the reseller account.

## 2026-10-27 — MochaHost deploy failures replaced by a Coolify check (Claude)
- **Problem:** after the merge of PR #3, [Deploy #48](https://github.com/takatakca/revers-canada-hope/actions/runs/40450106727) failed again at `Missing required deployment secret: MOCHAHOST_HOST`, as #46 and #47 did. The MochaHost secrets were never configured, and the reseller account they would target is being retired in favour of Coolify.
- **Change (branch `claude/coolify-release-check`):**
  - `deploy-mochahost.yml` runs automatically only when the repository variable `REVERS_MOCHAHOST_DEPLOY=true`; manual dispatch is unchanged.
  - New `confirm-coolify.yml`: after `REVERS CI` passes on a push to `main`, it waits up to 15 minutes until the Coolify origin's `/healthz` reports that exact commit. The default origin is the preview; the variable `REVERS_COOLIFY_ORIGIN` overrides it, and `/readyz` must be 200 when the origin is `https://reverscanada.ca`.
  - `/healthz` and `/readyz` report `SOURCE_COMMIT` when `RELEASE_SHA` (the MochaHost loader) is absent, via `src/lib/release.ts`, tested in `tests/release.test.mjs`.
- **Coolify:** "include source commit in build" is now on for `reverscanada-preview`.
- **Evidence:** the branch head `161222da6fbf11dde89bcd902c0ddc4fd63cf020` built on the preview and served `{"ok":true,"service":"revers-canada-web","release":"161222da…"}`. The application was then switched back to `main`.
  - Local runs: migration QA, typecheck, lint (no errors; warnings only on lines already present on `main`), 22/22 Node tests, and the Nitro build.
  - One Coolify build failed with esbuild `ETXTBSY` during `npm ci` (a transient overlay-filesystem race); the rebuild passed. If `confirm-coolify.yml` fails, open the Coolify deployment log first and redeploy.
- **Next exact action:** after merge, check that `REVERS CI` and "Confirm REVERS CANADA on Coolify" pass on the merge commit and that "Deploy REVERS CANADA to MochaHost" is **skipped**. Production `reverscanada.ca` is still the older MochaHost build until the owner approves the Coolify release (steps in `docs/DEPLOYMENT.md`).

## 2026-10-27 — reverscanada.ca now served by Coolify (owner-approved, Claude)
- **Owner decision:** move the domain to Coolify now and add the server secrets afterwards.
- **Coolify:** the application `reverscanada-preview` was renamed **`reverscanada`** (same uuid `awgyeyiknkiq2vwshfdlg3f6`). Domains: `https://reverscanada.ca`, `https://www.reverscanada.ca` (redirects to the apex) and the sslip address, which `confirm-coolify.yml` still uses.
- **DNS:** In the authoritative zone (MochaHost reseller account), the `reverscanada.ca` A record → `209.145.49.63` (TTL 300); `www` is a CNAME to the apex. MX now names `mail.reverscanada.ca`, an A record → `209.42.24.129`, so mail stays on MochaHost. The bolonca copy of the zone was switched the same way, with mail on bolonca, ready for when the reseller account is removed. Zone backups were taken first. Resolvers holding the old 7200 s record follow within about 2 hours.
- **Evidence:** `https://reverscanada.ca/healthz` → `{"ok":true,"service":"revers-canada-web","release":"2f4754c3c7de630cd50d110fb68c6bf1d8bea06e"}` over HTTPS with a valid certificate, and `www` redirects. The old MochaHost Node app had **no** environment variables and no `.env`, so no server secret existed to carry over.
- **Not working until secrets are set:** contact, newsletter, donations/Stripe, support console and TAKATAK sign-in. `/readyz` is 503. Server-only variables still to add in Coolify, **runtime-only** (build-time flag off): `SUPABASE_SERVICE_ROLE_KEY`, `REVERS_SESSION_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `TAKATAK_API_BASE_URL`, `TAKATAK_EXPERIENCE_LAUNCH_URL`, `TAKATAK_REVERS_SERVICE_TOKEN`, `TAKATAK_REVERS_HMAC_SECRET`, `REVERS_OUTBOX_WORKER_TOKEN`, `REVERS_SUPPORT_ADMIN_IDENTITY_IDS`, `REVERS_NEWSLETTER_UNSUBSCRIBE_SECRET`.
- **Next exact action:**
  1. The owner adds those variables in Coolify and applies the pending migrations to the correct project, then restarts the application.
  2. Set the repository variable `REVERS_COOLIFY_ORIGIN=https://reverscanada.ca`; `confirm-coolify.yml` then requires `/readyz` 200 on production.
  3. Remove the reseller account `reverscanada` only after downloading its backup (`backup-10.26.2026_16-26-25_reverscanada.tar.gz` in its home folder).

## 2026-10-29 — Owner checklist and header fix (Claude)
- **`docs/OWNER_ACTIONS.md`** is the hands-on checklist, with the same item numbers as the Drive main file. Every item is labelled 🔧 OWNER (manual) or 🤖 CLAUDE (agent). Start there.
- **Done (C-01):** `REVERS_SESSION_SECRET` and `REVERS_NEWSLETTER_UNSUBSCRIBE_SECRET` are set in Coolify (random, runtime-only). They take effect at the next restart.
- **Done (C-02):** `SiteHeader` shows the full menu from 1280 px, keeps each item on one line, and adds a soft dark fade behind the transparent header.
  - Before the fix: "REVERS CANADA" and "FR / en" wrapped onto two lines at 1024–1366 px, and the header overflowed at 1024 px.
  - After the fix: no wrapping, overflow or overlap at 1024, 1280, 1366, 1440, 1536 or 1920 px (Chromium measurement).
  - Local checks: 22/22 Node tests, typecheck, and lint clean on the file.
- **Next exact action:** the owner works through O-09 → O-12; then Claude does C-08 and C-09.

## Reprise Taktak — 2026-12-05

- Audited current `main`: HEAD at start of this pass was `fe26e18594e239c006c172bfee5a4a45d27294f5`; that commit is documentation-only (merge of PR #8). GitHub reports its `REVERS CI` push run completed successfully. No open PRs or open issues were returned by repository searches.
- The newer deployment architecture supersedes the old README/hand-off MochaHost instructions: `reverscanada.ca` and `www` point to Coolify vps2, app `reverscanada`, auto-deploying `main`; MochaHost remains mail/cPanel only. MochaHost deploy is opt-in and is not the active website release path.
- Last dated live proof in the 2026-11-04 Google Drive hosting MAIN FILE: `https://reverscanada.ca/healthz` returned release `91c6618` (then-current main); `/readyz` was still HTTP 503 because owner activation items O-09/O-11 remained incomplete. The same Drive file was modified 2026-11-22 but records no completion of REVERS owner items. Fresh `/healthz` and `/readyz` requests could not be completed in this session because the web fetch endpoint could not access the site; current live release/readiness is NOT re-certified.
- Owner dependencies still recorded: O-09 Coolify runtime keys, O-10 Stripe webhook signing secret/events, O-11 apply only missing REVERS-specific migrations after checking migration history, O-12 GitHub worker secret + production URL and set `REVERS_COOLIFY_ORIGIN` only after C-09 proves readiness. C-09 depends on O-09/O-11. O-19 is needed if the agent is to use Coolify directly; the previous agent token was rotated/invalid. O-17 token rotation remains partly done.
- No credentials were available to this pass for the REVERS Supabase project, Stripe, or Coolify. No keys were created, deleted, expired, rotated, or replaced; no migration, payment, webhook, customer email, or external message was sent. No database was touched. MongoDB is not part of the intended stack; do not introduce it.
- Next safe sequence: owner completes O-09 and O-11 manually in the correct services; then run C-09 against the public production domain and prove exact `/healthz.release` plus `/readyz` HTTP 200; only then owner completes O-12. After that, run the full C-08 production smoke suite (forms, SMTP-only delivery, Stripe signed events, TAKATAK exchange/outbox, restricted support access) and record exact evidence. Do not mark 100% until each passes.

Signed: Taktak.


## Reprise Taktak — audit de vérification seulement — 2026-12-05 (Québec) / 2026-12-06 UTC

- Périmètre : aucun développement ni changement de configuration. Dépôt demandé `compassion-connect` comparé au dépôt actif `revers-canada-hope`, puis lecture des handoffs, du journal, des PR/issues et des notes Drive identifiées.
- `takatakca/compassion-connect` : dépôt privé, branche `main`, dernier push observé le 2026-10-16; aucun PR retourné; issue #1 « Valider en production le correctif Stripe » fermée avec statut GitHub « Not planned ». Son propre `WORKLOG.md` s'arrête au 2026-10-16. Il s'agit de l'ancien dépôt REVERS, pas de la source active.
- `takatakca/revers-canada-hope` : dépôt actif, branche `main`; HEAD vérifié `6cd57aed601665024a3c40394216daad94fbffa1` (commit documentaire SMTP-only). 10 PR historiques retournées, toutes fermées; issue #2 de blocage accès production fermée le 2026-11-29 avec statut « Not planned » — cette fermeture ne prouve pas que les accès ou services sont opérationnels.
- CI : `REVERS CI` run [47603214682](https://github.com/takatakca/revers-canada-hope/actions/runs/47603214682) SUCCESS pour le SHA exact `6cd57aed601665024a3c40394216daad94fbffa1`.
- Vérification Coolify : [run 47603738810](https://github.com/takatakca/revers-canada-hope/actions/runs/47603738810) FAILURE. Le job a interrogé l'origine de preview Coolify (sslip.io) pendant 60 tentatives / 15 minutes; aucune réponse de santé contenant le SHA attendu n'a été obtenue. Cela ne prouve pas à lui seul l'état du domaine de production, mais ne certifie pas le déploiement Coolify du SHA courant.
- Production : une tentative directe de résolution DNS depuis cet environnement a échoué pour `reverscanada.ca`; le navigateur web n'a pas pu accéder aux endpoints. Dernière preuve datée dans le MAIN FILE Drive (2026-11-04) : `/healthz` rapportait `91c6618`, tandis que `/readyz` était HTTP 503. Le fichier Drive a été modifié le 2026-11-22, sans preuve consultée de complétion des actions REVERS O-09/O-11. Le SHA actuellement servi et la readiness de production restent NON VÉRIFIÉS.
- Dépendances documentées encore à prouver : clés runtime Coolify O-09, webhook Stripe O-10, migrations propres à REVERS O-11 (après lecture de l'historique), secrets/variable GitHub O-12, readiness C-09, puis smoke fonctionnel C-08. Aucun secret n'a été lu ou changé; aucune migration, requête à une base, transaction Stripe, livraison SMTP ou message externe n'a été exécuté. Aucun achat/abonnement. Aucun MongoDB.
- Résultat : audit source/CI réussi; déploiement Coolify non certifié; production et intégrations réelles non certifiées. Ne pas annoncer « LIVE » ou « 100 % » avant preuve du SHA exact, `/readyz` HTTP 200 et vérifications fonctionnelles autorisées.

— Taktak


## Écarts d'architecture vérifiés — audit de reprise 2026-12-05

- **Base de données :** le code et le `package.json` de `revers-canada-hope` utilisent `@supabase/supabase-js`; les handlers contact/infolettre écrivent dans les tables Supabase. Cela indique une dépendance à Supabase (PostgreSQL géré), et ne démontre pas le PostgreSQL auto-hébergé sur Coolify exigé par les règles permanentes de la mission. Aucun changement de base n'a été tenté. Écart à résoudre/faire confirmer par le propriétaire avant de déclarer la conformité d'architecture.
- **Courriels :** les handlers examinés pour contact et infolettre enregistrent les données, mais ne démontrent pas d'envoi de courriel. Aucun transport SMTP ni dépendance SMTP n'a été identifié dans le `package.json` et les fichiers examinés. Le libellé SMTP-only ajouté à la documentation n'est donc pas une preuve d'implémentation ou de livraison SMTP. Aucun courriel n'a été envoyé.
- Portée limitée : revue statique ciblée des fichiers `src/lib/contactService.ts`, `src/lib/newsletterService.ts`, `src/lib/newsletter.functions.ts`, `src/routes/api/contact.ts` et `package.json` sur le SHA applicatif `6cd57ae`. Ce n'est pas un audit exhaustif de tous les chemins d'envoi ni un test de production.

— Taktak



## Current verified handoff — 2026-12-08 02:08 EST

- Active branch: feat/smtp-server-only; current code batch SHA before documentation sync: 403d75cc6d5897a95b9eda32b60c46189187ec4f. Main remains 8277e52983da022872666afa3e62d5c6d6629e1e. No merge or deployment authorized or performed.
- Contact idempotency implemented: browser creates one UUID for a canonical submission fingerprint, stores only SHA-256 fingerprint + UUID in sessionStorage (no form content), reuses it across retries, and generates a new key if the content changes. API persists submission_key, handles unique conflict by returning the existing contact without repeating outbox/SMTP side effects. Supabase generated types updated.
- Migration 20261208010000_contact_submission_key.sql adds nullable UUID contacts.submission_key and unique (source, submission_key). It has NOT been applied to the operational REVERS database. Supabase project ref cmcbsbjxrrwtmxvcsbsg is absent from the connected Supabase project list; do not apply it to another project. Owner O-09/O-11 remain.
- Isolated PostgreSQL 17 integration workflow added. Initial run 48008783282 applied base + idempotency migrations and passed 4/4 tests (contact row retention, newsletter consent retention, retry uniqueness/new submission, HMAC unsubscribe state persistence). Tests were strengthened afterward to call the real SMTP transport functions with a mocked failing transport; rerun on the newest SHA is pending. Latest workflow runs on SHA 403d75c: REVERS CI 48011233329 queued; PostgreSQL integration 48011233333 pending. Do not claim latest CI green until both complete.
- HMAC unit test remains previously certified on e9461ec CI 47912506291 (24/24); current latest CI rerun pending.
- SMTP: Nodemailer TLS server transport; Resend absent from package.json/package-lock and Mongo/Mongoose absent from those dependency files. SMTP delivery is only simulated; production SMTP variables and real delivery remain unverified. No real secret or real email used.
- Essential language work: always-visible FR/EN/ES selector; browser-language default; remembered selection; Spanish essential nav/contact/donation/newsletter/privacy strings. Cookie-consent banner/settings added; no optional analytics/advertising tools are enabled, and third-party Google Fonts requests were removed. Privacy policy has FR/EN/ES content, names Pierre Lévesque, declares purposes and rights-request path. Exact record-retention periods still need owner/legal confirmation; rights-request identity verification and fulfilment have not been end-to-end verified.
- Welcome signup popup added with no invented discount amount. Project notes contain no confirmed discount amount; amount/offer terms remain owner input. Popup suppresses users with an authenticated REVERS TAKATAK session or a remembered registered flag; legacy registered users who are logged out on a new browser are not yet authoritatively recognized. Do not claim the never-show-existing-client rule fully certified.
- Help bubble added and hides when call/submit/primary CTA elements approach the bottom action zone. Actual mobile-device overlap/accessibility testing remains outstanding.
- Production LIVE: /healthz and /readyz could not be fetched by the web endpoint; current production SHA/readiness are NOT certified. Coolify runtime keys O-09 and production migrations O-11 remain owner actions. No production migration, merge, or deployment performed.
- Competitor review: official CHIP site reviewed; its mortgage calculator, eligibility, estimate and guided mortgage process are relevant only if REVERS is actually competing in home-equity lending. CHIP is not a direct competitor to a community family-support organization; sector relevance must be confirmed before adopting product features.
- Next: wait for latest REVERS CI + PostgreSQL integration runs on current branch head; fix any failures; create a draft PR for review (do not merge); update this handoff after completed checks; owner supplies correct REVERS Supabase/Coolify configuration and retention schedule; then perform authorized live rights, cookie, mobile and production health checks.


2026-12-08 PR #11 opened as DRAFT (https://github.com/takatakca/revers-canada-hope/pull/11), base main 8277e529, head feat/smtp-server-only d3d37e7. Not merged. REVERS CI 48011892138 queued; PostgreSQL integration 48011892150 pending. Tests strengthened to mock the actual Nodemailer transport in both contact and newsletter paths; do not reuse the earlier 4/4 result as certification of this newer test revision.


## Current agent handoff — 2026-12-11

Active repository: takatakca/revers-canada-hope.

### Completed source/CI work

- PR [#11](https://github.com/takatakca/revers-canada-hope/pull/11) remains draft/open/unmerged, branch feat/smtp-server-only, head e0a8d60d7aafd9685d6e25ff239ab373fb54be9e.
- Fixed three-language TypeScript errors by typing newsletter/donation helpers with Lang, passing the selected language through to the server, allowing es in donation server validation and using explicit English fallback for the FR/EN-only homepage editorial copy.
- Fixed Prettier errors in tests/postgres-retention.test.mjs without applying a repository-wide formatting change.
- [REVERS CI run 48802830633](https://github.com/takatakca/revers-canada-hope/actions/runs/48802830633) SUCCESS: dependency install, migration verification, TypeScript, lint, Node tests, Nitro build and production artifact validation.
- [PostgreSQL integration run 48802830629](https://github.com/takatakca/revers-canada-hope/actions/runs/48802830629) SUCCESS: isolated PostgreSQL 17 test role/schema/migration, uniqueness, SMTP failure retention and HMAC unsubscribe.
- PR [#12](https://github.com/takatakca/revers-canada-hope/pull/12) remains open/unmerged, with verified Montréal resource cards and test assertions. Head 8a93eb985bb7cdef754fc4a9bb6dcd7019d9c2b4; [CI run 48801538896](https://github.com/takatakca/revers-canada-hope/actions/runs/48801538896) SUCCESS.

### Production status and blockers

- Current public DNS could not resolve reverscanada.ca from this session; the site root, /healthz and /readyz were not retrievable. Production release SHA, TLS and readiness remain unverified.
- The most recent dated project/Drive record (2026-11-04) reported /healthz release 91c6618 and /readyz HTTP 503. This is historical, not fresh proof.
- O-09 (Coolify runtime settings/secrets), O-10 (Stripe webhook signing secret/events), O-11 (verify/apply only missing REVERS migrations in the exact operational project) and O-12 (worker secret and production URL/origin) remain owner actions.
- Operational Supabase ref cmcbsbjxrrwtmxvcsbsg was not available in the connected project list. Do not run any REVERS migration on a TAKATAK, ALKAO or FESTI ICE database.
- SMTP delivery has not been exercised with production credentials. PostgreSQL integration uses isolated test data and a deliberately failing/mocked SMTP transport; it does not send any email.
- Exact retention period, legal/privacy review, rights-request fulfilment, mobile QA, real Stripe/TAKATAK and restricted-support tests are incomplete.

### Guardrails observed

No email, SMS, customer message, payment, purchase, refund, production database change, production configuration change, DNS change, merge, deployment, reset or destructive action was performed. No secrets were accessed or changed.

Next action: owner completes O-09/O-10/O-11, then verify /healthz.release and /readyz at the real production domain, complete O-12, and run C-08. Review/merge PRs only with Matt's explicit decision. Google Drive MAIN FILE sync remains pending because the Drive connector was disabled/unavailable in this session.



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
