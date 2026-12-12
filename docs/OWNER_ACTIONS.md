# Owner actions — reverscanada.ca
## Preuve publique — 2026-12-12 (aucun changement propriétaire exécuté)

- Read-only probe 48939113505 : DNS et TLS publics fonctionnent, et /healthz confirme SHA main 8277e52983da022872666afa3e62d5c6d6629e1e. Cependant /readyz HTTP 503 (ok=false).
- Le code readiness sur main vérifie PUBLIC_SITE_URL, REVERS_SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, puis SELECT sur contacts. Au moins une condition est en échec; l'endpoint public ne précise pas laquelle.
- O-09 : propriétaire doit vérifier les quatre variables dans l'environnement Coolify exact et redémarrer l'application après validation.
- O-11 : propriétaire doit connecter le projet REVERS cmcbsbjxrrwtmxvcsbsg, lire l'historique des migrations, appliquer seulement les manquantes et vérifier le chemin service-role/contacts. Aucune base n'a été touchée.
- O-12 : log worker 48927953341 montre URL/token vides, donc aucun POST/événement; propriétaire doit synchroniser les deux valeurs entre GitHub Production et Coolify.
- O-10 : propriétaire doit configurer le signing secret et les événements Stripe; aucun paiement ou webhook n'a été émis.
- Drive demeure DISABLED_BY_ADMIN / NOT_AVAILABLE.

Aucun changement de secret, migration, achat, email, déploiement, DNS edit, reset, disconnect ou données personnelles effectué.
## Recontrôle indépendant — 2026-12-12 (aucune action owner exécutée)

- PR #11 toujours OPEN/DRAFT, head f254c73557c7fa92c4e61ab2b6fb22bfa0d95cc1; PR #12 OPEN, head d1f3c7068b647c07819ed1336cbc1fe47164ff31; leurs CI mentionnées dans le handoff sont vertes. Aucune fusion ni revue APPROVE n'a été soumise. O-01 n'a donc pas été exécuté.
- **O-09** toujours propriétaire : runtime variables/secrets Coolify non vus ni modifiés.
- **O-10** toujours propriétaire : secret Stripe et événements webhook non vus ni modifiés; aucun paiement ou événement test.
- **O-11** toujours propriétaire : Supabase operational project `cmcbsbjxrrwtmxvcsbsg` non connecté; historique de migrations non consulté et SQL de production non exécuté.
- **O-12** toujours propriétaire : le log [worker run 48927953341](https://github.com/takatakca/revers-canada-hope/actions/runs/48927953341) montre SITE_URL et WORKER_TOKEN vides; le run a quitté avant toute requête. Aucun lead/event externe livré.
- **C-09** en attente : absence de lecture fiable du domaine public et des endpoints. Confirm Coolify 47605476765 du 6 déc. a vérifié l'ancien preview sslip.io, pas le domaine public, et a échoué après 60 tentatives.
- **Drive** : `DISABLED_BY_ADMIN / NOT_AVAILABLE`; aucune édition Drive ni alternative.

Ne pas changer O-09…O-12 pour DONE sans preuve directe dans les services exacts. Aucun merge, reset, déploiement, paiement, email, déconnexion, secret, modification DNS ou migration n'a été effectué.



Updated 2026-10-29. Hands-on checklist for the hosting move (MochaHost → Coolify). The main file for all sites is in Google Drive › 00 — Opérations TAKATAK: “2026-10-29 — TAKATAK hosting (MochaHost → Coolify) — MAIN FILE — OWNER and CLAUDE actions”. Item numbers are the same everywhere. This repository is public: no secret values and no hosting-account details are written here, only key names, settings and steps; account-level steps are in the private Drive main file.

**Labels**

- 🔧 OWNER — you do it by hand (accounts, keys, payments, approvals, merges, WHM)
- 🤖 CLAUDE — the agent does it; usually waits for an OWNER item
- ✅ DONE — finished and verified

## Where this site runs

- Website: https://reverscanada.ca (www redirects) — Coolify server vps2, project REVERS CANADA, app `reverscanada`, auto-deploys `main`; `confirm-coolify.yml` checks every commit
- Supabase project: `cmcbsbjxrrwtmxvcsbsg`. `/readyz` is 503 until O-09 and O-11 are done
- DNS zone: the old MochaHost account until O-13, then the main MochaHost account (copy prepared). Mail stays at MochaHost
- MochaHost deploy (`deploy-mochahost.yml`) is opt-in only (REVERS_MOCHAHOST_DEPLOY)

## 🔧 OWNER — manual work

### O-01 · 🔧 OWNER · ⬜ TO DO — Merge the open pull requests
- ocarinaspa #3 (removes Lovable; it also contains #2, so #2 closes by itself)
- The notes/fix PRs opened on 2026-10-29: revers-canada-hope (header fix + notes), droneair (revision + health check + notes), mimtcaapp (notes), r2neet (notes)
- mimtcaapp #77 (from another agent: removes the old FTP uploads from the Deploy workflow)

### O-09 · 🔧 OWNER · ⬜ TO DO — Add the server keys in Coolify
- Where: Coolify → Projects → REVERS CANADA → production → reverscanada → Environment Variables → + Add. Turn “Available at Buildtime” OFF except for keys starting with VITE_. Save all, then Restart (or Redeploy if a VITE_ key changed).
- SUPABASE_SERVICE_ROLE_KEY — Supabase → project cmcbsbjxrrwtmxvcsbsg → Project Settings → API Keys
- STRIPE_SECRET_KEY — the REVERS Stripe account → Developers → API keys
- TAKATAK_REVERS_SERVICE_TOKEN, TAKATAK_REVERS_HMAC_SECRET — must match the REVERS settings on takatak.ca
- REVERS_SUPPORT_ADMIN_IDENTITY_IDS — TAKATAK user IDs allowed to read support requests, comma-separated
- REVERS_OUTBOX_WORKER_TOKEN — a long random value of your choice (same value in GitHub, O-12)
- Not needed: TAKATAK_API_BASE_URL / TAKATAK_EXPERIENCE_LAUNCH_URL (default https://takatak.ca)

### O-10 · 🔧 OWNER · ⬜ TO DO — Stripe webhook
- Endpoint https://reverscanada.ca/api/public/stripe-webhook → Signing secret into STRIPE_WEBHOOK_SECRET
- Events: checkout.session.completed, checkout.session.async_payment_succeeded, checkout.session.async_payment_failed, checkout.session.expired, payment_intent.payment_failed, invoice.payment_succeeded, invoice.payment_failed, customer.subscription.updated, customer.subscription.deleted

### O-11 · 🔧 OWNER · ⬜ TO DO — Run the pending database migrations
- Supabase → project cmcbsbjxrrwtmxvcsbsg → Database → Migrations: check which ones already ran
- SQL Editor, in this order, only the missing ones: 20261010060000_takatak_bridge.sql, 20261015131500_revers_recurring_invoices.sql, 20261015133000_lock_down_public_form_writes.sql, 20261015235500_support_status_audit.sql
- Then Restart the reverscanada app in Coolify
- *Waits on:* O-09

### O-12 · 🔧 OWNER · ⬜ TO DO — GitHub secrets and variable
- GitHub → takatakca/revers-canada-hope → Settings → Secrets and variables → Actions
- Secrets: REVERS_OUTBOX_WORKER_TOKEN (same value as Coolify), REVERS_PRODUCTION_URL = https://reverscanada.ca
- Variable REVERS_COOLIFY_ORIGIN = https://reverscanada.ca — only after Claude confirms /readyz is OK (C-09)
- *Waits on:* O-09, C-09

### O-13 · 🔧 OWNER · ⬜ TO DO — Retire the old MochaHost account of this domain
- Only after this site works on Coolify; first download that account's backup
- The exact account, backup file and WHM steps are in the private Drive main file (item O-13)
- *Waits on:* each site working (O-02…O-11)

## 🤖 CLAUDE — agent work

### C-02 · 🤖 CLAUDE · ✅ DONE — Header no longer wraps over the photo on laptops (PR opened 2026-10-29)
- Full menu from 1280 px, one line per item, soft dark fade behind the transparent header; measured at 1024–1920 px
- *Waits on:* O-01 (merge)

### C-08 · 🤖 CLAUDE · ⏳ WAITING — Test each site end to end after its keys are in
- Restart/redeploy, then forms, emails, Stripe test payment, /readyz; update the GitHub notes and this main file
- *Waits on:* O-02…O-11

### C-09 · 🤖 CLAUDE · ⏳ WAITING — Confirm https://reverscanada.ca/readyz returns 200
- Then you set REVERS_COOLIFY_ORIGIN (O-12)
- *Waits on:* O-09, O-11

### C-10 · 🤖 CLAUDE · ⏳ WAITING — After the old account is retired, check that DNS and mail are served by the main MochaHost account
- Compare the served zone with the prepared copy, re-save it if needed, then check the website and mail
- *Waits on:* O-13

### C-12 · 🤖 CLAUDE · 🔁 ONGOING — Keep the notes current
- docs/OWNER_ACTIONS.md in each repo and this main file

When you finish an OWNER item, tell the agent its number (for example “O-02 done”); the agent then does the CLAUDE items waiting on it and updates this file.

### O-11 addendum — 2026-12-08
- New REVERS-only migration prepared on feat/smtp-server-only: 20261208010000_contact_submission_key.sql (adds nullable UUID contacts.submission_key and unique constraint on (source, submission_key)). It passed against isolated PostgreSQL 17 in GitHub Actions, but has NOT been applied to the operational database.
- Before applying: restore access to the exact REVERS Supabase project cmcbsbjxrrwtmxvcsbsg, inspect migration history, confirm no equivalent constraint exists, and apply only if missing. Never use a different TAKATAK Supabase project.
