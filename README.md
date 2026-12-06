# REVERS CANADA — reverscanada.ca

RêvPÈRE is the Montréal community program supporting fathers and families through employment, digital independence and referrals. Other REVERS CANADA initiatives address housing, food and international in-kind support.

## Stack
React / TanStack Start / TypeScript / Tailwind / Nitro Node.js 22 / Supabase / Stripe / TAKATAK experience bridge.

## Contributing
Read [AGENTS.md](AGENTS.md), [WORKLOG.md](WORKLOG.md), [current agent handoff](docs/AGENT_HANDOFF.md), [task queue](docs/TASK_QUEUE.md), [project status](docs/PROJECT_STATUS.md), and [architectural decisions](docs/DECISIONS.md) before work. `npm install` and `npm run dev` start local development. GitHub CI performs migration verification, typecheck, lint, `npm run test` and build.

## Current deployment (2026-12-05)

The production website domain `reverscanada.ca` (and `www`) was moved to Coolify vps2, application `reverscanada`, which auto-deploys `main`. MochaHost remains the mail/cPanel and DNS-account host; the old MochaHost application deploy is opt-in only and is not the active release path. GitHub Actions checks the Coolify `/healthz` release SHA after successful CI.

Last dated production evidence in the Google Drive hosting record (2026-11-04): `/healthz` reported release `91c6618`; `/readyz` was HTTP 503 pending owner activation. Current readiness must be rechecked before claiming production is fully operational. Follow [the owner activation checklist](docs/OWNER_ACTIONS.md), [deployment runbook](docs/DEPLOYMENT.md), and [current agent handoff](docs/AGENT_HANDOFF.md). Do not apply migrations to any database other than the confirmed REVERS operational database.

## Safety
Newsletter requests require explicit opt-in and a successful backend insert. Stripe Checkout handles one-time and monthly subscription payments when configured; the signed webhook only records payment upon Stripe confirmation. A Checkout success page is not an official tax receipt.
