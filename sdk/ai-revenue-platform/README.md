# AI Revenue Platform

A legal AI SaaS revenue platform MVP for validating paid demand from small businesses.

It packages a monetizable offer around compliant lead discovery, AI-assisted outreach drafts, pricing, ROI calculation, and trial lead capture. The page is intentionally static so it can be deployed quickly as a pre-sales landing page, then connected to payments, CRM webhooks, or a form backend.

## Configuration

Copy the example environment file before local development:

```bash
cp .env.example .env.local
```

Environment variables:

- `NEXT_PUBLIC_SITE_URL` sets the canonical URL used by metadata.
- `NEXT_PUBLIC_CONTACT_EMAIL` documents the inbox that should receive trial leads once a form backend is connected.

## Getting Started

Install dependencies and start the app:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `pnpm dev` starts the local Next.js server.
- `pnpm build` creates a production build.
- `pnpm start` serves the production build.
- `pnpm lint` runs ESLint.
- `pnpm typecheck` runs TypeScript without emitting files.
- `pnpm check` runs lint, typecheck, and production build.

## Monetization Model

- Monthly subscriptions for lead and content operations.
- White-label workspaces for agencies.
- Paid onboarding for keyword setup and compliance review.

## Legal Guardrails

- Use public, customer-submitted, or authorized data only.
- Keep human review in the outreach workflow.
- Include sender identity and unsubscribe language.
- Avoid regulated advice, fake claims, impersonation, or guaranteed returns.
