# REVERS CANADA — Prioritized task queue

## Priorité du 26 décembre 2026

Avant toute fusion qui déclenche Coolify, confirmer la stabilité de VPS2. Le responsable de la base doit vérifier la migration `20261208010000_contact_submission_key` et la contrainte unique sur `(source, submission_key)`. Vérifier également la configuration prévue en O-09. Après publication autorisée, comparer les deux réponses publiques au SHA complet de main.

## Nouvelle priorité — acceptation externe prouvée, readiness bloque (2026-12-12)

| Priorité | Élément | État | Déblocage / preuve exigée |
| --- | --- | --- | --- |
| P0 | DNS/TLS / SHA production | PASS depuis runner GitHub | apex+www → 209.145.49.63; HEAD HTTPS apex/www passe TLS; /healthz confirme exactement main 8277e52983da022872666afa3e62d5c6d6629e1e |
| P0 | /readyz | FAIL / HTTP 503 | ok=false avec release main; vérifier O-09 (PUBLIC_SITE_URL, REVERS_SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) et O-11 (table contacts, migrations/historique) dans les bons systèmes |
| P0 | O-09 Coolify runtime | OWNER BLOCKED | Le propriétaire doit confirmer/remplir les quatre variables de readiness au bon service; aucune valeur vue ou modifiée ici |
| P0 | O-11 REVERS Supabase | OWNER BLOCKED | Le propriétaire doit connecter le projet REVERS cmcbsbjxrrwtmxvcsbsg, lire historique, appliquer seulement migrations manquantes; aucune requête DB exécutée |
| P0 | O-10 Stripe | OWNER BLOCKED | Signing secret et événements, puis test-mode vérifié; aucun événement/payment exécuté |
| P0 | O-12 TAKATAK worker | OWNER BLOCKED | GitHub Production URL/token toujours vides d'après run 48927953341 no-op; aucune livraison |
| P0 | Drive MAIN FILE | ADMIN BLOCKED | DISABLED_BY_ADMIN / NOT_AVAILABLE; aucune note Drive |
| P1 | PR #11 | Draft/open; code et workflow CI verts; production probe correctement bloquée sur readiness | 4 jobs CI+Postgres verts; sonde read-only : DNS/TLS/health SHA pass, ready 503 |
| P1 | PR #12 | Open/unmerged | Resource implementation CI 48858669962 SUCCESS; note audit commit c30a7ac47e9d07a9fed327a89642db90a6c6396f |

Pas de merge ni d'approbation demandés. Production release SHA vérifié mais readiness n'étant pas 200, NE PAS déclarer LIVE-ready ou 100%. Aucun reset, déploiement, secret, migration, paiement, email, POST externe ou modification DNS.
## Priorité de clôture — recontrôle live du 2026-12-12

| Priorité | Action | État actuel | Déblocage / preuve exigée |
| --- | --- | --- | --- |
| P0 | O-09 Coolify runtime | OWNER BLOCKED | configuration runtime exacte dans Coolify par le propriétaire; pas de secret à créer/lire ici |
| P0 | O-10 Stripe webhook | OWNER BLOCKED | secret de signature dans le compte REVERS et événements configurés par l'opérateur; aucun test live lancé |
| P0 | O-11 Supabase REVERS | OWNER BLOCKED | accès au projet `cmcbsbjxrrwtmxvcsbsg`, lecture migration history, appliquer seulement les migrations REVERS manquantes après validation; aucune base touchée |
| P0 | O-12 TAKATAK worker | OWNER BLOCKED | définir URL et token identique dans GitHub Production et Coolify; run planifié 48927953341 prouve que les deux variables GitHub étaient vides et que le workflow a été no-op sans POST |
| P0 | Acceptation DNS/TLS/served SHA/readyz | NON CERTIFIÉ | DNS du runner non fiable (échoue également sur domaines témoins); obtenir une sonde indépendante qui résout le domaine, vérifie TLS, `/healthz.release` égal au SHA courant et `/readyz` HTTP 200 |
| P0 | Google Drive MAIN FILE | ADMIN BLOCKED | connecteur DISABLED_BY_ADMIN / NOT_AVAILABLE; pas de synchronisation, pas de contournement |
| P1 | PR #11 et #12 | Source/test CI verts, non fusionnées | PR #11 head f254c735 (4 checks exact-head verts); PR #12 head d1f3c706 (CI 48859014935 vert); ne pas fusionner pour rien |
| P1 | Coolify confirmation historique | FAILURE historique, preview seulement | run 47605476765 du 6 déc. après 60 tentatives sans release au preview sslip.io; nouvelle preuve de production requise |

Les vérifications automatiques de code ne remplacent ni les items owner ni la preuve de production. Les deux PR restent ouvertes; aucun merge, approval, déploiement, reset, secret, migration prod, email, paiement, POST externe ou modification DNS.



## Mise à jour — 2026-12-11 — ES homepage & validation

| Priorité | Tâche | État | Preuve / critère |
| --- | --- | --- | --- |
| P1 | Traduction ES complète de la page d'accueil | Code/test terminé; head 02d4e7d55d3319a601b3904997bbd80b2e2a97ef validé | REVERS CI 48908525934 et 48908532972 SUCCESS; Postgres 48908525959 et 48908532983 SUCCESS; copies éditoriales, textes alternatifs, CTA/header, métadonnées navigateur/Open Graph |
| P0 | Validation du dernier commit documentaire | En attente de CI exact-head | Tous les jobs doivent finir SUCCESS; les runs précédents ne sont pas transférables au SHA documentaire |
| P0 | DNS / santé / release production | Bloqué / non certifié | DNS du runner sans résultat sur apex/www; curl 6 pour racine, /healthz, /readyz; exiger preuve externe du SHA, TLS, /readyz 200 |
| P0 | Notes Drive | Bloqué par administrateur | Google Drive DISABLED_BY_ADMIN / NOT_AVAILABLE; journal signé GitHub utilisé sans contournement |
| P1 | Resource directory PR #12 | PR ouverte/non fusionnée; head d1f3c7068b647c07819ed1336cbc1fe47164ff31; CI 48859014935 SUCCESS | Vérification d'implémentation PR #12 48858669962 SUCCESS |

PR #11 reste ouverte, draft, non approuvée/non fusionnée. PR #12 reste ouverte et non fusionnée. Aucun déploiement, reset, secret, migration de prod, courriel, paiement ni modification DNS. CI vert ≠ LIVE.


## Reprise du 2026-12-11 — traduction ES et vérification CI

| Priorité | Tâche | État | Critère / preuve |
| --- | --- | --- | --- |
| P1 | Traduction espagnole de la page d'accueil | Code et tests terminés sur PR #11; CI vert sur code/test SHA 01cbffe043783cb02e9c2e3b78c538a8683963fa | homeCopy.es complet, mêmes clés que EN, header/CTA/menu/alt texts ES, test homepage-spanish-copy.test.mjs; REVERS CI 48908047975 SUCCESS |
| P1 | Intégration PostgreSQL isolée de PR #11 | Test complet vert | run 48908047972 SUCCESS; ne prouve pas migration sur la base de production |
| P1 | Répertoire de ressources PR #12 | Head d1f3c7068b647c07819ed1336cbc1fe47164ff31; CI 48859014935 SUCCESS | PR ouverte/non fusionnée; CI d'implémentation des cartes 48858669962 |
| P0 | Revalider le head documentaire courant PR #11 | À vérifier après ce commit documentaire | CI exact-head doit finir SUCCESS; aucun démarrage/queue ne vaut validation |
| P0 | DNS, TLS, /healthz, /readyz, SHA de production | BLOQUÉ / non vérifié | Résolution DNS absente pour apex et www; curl exit 6; aucune preuve LIVE. Ne pas annoncer hors ligne sur la seule base de ce runner |
| P0 | Accès notes Drive | BLOQUÉ par administrateur | Google Drive DISABLED_BY_ADMIN / NOT_AVAILABLE; ne pas contourner via un autre connecteur |

Les PR #11 et #12 restent ouvertes, sans approbation ni fusion. Aucun déploiement, reset, secret, migration de prod, message/courriel ou paiement. La validation de code ne vaut pas preuve de publication.

| Priority | Task | State | Evidence / acceptance |
| --- | --- | --- | --- |
| P0 | Release `main` on Coolify (or configure MochaHost) | domain switched 2026-10-27; server secrets + migrations pending | `reverscanada.ca` serves `2f4754c` from Coolify. Add the runtime secrets listed in `docs/DEPLOYMENT.md`, apply migrations, set `REVERS_COOLIFY_ORIGIN`, prove HTTP-200 `/readyz` |
| P0 | Gate deployment on successful CI SHA and check production SHA | code implemented; live verify pending | `workflow_run` on successful push, `/healthz.release` matches validated Git SHA, rollback on failure |
| P0 | Regenerate and commit a synchronized npm lockfile | complete; `npm ci` verified in CI 38617278856 | `npm ci` fails with EUSAGE: missing Nitro/Supabase/Stripe packages and invalid transitive versions; regenerate with Node 22/npm 10, commit lockfile, restore `npm ci` |
| P0 | Configure MochaHost production environment secrets | superseded 2026-10-27: MochaHost deploy is opt-in (`REVERS_MOCHAHOST_DEPLOY`); Coolify builds main and `confirm-coolify.yml` verifies the SHA | Set `MOCHAHOST_HOST` and other names in `docs/DEPLOYMENT.md` via GitHub UI, not git |
| P0 | Verify real database readiness health gate | code implemented; production pending | `/readyz` returns HTTP 200 only if configured and operational contacts-table query succeeds; test failure mode against correct REVERS instance |
| P0 | Verify DNS/TLS and actual MochaHost root | blocked: hosting access | Browser and curl checks show correct production health and version |
| P0 | Revoke direct anonymous Supabase table insertion grants | migration committed; applying blocked: REVERS Supabase project not connected | Donation/contact/newsletter now save server-side; REVERS-only migration 20261015133000 revokes public writes. After confirming database, verify denied anon/authenticated inserts and working server submissions |
| P0 | Apply/verify Supabase migrations | blocked: project access/credentials | Migration history and service-role-only policies reviewed, no public cross-tenant data |
| P0 | Schedule durable TAKATAK outbox delivery | workflow added; live blocked | New GitHub scheduled outbox job every 30 minutes; requires verified production worker token in GitHub environment and successful live HMAC delivery |
| P0 | Prove TAKATAK launch/exchange & entitlement | blocked: live integration secrets | Full real server exchange and a denied unauthorized user |
| P0 | Test Stripe webhook and recurring billing end to end | blocked: Stripe credentials | Signed event replay + renewal/cancel/failed payment; no official tax receipt unless entitled |
| P1 | Implement monthly recurring-payment reconciliation ledger | CI validated on 0be884a; live migration/Stripe tests blocked | Idempotent monthly invoice record, retries and status sync tested |
| P1 | Newsletter provider opt-in/opt-out lifecycle | signed opt-out code/test CI green (46099291); sender blocked | HMAC-confirmed unsubscribe changes consent/status in REVERS; link must be included in real verified email provider delivery; sender and reactivation-confirmation remain pending |
| P1 | Private support-request admin operations | CI green (9a75362e); deployment/live authorization blocked | Signed TAKATAK session + server-only REVERS operator UUID delegation, private /admin/support and GET/PATCH API with optimistic updates; live operator and RLS tests still required |
| P1 | Verified father/family partner-resource directory | partial | Vet real partner names, locations and services, add links without fabricated availability |
| P2 | Unit tests for money and input validation | complete in CI 38617278856 | Node 22 `node:test` added, test step in CI/deploy; inspect latest CI outcome |
| P2 | Mobile/accessibility/performance/security checks | partial: bounded public requests and Node tests implemented; live validation pending | Automated and real-device evidence, no dead controls |
| P2 | Post-release operations and rollback drill | pending | Healthy exact SHA, rollback to known-good release, incident playbook |

Do not reorder around secrets by inventing values. Independently executable source tasks can advance while deployment awaits credentials.

Security follow-up: test invalid/expired TAKATAK sessions, replay after ten minutes, and internal worker authorization with a live authorized environment. The current code and CI cannot substitute for real integration tests.

Stripe initial Checkout webhook now validates the signed event's project, intent linkage, amount, currency, payment mode and session association before marking a donation paid. A separate recurring-invoice ledger remains a pending P1 requirement; do not claim successful renewal reconciliation yet.

MochaHost deployment safety: live `CURRENT` activation is atomic, and cleanup preserves both `CURRENT` and `PREVIOUS` release directories. Exercise rollback on an authorized staging/production instance before marking release handling fully verified.

Public-interface honesty: replaced the fake mobile download button with a real browser install prompt or device instructions, removed unverified workshop announcements and ad-slot placeholders, and removed the blocking welcome popup. Verify accessibility on actual browsers before calling the PWA fully supported.

Deployment safety added: **reject stale CI builds** whose SHA does not equal current `main` before touching SSH; require app root subdirectory. Verify CI and production after secrets are configured. Known DNS probe from this runner did not resolve `reverscanada.ca`.


## Additional independently completed work — 2026-10-15
- **Source complete / CI green:** status-change audit migration `20261015235500_support_status_audit.sql`, private RPC with atomic case transition and audit insertion, typed client, protected audit GET API, operator history interface. Verified [CI 38848287271](https://github.com/takatakca/revers-canada-hope/actions/runs/38848287271) for `98295aa1`.
- **P0 database dependency:** apply the audit migration *after* baseline REVERS schema and prior `20261015131500` and `20261015133000` migrations; confirm `anon` and `authenticated` have no table access or function EXECUTE privilege, `service_role` can transition and log once, and stale transitions return a conflict without history entry.
- **P1 pending:** operational cross-browser testing, audit retention policy, and authenticated role/entitlement improvements when TAKATAK supplies dedicated REVERS admin entitlement.
- **P0 hosting dependency:** [deployment 38848381314](https://github.com/takatakca/revers-canada-hope/actions/runs/38848381314) failed before upload with missing `MOCHAHOST_HOST`. Keep [issue #2](https://github.com/takatakca/revers-canada-hope/issues/2) open until real production health.


## TAKATAK delivery follow-up (2026-10-16)
- **Done (code + CI):** fail-closed persistence of `takatak_outbox` worker transitions, verified [CI 38942916738](https://github.com/takatakca/revers-canada-hope/actions/runs/38942916738) for `5fff67c33bcbe067149450409d7ecc76e8f67ccc`. No false `delivered` count on an unpersisted acknowledgement. Tests verify errors/null row and bounded retry delays.
- **P0 live verification still pending:** after REVERS Supabase and hosting access, enqueue a privacy-minimized test lead, trigger the signed worker, verify a single canonical `event_id` and exactly-once effect at TAKATAK under deliberate repeated delivery, then inspect REVERS `delivered` status and the failed-ack retry path.
- **P0 hosting:** [MochaHost 38943041446](https://github.com/takatakca/revers-canada-hope/actions/runs/38943041446) failed before transfer because GitHub `production` lacks `MOCHAHOST_HOST`. DNS for `reverscanada.ca` also failed from this run environment. Avoid repeated manual retries without credential/DNS changes. Maintain [issue #2](https://github.com/takatakca/revers-canada-hope/issues/2).


## Family resource-directory source — 2026-10-16
- **P1 partially completed:** official family mediation and shared-custody/Allocation famille information linked with bilingual text and no false partner claims. [CI 38943633417](https://github.com/takatakca/revers-canada-hope/actions/runs/38943633417) green on `48bf4f4534c8bd9b16faf22fe16419f02eda74d9`.
- **Next P1:** audit remaining claims, check external-link accessibility and accessibility UX on real mobile browsers; maintain stable sources and avoid implying REVERS partnerships. Continue vetting additional real support organizations before listing them.
- **P0 deployment:** [Deploy 38943739162](https://github.com/takatakca/revers-canada-hope/actions/runs/38943739162) triggered by CI; still requires terminal result and then release health SHA. GitHub `production` `MOCHAHOST_HOST`, operational REVERS Supabase and DNS remain unverified/blocking until proven otherwise.

**2026-10-29:** the owner's manual steps (keys, Stripe webhook, migrations, GitHub secrets, reseller account) are numbered in `docs/OWNER_ACTIONS.md` (O-09 → O-13); the agent's steps are C-08 → C-10.

## Current blocking sequence — 2026-12-05

| Priority | Task | State | Acceptance |
| --- | --- | --- | --- |
| P0 | Owner completes Coolify runtime configuration (O-09) | owner action required; no credentials available to agent | Correct REVERS Supabase, TAKATAK integration, support delegation, worker and Stripe runtime settings saved in Coolify; restart app |
| P0 | Owner verifies and applies only missing REVERS migrations (O-11) | owner action required; operational database access not connected | Confirm migration history, apply only missing four REVERS migrations in listed order, verify RLS and service-role paths |
| P0 | Re-certify production health (C-09) | waiting on O-09/O-11; fresh probe unavailable in this session | Public `/healthz.release` equals current validated `main` SHA and `/readyz` is HTTP 200 |
| P0 | Configure worker/production GitHub settings (O-12) | waiting on O-09 and C-09 | Match worker token between Coolify and GitHub; set production URL; set Coolify origin only after readiness proof |
| P0 | Full production integration smoke (C-08) | waiting on O-09…O-11 | Verify SMTP-only delivery, forms, signed Stripe webhook events, TAKATAK exchange/outbox, support authorization, and database readiness with evidence |

Do not treat a successful CI run or a healthy `/healthz` alone as proof that database readiness, payments, email or TAKATAK integrations work. The 2026-11-04 Drive record reports `/readyz` 503. Current live status remains unverified until a fresh check passes.

Signed: Taktak.

## Current work batch — 2026-12-08 (feature branch only)

| Priority | Task | State | Evidence / acceptance |
| --- | --- | --- | --- |
| P0 | Contact submission idempotency | Implemented on feat/smtp-server-only; operational migration pending | UI stores UUID + SHA-256 fingerprint only; API stores key and returns existing row on retry; migration tested in isolated PostgreSQL 17 |
| P0 | PostgreSQL SMTP-failure retention and HMAC unsubscribe | Initial isolated run 48008783282 passed 4/4; strengthened SMTP-module test rerun pending | Latest current-head workflow 48011233333 must finish; verify exact 4 tests, 0 skipped |
| P0 | Production Supabase migration | Blocked: correct project ref absent from connected Supabase list; owner access required | Apply only missing REVERS migration after migration-history inspection; do not target other project |
| P0 | Production health/readiness and Coolify | Blocked by O-09/O-11; /healthz and /readyz not reachable via current web probe | Exact /healthz.release equals validated main SHA and /readyz HTTP 200 after owner actions |
| P1 | FR/EN/ES essentials, cookie consent and privacy officer | Source changes committed; legal and browser QA pending | Verify language selection, persisted preference, no optional tracking before consent, rights requests and retention schedule |
| P1 | Welcome popup | Source added; discount amount absent from project notes | Owner must provide amount/terms; verify authoritative existing-client recognition before claiming suppression guarantee |
| P1 | Help bubble and mobile overlap | Source added; real-device QA pending | Verify bottom-right placement and automatic hiding near call/submit/primary actions on mobile |
| P2 | Direct competitor benchmark | CHIP official site reviewed; not a direct competitor to community family support | Confirm actual REVERS business model before product comparison or adopting lending features |


2026-12-08 PR #11 opened as DRAFT (https://github.com/takatakca/revers-canada-hope/pull/11), base main 8277e529, head feat/smtp-server-only d3d37e7. Not merged. REVERS CI 48011892138 queued; PostgreSQL integration 48011892150 pending. Tests strengthened to mock the actual Nodemailer transport in both contact and newsletter paths; do not reuse the earlier 4/4 result as certification of this newer test revision.


## Current work batch — 2026-12-11

| Priority | Task | State | Evidence / acceptance |
| --- | --- | --- | --- |
| P0 | Production DNS and release/readiness certification | blocked: public domain did not resolve in this session | Resolve reverscanada.ca; obtain valid TLS and prove /healthz.release equals the approved production SHA and /readyz returns HTTP 200 |
| P0 | Coolify runtime configuration (O-09) | owner action required | Confirm correct REVERS Supabase URL/service credentials, TAKATAK service/HMAC/outbox settings, support delegation and Stripe runtime values in Coolify; never commit values |
| P0 | Stripe webhook (O-10) | owner action required | Configure correct REVERS signing secret and required events; verify signed events with authorized Stripe test-mode setup only |
| P0 | REVERS-only migration history and database (O-11) | blocked: operational project not connected | Inspect migration history in project cmcbsbjxrrwtmxvcsbsg; apply only missing bridge, recurring-invoice, form-lockdown, support-audit and contact-idempotency migrations; verify RLS and service-role paths |
| P0 | Worker configuration (O-12) | waits on O-09 and C-09 | Configure matching Coolify/GitHub worker token and production URL; set origin only after production readiness is proven |
| P0 | Full authorized production smoke (C-08) | blocked on O-09…O-12 | Verify contact/newsletter form persistence, real SMTP only when authorized, Stripe test webhooks, TAKATAK exchange/outbox and private support authorization |
| P1 | Contact idempotency / SMTP / language PR #11 | source and isolated tests green; draft review pending | PR #11 head e0a8d60d7aafd9685d6e25ff239ab373fb54be9e; CI 48802830633 and PostgreSQL integration 48802830629 both SUCCESS. Remains draft pending Matt's merge/release decision |
| P1 | Montréal father-support resource directory PR #12 | source and CI green; review pending | PR #12 head 8a93eb985bb7cdef754fc4a9bb6dcd7019d9c2b4; CI 48801538896 SUCCESS; review before any merge |
| P1 | Spanish homepage editorial content | fallback implemented, full translation not complete | Home hero/editorial copy remains FR/EN; Spanish selection explicitly displays English editorial copy until a reviewed Spanish translation is supplied |
| P1 | Privacy and operational verification | partial | Owner/legal confirmation of retention schedule, rights-request handling, live mobile accessibility, real SMTP delivery and restricted support access still required |

A successful isolated PostgreSQL job or application build is not evidence of a production database migration, SMTP delivery, payment processing or live site readiness. Do not mark 100% until each corresponding live acceptance criterion has evidence.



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
