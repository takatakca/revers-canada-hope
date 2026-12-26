# REVERS CANADA — Project status

## Production au 26 décembre 2026, vers 03 h 12 HNE

Sur `https://reverscanada.ca`, `/healthz` répond `ok=true` et `/readyz` répond `ok=false`. Les deux réponses identifient `revers-canada-web` et la version `7d7d5510798e8eaa76ad6c448eac969042d3d1a5`. Le commit de #14, `c85d9f27d33a5442a4a51e62cacee9064ad0f151`, reste à publier. La réponse publique ne révèle pas la cause de l’indisponibilité.

## Preuve d'acceptation publique — 2026-12-12 (runner GitHub, lecture seule)

- PR #11 head de la sonde : a82c0d29d83b8ec995adfd0a6f6a9c2f0fea91b9. CI push 48939108527 SUCCESS et PR 48939113424 SUCCESS. PostgreSQL push 48939108530 et PR 48939113410 SUCCESS.
- La sonde 48939113505 utilise seulement DNS + HTTPS HEAD/GET; aucun secret ni POST.
- DNS de GitHub Actions : apex et www résolvent vers 209.145.49.63.
- HTTPS root sur apex et www : HEAD réussis avec validation TLS normale (pas d'option insecure).
- /healthz : ok=true et release 8277e52983da022872666afa3e62d5c6d6629e1e, exactement égal au SHA de main recontrôlé.
- /readyz : HTTP 503, corps {"ok":false,"service":"reverscanada-web","release":"8277e52983da022872666afa3e62d5c6d6629e1e"}. Le workflow d'acceptation se termine FAILURE à juste titre sur cette condition. Production est accessible, TLS fonctionne, et le bon SHA est servi; l'application n'est PAS prête.
- Le code src/routes/readyz.ts sur main (blob 1effa5b4c2c61227dccd9bcb47eacf0ccf531876) calcule la readiness par combinaison de PUBLIC_SITE_URL, REVERS_SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY et un SELECT borné réussi sur la table opérationnelle contacts. Le corps public ne révèle pas la raison précise; O-09 runtime et/ou O-11 base/migrations doivent être vérifiés par le propriétaire dans les services exacts.
- Le run worker 48927953341 reste un no-op : variables URL/token vides, aucun POST ni événement livré; O-12 non terminé.
- Google Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE; notes GitHub seulement.

## Contrôle live suivant — 2026-12-12 (lecture seule)

- **main** : SHA courant `8277e52983da022872666afa3e62d5c6d6629e1e`. CI push [47605401413](https://github.com/takatakca/revers-canada-hope/actions/runs/47605401413) SUCCESS sur ce SHA; run [47796591843](https://github.com/takatakca/revers-canada-hope/actions/runs/47796591843) annulé, pas un échec de test.
- **PR #11** : ouverte/draft/non fusionnée, head `f254c73557c7fa92c4e61ab2b6fb22bfa0d95cc1`, mergeable au dernier état. Les quatre jobs exact-head sont SUCCESS : push CI [48908751792](https://github.com/takatakca/revers-canada-hope/actions/runs/48908751792), push PostgreSQL [48908751813](https://github.com/takatakca/revers-canada-hope/actions/runs/48908751813), PR CI [48908755860](https://github.com/takatakca/revers-canada-hope/actions/runs/48908755860), PR PostgreSQL [48908755888](https://github.com/takatakca/revers-canada-hope/actions/runs/48908755888).
- **PR #12** : ouverte/non fusionnée, head `d1f3c7068b647c07819ed1336cbc1fe47164ff31`, mergeable au dernier état. REVERS CI [48859014935](https://github.com/takatakca/revers-canada-hope/actions/runs/48859014935) SUCCESS. Son unique revue enregistrée est COMMENTED par le bot Claude (revue sautée faute de crédits), aucun APPROVE. Aucun crédit acheté.
- **Coolify** : le workflow [Confirm REVERS CANADA on Coolify 47605476765](https://github.com/takatakca/revers-canada-hope/actions/runs/47605476765), exécuté le 2026-12-06 sur main SHA `8277e529`, est FAILURE après 60 tentatives/15 min. Le log indique que l'origin interrogé était le preview historique `http://awgyeyiknkiq2vwshfdlg3f6.209.145.49.63.sslip.io`, et non `https://reverscanada.ca`; son champ release est resté vide. Ce résultat est historique, ne constitue pas une mesure actuelle du domaine de production et ne prouve pas ce qui est servi aujourd'hui. Le déploiement MochaHost correspondant est skipped par conception (Coolify est le chemin visé).
- **DNS/TLS** : getent et curl du runner n'ont pas résolu reverscanada.ca ou www; mais le même résolveur échoue aussi pour github.com, google.com, cloudflare-dns.com et dns.google. Le DNS public de la cible est donc INDETERMINATE depuis ce runner, pas déclaré NXDOMAIN ni hors ligne. Le navigateur web n'a pas pu récupérer /, /healthz ou /readyz. Aucune négociation TLS, aucun certificat, aucun statut HTTP, aucun healthz.release ou readyz 200 n'a été observé. Une connexion directe de ce runner à 209.145.49.63 (IP encodée dans l'ancien hostname preview) a été refusée sur 80 et 443; ce n'est pas une preuve de l'adresse actuelle de production.
- **Worker O-12** : run planifié [48927953341](https://github.com/takatakca/revers-canada-hope/actions/runs/48927953341) SUCCESS, mais les logs du job montrent `SITE_URL` vide et `WORKER_TOKEN` vide, affichent « REVERS outbox is not configured in the GitHub production environment », puis `exit 0` avant le POST `/api/internal/takatak/outbox`. Aucun événement TAKATAK n'a été livré. Un statut SUCCESS de ce workflow représente uniquement le garde-fou no-op, pas une intégration fonctionnelle.
- **Drive** : Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE`, non installé. Notes signées conservées dans GitHub seulement; aucune alternative de stockage substituée.
- **Dépendances owner** : O-09 runtime Coolify; O-10 secret de signature Stripe et configuration des événements; O-11 accès au projet Supabase REVERS `cmcbsbjxrrwtmxvcsbsg` et contrôle historique avant application exclusive des migrations manquantes; O-12 URL/token worker partagés. Le plugin Supabase est listé disponible mais n'est pas installé/connecté ici. Aucun secret consulté ou changé; aucune migration/SQL de production; aucun paiement, envoi email/SMS/HTTP POST, déploiement, DNS edit, reset ou déconnexion.



## Vérification finale de traduction et CI — 2026-12-11

- **PR #11** : toujours ouverte, draft et non fusionnée. Head applicatif/test validé : `02d4e7d55d3319a601b3904997bbd80b2e2a97ef`. REVERS CI [48908525934](https://github.com/takatakca/revers-canada-hope/actions/runs/48908525934) et son miroir PR [48908532972](https://github.com/takatakca/revers-canada-hope/actions/runs/48908532972) : **SUCCESS** (installation, migration QA, typecheck, lint, tests, build, validation output). PostgreSQL [48908525959](https://github.com/takatakca/revers-canada-hope/actions/runs/48908525959) et miroir PR [48908532983](https://github.com/takatakca/revers-canada-hope/actions/runs/48908532983) : **SUCCESS** (schéma isolé, migration idempotency, contraintes, tests de rétention/désinscription). Le présent commit ne change que la documentation et doit encore avoir son CI exact-head vérifié.
- **Traduction ES terminée sur la page d'accueil** : objet homeCopy.es complet, mêmes clés que EN; la route choisit homeCopy[lang]. Textes alternatifs des trois volets, libellés header/CTA/menu/compte, document.title, description, og:title et og:description désormais localisés. Le test tests/homepage-spanish-copy.test.mjs couvre parité structurelle et métadonnées.
- **PR #12** : ouverte et non fusionnée, head `d1f3c7068b647c07819ed1336cbc1fe47164ff31`; REVERS CI [48859014935](https://github.com/takatakca/revers-canada-hope/actions/runs/48859014935) **SUCCESS**. Le code de cartes de ressources et disclosure prix a passé CI 48858669962 sur d3690e5b.
- **DNS / production** : getent ne résout pas reverscanada.ca ni www.reverscanada.ca dans ce runner. HTTPS sur racine, /healthz et /readyz retourne curl exit 6 avant connexion. Cela ne prouve pas que le site est hors ligne; SHA de production, TLS, santé et readiness restent non vérifiés. Aucun déploiement.
- **Google Drive** : DISABLED_BY_ADMIN / NOT_AVAILABLE. Aucune note Drive ne peut être écrite par ce compte. Worklog et documents canoniques signés sont dans GitHub.
- Aucun merge, approbation, deploy, reset, secret, migration de production, courriel, paiement, modification DNS ou traitement de données personnelles. Ni PR n'est déclarée LIVE; le code CI vert ne prouve pas la publication.


## Vérification de reprise — 2026-12-11 (Québec)

- PR #11 est ouverte, en brouillon et non fusionnée. Code/test head validé : 01cbffe043783cb02e9c2e3b78c538a8683963fa. [REVERS CI 48908047975](https://github.com/takatakca/revers-canada-hope/actions/runs/48908047975) **SUCCESS** : installation, migration QA, TypeScript, lint, tests unitaires, build et validation de sortie. [PostgreSQL 48908047972](https://github.com/takatakca/revers-canada-hope/actions/runs/48908047972) **SUCCESS** : schéma isolé, migration d'idempotence, contraintes, conservation après échec SMTP simulé et désinscription HMAC. Un commit documentaire pourra suivre ce SHA; son CI doit être vérifié séparément.
- PR #12 est ouverte et non fusionnée, head d1f3c7068b647c07819ed1336cbc1fe47164ff31. [REVERS CI 48859014935](https://github.com/takatakca/revers-canada-hope/actions/runs/48859014935) **SUCCESS** pour ce head; le test des cartes de ressources a aussi passé sur l'implémentation d3690e5b via run 48858669962.
- Traduction espagnole de la page d'accueil réalisée dans la branche PR #11 : objet éditorial homeCopy.es complet et structurellement aligné sur l'anglais, sélection homeCopy[lang], libellés du header, textes alternatifs et test tests/homepage-spanish-copy.test.mjs.
- DNS : résolution locale absente pour reverscanada.ca et www.reverscanada.ca; appels HTTP à la racine, /healthz et /readyz échouent avant connexion (curl exit 6). Cela ne permet pas de conclure que le site est hors ligne; le SHA servi, TLS et la disponibilité réelle sont **non vérifiés**.
- Google Drive est DISABLED_BY_ADMIN / NOT_AVAILABLE; aucune écriture Drive possible depuis ce compte. Les notes signées sont consignées dans le WORKLOG et les documents canoniques GitHub.
- Aucun merge, approbation, déploiement, reset, courriel, secret, migration de production, paiement ou modification DNS n'a été exécuté. Le projet n'est pas déclaré LIVE ni 100 %.

Updated: 2026-10-14. Source: GitHub `takatakca/revers-canada-hope`, default branch `main`.

## Verified completed
- GitHub migration/PR #1 merged 2026-10-10. Lovable-only Vite adapter removed.
- TanStack Start + Nitro Node.js 22, cPanel Passenger immutable release loader, `/healthz` and `/readyz`.
- FR/EN public pages for RêvPÈRE, programs, contact, donations, resources, housing, food and organization.
- Contact form saves server-side, produces privacy-minimized TAKATAK lead outbox record.
- TAKATAK launch/exchange contract, service authentication, server-side derived product session and outbox code in repository.
- Newsletter with explicit consent and backend save acknowledgement (provider not connected).
- Stripe one-time and recurring Checkout code with signed payment webhook and a verified status screen (no live transaction verified).
- SEO cleanup, canonical sitemap, privacy corrections, searchable community resources.
- **First completed CI at initial resumption:** [REVERS CI run 38610837318](https://github.com/takatakca/revers-canada-hope/actions/runs/38610837318) succeeded for `ede77977b686057c657ae1e9bdf6707aa692e21b`.

## Incomplete / not verified
- Production deployment: **BLOCKED** by missing `MOCHAHOST_HOST` in GitHub `production` environment; no release uploaded in observed workflow run [38610837590](https://github.com/takatakca/revers-canada-hope/actions/runs/38610837590).
- MochaHost application instance, domain DNS/TLS and `https://reverscanada.ca/healthz`: no successful external verification.
- Actual production Supabase migration state, Stripe signed webhook, Stripe recurring renewals/cancellations and tax-receipt eligibility not confirmed.
- TAKATAK live token exchange, HMAC outbox delivery and entitlement contract not confirmed.
- Newsletter sending integration and opt-out delivery workflow not built/verified.
- Support intake has categories but no dedicated private case-management dashboard. Do not claim operational crisis response.
- No controlled evidence of production end-to-end security, accessibility or payment tests.

The repository is **not 100% complete** and the website must **not** be called deployed until the documented gates pass.

## Database account access finding (2026-10-14)

Connected Supabase currently lists TAKATAK STAGING, FESTI ICE, TAKATAK Dashboard, foodhub and ALKAO, but **does not list the operational REVERS project ref `cmcbsbjxrrwtmxvcsbsg`** found in repository configuration. The live REVERS database cannot be migrated or verified from this connection. Do not apply REVERS SQL to other TAKATAK projects.

## Incremental verification, 2026-10-14

- [CI 38613967661](https://github.com/takatakca/revers-canada-hope/actions/runs/38613967661) passed after server-only donation intent migration to TanStack server functions.
- [CI 38614682169](https://github.com/takatakca/revers-canada-hope/actions/runs/38614682169) passed after TAKATAK session and Stripe payment validation hardening.
- New `node:test` validation checks were introduced after those runs. At the time of capture, CI `38615246341` for `193e729c` was queued, so their success is **not yet claimed**.
- CI-triggered deploys still fail before SSH due to missing `MOCHAHOST_HOST`; exact production release unverified.

## Lockfile recovery and interface correction (2026-10-14)

- GitHub [repair-lockfile run 38615786073](https://github.com/takatakca/revers-canada-hope/actions/runs/38615786073) completed **successfully**; bot commit `8f3ba2b67f50ec83913c2caf40f7be7c9dc583ab` synchronized the lockfile. Main/deploy restored to `npm ci` pending fresh full CI result.
- Removed misleading welcome popup and unverified event/ad claims. Mobile home-screen installation now uses an actual browser prompt where supported and fallback instructions elsewhere; device verification remains pending.


## Most recent verified pipeline (2026-10-14)

- `d55a2b139903f83e310c7839399dc4c7f3d5ca6d` passed all [CI run 38616454152](https://github.com/takatakca/revers-canada-hope/actions/runs/38616454152), after formatting the validation tests.
- [Deploy run 38616599494](https://github.com/takatakca/revers-canada-hope/actions/runs/38616599494) failed before remote upload due to missing `MOCHAHOST_HOST`. No release was observed in production.
- Added scheduled TAKATAK event outbox worker workflow; production credentials remain unconfigured/unverified.

Latest source verification: [CI 38616907443](https://github.com/takatakca/revers-canada-hope/actions/runs/38616907443) passed for `090e55d5`; [deploy 38617055204](https://github.com/takatakca/revers-canada-hope/actions/runs/38617055204) failed before upload at `MOCHAHOST_HOST`. A direct DNS/curl probe for `reverscanada.ca` in this environment could not resolve the host. The site remains **unverified / not deployed by this session**.

Last objectively green source CI: [38617278856](https://github.com/takatakca/revers-canada-hope/actions/runs/38617278856), commit `cb03c7a9`, including Node tests and production build. Deployment [38617413243](https://github.com/takatakca/revers-canada-hope/actions/runs/38617413243) still fails missing `MOCHAHOST_HOST` before file transfer. Documentation-only successors require a new SHA-specific CI check.

## Recurring-donation development (2026-10-15)

A signed Stripe invoice and subscription event handler plus unique recurring-invoice ledger migration were committed under `8165bd3bb4476f70ee28aef6550ea55c66f5a154`. TypeScript database types and unit tests were added. This is **code implementation**, not proof that recurring payments run in production. REVERS migration, live webhook event, billing renewal and cancellation testing are not yet possible without the operational REVERS Supabase project and Stripe test-mode configuration. Public release remains unverified.

## CI confirmation (2026-10-15)
- [REVERS CI 38775784157](https://github.com/takatakca/revers-canada-hope/actions/runs/38775784157) **success** on commit `0be884a53bc1bbe139607f02950745ab78f390fb`: npm ci, migration check, typecheck, lint, unit tests including recurring invoices, production build and artifact inspection.
- [MochaHost deployment 38775967756](https://github.com/takatakca/revers-canada-hope/actions/runs/38775967756) **failed before upload**: missing `MOCHAHOST_HOST` production secret, explicitly verified in job log.
- Added fail-closed billing guard: monthly Stripe Checkout is disabled until the server can query the new recurring-invoice table. One-time checkout can remain independent. The guard itself requires CI verification on the next SHA.

## Server-only form RLS hardening (2026-10-15)

Prepared migration `supabase/migrations/20261015133000_lock_down_public_form_writes.sql` revokes `anon`/`authenticated` direct DML and the old public write RLS policies on contacts, newsletter subscribers and donation intents. This is the required database half of the server-only form transition. **The migration is not applied** because the connected Supabase account does not expose the REVERS operational project. No existing unrelated project's tables were touched. Latest Stripe ledger guard passed [REVERS CI 38776251714](https://github.com/takatakca/revers-canada-hope/actions/runs/38776251714) on `a0feb15c`.

## API payload safety (2026-10-15)

Untrusted public contact and Stripe webhook bodies now pass through a bounded stream reader. Contact requests are capped at 16 KiB; signed Stripe webhook payloads are capped at 256 KiB, returning HTTP 413 on excess. New Node tests verify exact boundaries and UTF-8 byte lengths. This code requires a fresh CI run after push. The prior RLS migration source passed [CI 38776537435](https://github.com/takatakca/revers-canada-hope/actions/runs/38776537435), but was not applied to the missing REVERS Supabase connection.

## Latest verified code and deployment (2026-10-15)
- Source SHA `dcd339c04cb19f138c0e4ccc0e28a66c2d4881a6`: [CI 38776928312](https://github.com/takatakca/revers-canada-hope/actions/runs/38776928312) **success** for Node unit tests, typecheck, lint and Nitro build.
- [Deployment 38777067780](https://github.com/takatakca/revers-canada-hope/actions/runs/38777067780) **failure before upload** from absent `MOCHAHOST_HOST`. Production unverified.
- Recurring invoice and public-table restriction SQL migrations remain **unapplied** to REVERS Supabase; live Stripe and TAKATAK integrations remain unverified.


## Restricted support-operations source (2026-10-15)
- Added `/admin/support` with bilingual case list, status filtering, pagination and real status updates backed by `contacts`.
- `GET/PATCH /api/internal/revers/support` accesses **only** `source=REVERS_CANADA_GAR`; all reads/writes require a valid cryptographically signed TAKATAK derived product session and a server-configured delegated TAKATAK UUID.
- Mutation validates the expected current status, current legal status constraint (`new/reviewed/archived`), JSON origin and request-size cap. No anonymous or general REVERS member receives case-management privileges.
- New authorization tests: `tests/support-admin.test.mjs`. Code commit [e8991116](https://github.com/takatakca/revers-canada-hope/commit/e89911160766e7e798bf7027f04bc3a7780e7f43). Production operator delegation and private data workflow **not tested live**.


## Most recent verified results (2026-10-15)
- **Support console compiled/tested:** [CI 38791380042](https://github.com/takatakca/revers-canada-hope/actions/runs/38791380042), commit `9a75362e`, successful.
- **Newsletter opt-out compiled/tested:** [CI 38791857874](https://github.com/takatakca/revers-canada-hope/actions/runs/38791857874), code `460992911d43b153ca3c6b7624384c032cf1fbe5`, successful. Includes HMAC token verification, POST-only confirmed unsubscribe, no mutation on GET preview and consent false after unsubscribe. Existing unsubscribed subscriber cannot silently resubscribe by repeating signup.
- **MochaHost:** [deploy 38792000621](https://github.com/takatakca/revers-canada-hope/actions/runs/38792000621) failed *before upload* at missing GitHub secret `MOCHAHOST_HOST`. No production release verified.
- **Database:** current connected Supabase projects do **not** include the REVERS-specific operational project; do not apply migrations to a neighboring TAKATAK project.
- **Email:** provider and sender not connected, so opt-out link rendering in real email remains pending. Do not claim email delivery exists.


## Case-management accountability — verified source only (2026-10-15)
- Added `revers_support_status_audit` **REVERS-only** SQL migration `20261015235500_support_status_audit.sql`; private, RLS enabled, table DML removed from `anon` and `authenticated`. No contact message, name, phone, email, or child/family content is copied into the audit.
- Atomic `SECURITY INVOKER` RPC `revers_transition_support_status` changes a case status only from the expected previous status and writes the responsible TAKATAK operator UUID in the same transaction. Only `service_role` receives execute; the API requires a valid signed product session and explicit REVERS operator UUID delegation.
- `/admin/support` now displays the last 50 recorded changes for each case on operator request; the private API filters contact records to `REVERS_CANADA_GAR`.
- [CI 38848287271](https://github.com/takatakca/revers-canada-hope/actions/runs/38848287271) **success** on `98295aa1e3541bfe04a956c6d432dc0a05e39c2e`: typecheck, lint, unit tests and Nitro build. New tests are static safety checks, **not** a real Postgres migration proof.
- [deployment 38848381314](https://github.com/takatakca/revers-canada-hope/actions/runs/38848381314) **failure** at missing `MOCHAHOST_HOST`, before SSH/upload. No live release.
- REVERS operational Supabase `cmcbsbjxrrwtmxvcsbsg` is absent from connected projects; audit and earlier migrations remain **unapplied**, so live case mutations cannot be claimed working. Existing status changes made before this migration have no retroactive audit.


## TAKATAK outbox durability hardening (2026-10-16)
- Source commit `5fff67c33bcbe067149450409d7ecc76e8f67ccc` adds fail-closed checks on the REVERS→TAKATAK outbox worker. Previous implementation ignored Supabase errors while recovering stale rows and persisting successful or failed delivery states, potentially reporting success without committed acknowledgement.
- Worker now rejects failed stale-row recovery/claims; records `delivered` and `retrying`/`failed` only when a matching `processing` row is confirmed updated. Acknowledgement failure results in a retry using the unchanged `event_id`, requiring deduplication at TAKATAK. Inability to persist retry state propagates an HTTP 503, not fabricated success.
- `src/lib/takatak/outbox-state.ts` exports a small side-effect-free persistence assertion and bounded exponential retry policy; `tests/takatak-outbox-state.test.mjs` covers empty/error updates and boundary retries. [CI 38942916738](https://github.com/takatakca/revers-canada-hope/actions/runs/38942916738) **SUCCESS** (npm ci, migration QA, TypeScript, lint, unit tests, Nitro production build).
- [MochaHost 38943041446](https://github.com/takatakca/revers-canada-hope/actions/runs/38943041446) **FAILURE** at pre-transfer secret gate: `Missing required deployment secret: MOCHAHOST_HOST`. No SSH/upload/release health check occurred.
- `curl https://reverscanada.ca/healthz` and `/readyz` from this runner returned DNS resolution failure (`Could not resolve host`). The operational REVERS Supabase project remains absent from the connected project list. **Production still unverified.**


## Public family-resource directory (2026-10-16)
- The bilingual `/ressources` directory now links to the official Gouvernement du Québec family mediation guide and Retraite Québec shared-custody/Family Allowance instructions, in addition to the existing verified 211 Grand Montréal and JuridiQC external pages.
- The page explicitly states these external services are independent from REVERS CANADA and eligibility/timing must be checked with each provider. It makes no unverified partner or availability claim.
- Code: `src/routes/ressources.tsx`, `tests/resource-directory.test.mjs` (basic URL/disclaimer regression tests). Pushed source SHA `48bf4f4534c8bd9b16faf22fe16419f02eda74d9`. [CI 38943633417](https://github.com/takatakca/revers-canada-hope/actions/runs/38943633417) **SUCCESS** after Prettier-only test fixes, including lint, unit tests, TypeScript and build.
- This is source QA only: real-browser usability, provider availability and hosting remain unverified. Automatic [Deploy 38943739162](https://github.com/takatakca/revers-canada-hope/actions/runs/38943739162) was initiated after successful CI; its terminal result must be inspected, never inferred.

## Hosting status (2026-10-26)
- Live `reverscanada.ca` = MochaHost reseller account `reverscanada` (`209.42.24.129`), serving an **older** build than `main` (no `/readyz` route). `deploy-mochahost.yml` has never uploaded (missing `MOCHAHOST_HOST`).
- Non-production Coolify preview `reverscanada-preview` (vps2) auto-builds `main`; `bea8bfd` built and passed `/healthz`. Domain **not** switched; release awaits owner approval and the server secrets/migrations listed in `docs/DEPLOYMENT.md`.

## Pipeline status (2026-10-27)
- Pushes to `main` no longer fail at the missing MochaHost secrets: MochaHost publication is opt-in (`REVERS_MOCHAHOST_DEPLOY=true`). `confirm-coolify.yml` verifies that Coolify serves each CI-validated commit, on the preview until the domain is released.

## Hosting status (2026-10-27)
- `reverscanada.ca` is served by Coolify (`reverscanada`, vps2), release `2f4754c` verified on `/healthz`. Server secrets and migrations are still missing, so forms, donations and sign-in are not operational and `/readyz` is 503.

## 2026-10-29
- The header layout fix for laptop widths is in review. Production still needs the owner steps in `docs/OWNER_ACTIONS.md`.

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


## Current verification — 2026-12-11

- Active source branch for SMTP/contact/privacy work: feat/smtp-server-only, PR [#11](https://github.com/takatakca/revers-canada-hope/pull/11), draft, not merged. Current head e0a8d60d7aafd9685d6e25ff239ab373fb54be9e.
- [REVERS CI #187 / run 48802830633](https://github.com/takatakca/revers-canada-hope/actions/runs/48802830633) SUCCESS on the exact current PR #11 head: install, migration verification, TypeScript, lint, Node tests, build, and production-output verification all passed.
- [PostgreSQL integration #41 / run 48802830629](https://github.com/takatakca/revers-canada-hope/actions/runs/48802830629) SUCCESS on the same SHA: isolated PostgreSQL schema, contact-idempotency migration, constraints, SMTP-failure persistence tests, retry deduplication and HMAC unsubscribe persistence passed.
- Follow-up repairs: TypeScript now accepts the selected fr | en | es locale for newsletter and donation flows; the donation server schema accepts Spanish; homepage editorial copy remains authored FR/EN and explicitly falls back to English while Spanish is selected. PostgreSQL integration tests were formatted and CI passes.
- Independent resource directory PR [#12](https://github.com/takatakca/revers-canada-hope/pull/12), branch agent/revers-resource-directory-20261211, adds Maison Oxygène Montréal, Pères Séparés inc. and CooPÈRE Rosemont in FR/EN. [REVERS CI #178 / run 48801538896](https://github.com/takatakca/revers-canada-hope/actions/runs/48801538896) passed. PR #12 remains open and unmerged.
- Production remains NOT CERTIFIED. DNS resolution for reverscanada.ca failed in web and terminal checks; root, /healthz and /readyz could not be reached. No current production release SHA or readiness HTTP status was observed.
- Last dated project/Drive evidence (2026-11-04) records /healthz release 91c6618 and /readyz HTTP 503. This historical snapshot must not be presented as current.
- Owner actions still required: O-09 Coolify runtime configuration; O-10 Stripe webhook signing secret/events; O-11 verify migration history and apply only missing REVERS-specific migrations to the correct operational Supabase project; O-12 configure the outbox worker secret/URL/origin after readiness passes. Correct REVERS Supabase ref cmcbsbjxrrwtmxvcsbsg was not available to this session.
- No real email was sent; SMTP delivery is not certified by mocked transport-failure tests. No payment, database migration, production configuration, merge or deployment was performed.
- Google Drive master-note synchronization is still pending: the Drive connector was unavailable/disabled in this session. Do not infer that the Drive MAIN FILE was modified.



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
