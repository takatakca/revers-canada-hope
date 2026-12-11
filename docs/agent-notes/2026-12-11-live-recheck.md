# REVERS CANADA — audit de reprise et annuaire de ressources

**Date :** 2026-12-11 (America/Toronto)  
**Repository :** `takatakca/revers-canada-hope`  
**Branche :** `agent/revers-resource-directory-20261211`  
**Base observée :** `main` à `8277e52983da022872666afa3e62d5c6d6629e1e` (commit documentaire « docs: record database and SMTP compliance gaps »).

## Résumé exécutif

Le projet ne peut pas être déclaré 100 % LIVE. Le contrôle public du domaine et des endpoints n'a pas abouti : DNS impossible à résoudre depuis cette session pour `reverscanada.ca`, `/healthz` et `/readyz`. Aucun statut HTTP, SHA de release ou état de readiness n'a donc été observé.

Le contrôle GitHub du SHA de base a retourné deux exécutions `REVERS CI` de type push : run [47796591843](https://github.com/takatakca/revers-canada-hope/actions/runs/47796591843) annulé pendant `Install dependencies`, et run [47605401413](https://github.com/takatakca/revers-canada-hope/actions/runs/47605401413) terminé avec succès sur installation, vérification des migrations, TypeScript, lint, tests Node, build et validation de sortie. Le résultat récent est donc ambigu : ne pas assimiler l'exécution annulée à un échec de test, mais ne pas masquer son annulation.

La PR brouillon [#11](https://github.com/takatakca/revers-canada-hope/pull/11) reste ouverte sur `feat/smtp-server-only` (31 fichiers). Elle modifie notamment `WORKLOG.md` et les documents canoniques de continuité. Cette intervention n'édite donc pas ces mêmes fichiers afin d'éviter une collision ou une régression lors de la fusion de la PR #11. La présente note est la trace indépendante de la session; le statut de worklog doit être consolidé après résolution de la PR #11.

## Correctif indépendant préparé dans cette branche

La page `src/routes/ressources.tsx` ajoute trois références montréalaises vérifiables, en français et en anglais, avec un avertissement existant qui rappelle que ces organismes sont indépendants de REVERS CANADA et que l'admissibilité doit être confirmée directement :

1. **Maison Oxygène Montréal** — hébergement temporaire père-enfant, accompagnement psychosocial et suivi externe. Référence : [Réseau pour la valorisation de la paternité — Maison Oxygène Montréal](https://rvpaternite.org/services-aux-peres/hebergement-pere-enfant-accueil-telephonique-et-en-personne-aux-hommes-en-difficulte/). La page de référence est datée du 23 juin 2025.
2. **Pères Séparés inc.** — soutien téléphonique ou Zoom, groupes entre pères et accompagnement individuel pour les pères en contexte de séparation. Référence : [services principaux](https://www.peres-separes.qc.ca/nos-principaux-services).
3. **CooPÈRE Rosemont** — soutien individuel gratuit, écoute et références destinées aux pères; le site précise que les questions juridiques ne relèvent pas de son service. Référence : [soutien individuel](https://www.coopere.ca/services/soutien-individuel/).

Ces organismes sont des ressources du milieu et des pairs de service, pas des partenaires de REVERS et pas nécessairement des concurrents commerciaux. Aucun prix, délai d'attente, critère d'admissibilité ou disponibilité n'est promis.

Le test `tests/resource-directory.test.mjs` vérifie la présence des trois liens officiels en plus des liens institutionnels existants.

## Constat GitHub / PR / CI

- Dernier commit documentaire consulté sur `main` : `8277e52983da022872666afa3e62d5c6d6629e1e`.
- PR #11 : toujours ouverte et en brouillon; portée SMTP, idempotence, tests PostgreSQL, langue, consentement et confidentialité. Son HEAD doit être vérifié et sa CI doit finir avant toute décision de fusion.
- Cette branche ne modifie pas le périmètre de PR #11. Aucun merge n'est fait dans cette session.
- Les changements de cette branche doivent être validés par la CI sur PR; pas de déploiement automatique demandé.

## État LIVE et dépendances restantes

1. **DNS / production :** résolution DNS de `reverscanada.ca` échoue depuis le navigateur web et le terminal de cette session. Le SHA servi, TLS, réponses HTTP, `/healthz` et `/readyz` demeurent non vérifiés.
2. **Coolify O-09 :** configuration runtime et clés secrètes doivent être confirmées par le propriétaire dans le bon projet/application; aucune valeur de secret ne doit être inscrite dans GitHub.
3. **REVERS Supabase O-11 :** projet opérationnel `cmcbsbjxrrwtmxvcsbsg` et historique des migrations ne sont pas vérifiables depuis les accès disponibles. N'appliquer que les migrations manquantes et seulement dans ce projet; ne pas utiliser une base TAKATAK, ALKAO ou FESTI ICE.
4. **Stripe O-10 :** secret de signature, liste d'événements et tests signés en mode test non vérifiés. Aucun achat, débit, remboursement ou abonnement n'a été fait.
5. **TAKATAK / worker O-12 :** token partagé, HMAC, URL de production et statut de livraison outbox doivent être vérifiés après readiness. Aucun test de lead n'a été envoyé.
6. **SMTP :** aucune adresse n'a été contactée; aucune livraison réelle n'a été déclenchée. Les tests transport simulés de PR #11 ne prouvent pas une livraison réelle.
7. **Administration / confidentialité :** délégation des opérateurs, vérification du contrôle d'accès en production, politique de conservation, revue légale et essais réels restent à prouver.
8. **Drive :** l'annuaire d'intégrations indique Google Drive `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`. Aucun connecteur Drive utilisable n'est disponible dans cette session; aucune modification Drive n'a été faite.

## Périmètre d'action

- Aucun secret consulté, créé, remplacé ou supprimé.
- Aucune migration exécutée; aucune base de données touchée.
- Aucun envoi d'email, SMS, notification ou formulaire de test.
- Aucun achat, paiement, remboursement ou abonnement.
- Aucune fusion, publication, modification DNS, reset ou force-push.
- Correctif de l'annuaire isolé dans cette branche et soumis à CI/revue avant publication.

## Synchronisation à terminer

- Après traitement de la PR #11, ajouter cette trace au `WORKLOG.md` et intégrer les faits pertinents aux cinq documents canoniques de continuité (`PROJECT_STATUS`, `TASK_QUEUE`, `AGENT_HANDOFF`, `DEPLOYMENT`, `DECISIONS`) sans écraser les changements de la PR.
- Mettre à jour le MAIN FILE Google Drive lorsque l'administrateur aura activé le connecteur Google Drive.
- Ne pas marquer le projet « TERMINÉ » avant preuve du SHA exact en production, `/readyz` HTTP 200, migrations/RLS correctes, SMTP réel autorisé, parcours TAKATAK et Stripe testés et validation d'accès/support.

