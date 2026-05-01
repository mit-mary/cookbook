---
name: cloud-agent-onboarding
description: Minimal runbook for cloud agents working in this repository. Use before changing code, running examples, or testing Cursor SDK sample apps in Cursor Cloud.
---

# Cloud Agent Onboarding

Use this skill first when you need to run or test this repository. It is intentionally short and action-oriented.

## Repo shape

- Root is documentation only; there is no root `package.json`.
- Examples live under `sdk/` and each example owns its own lockfile and scripts.
- Use Node.js 22+ for `quickstart`; use Bun 1.3+ for `coding-agent-cli`.
- Use `pnpm` in each example directory. Do not install dependencies at the repo root.

## Shared setup

1. Work from a feature branch.
2. Set auth only when executing real Cursor SDK calls:
   - `export CURSOR_API_KEY="crsr_..."`
   - Optional model override: `export CURSOR_MODEL="composer-2"` or `export CURSOR_MODEL="auto"` where supported.
3. No documented feature flags or mock mode exist in this repo. If you need to avoid creating real agents, run static checks (`typecheck`, `lint`, `build`) and stop before UI flows that call the SDK.
4. Persistent local app state is stored under the cloud agent user's home directory:
   - App Builder: `~/.app-builder/settings.json`
   - Agent Kanban: `~/.agent-kanban/settings.json`
   Remove those files only when you need a clean onboarding flow.

## `sdk/quickstart`

Purpose: smallest local Cursor SDK example.

Run:

- `cd sdk/quickstart`
- `pnpm install`
- `export CURSOR_API_KEY="crsr_..."`
- `pnpm dev`

Test workflow:

- `pnpm typecheck`
- `pnpm build`
- `pnpm start` after `pnpm build`
- For end-to-end validation, run `pnpm dev` with a real API key and confirm assistant text streams to stdout and the process exits cleanly.

## `sdk/app-builder`

Purpose: Next.js host app that creates a local Cursor agent session and a hot-reloading generated React preview.

Run:

- `cd sdk/app-builder`
- `pnpm install`
- `pnpm dev`
- Open `http://localhost:3000`.
- On first launch, paste a Cursor API key. With "remember" enabled, it is written to `~/.app-builder/settings.json`.

Useful port override when another Next app is already running:

- `pnpm dev -- -p 3001`

Test workflow:

- `pnpm lint`
- `pnpm build`
- Manual UI test: start the app, enter an API key, create or open a session, send a small prompt, confirm streamed assistant output appears, and confirm the iframe preview loads.
- The generated preview runs its own `pnpm install` and Vite server inside the session workspace; inspect in-app logs if preview setup fails.

## `sdk/agent-kanban`

Purpose: Next.js board for listing, grouping, inspecting, and creating Cursor Cloud Agents.

Run:

- `cd sdk/agent-kanban`
- `pnpm install`
- `pnpm dev`
- Open `http://localhost:3000`.
- Enter a Cursor API key from the integrations dashboard. If "Remember this key" is checked, it is written to `~/.agent-kanban/settings.json`; otherwise it is kept in memory.

Useful port override when another Next app is already running:

- `pnpm dev -- -p 3001`

Test workflow:

- `pnpm lint`
- `pnpm build`
- Manual UI test for read-only safety: enter an API key, load the board, search/filter/group existing agents, open artifact previews, and refresh.
- Manual UI test for create flow: select a repository, enter a small prompt, decide whether `autoCreatePR` should remain enabled, submit, and confirm the new card appears. This creates a real cloud agent.
- Repository listing is cached briefly in memory; refresh the board when testing changes to repository or artifact loading.

## `sdk/coding-agent-cli`

Purpose: Bun-based terminal app for one-shot prompts and an interactive OpenTUI UI.

Run:

- `cd sdk/coding-agent-cli`
- `pnpm install`
- `export CURSOR_API_KEY="crsr_..."`
- One-shot local prompt: `bun run dev -- "Explain how this project is structured"`
- Interactive TUI: `bun run dev`

Test workflow:

- `pnpm typecheck`
- `pnpm build`
- One-shot E2E: run a harmless prompt against the current checkout and confirm output completes.
- TUI E2E: run `bun run dev`, type `/` to open the command menu, switch local/cloud mode if needed, choose a model, send a prompt, then exit.
- Cloud mode creates real cloud agents and requires repository access for the selected repo.

## Updating this skill

When you discover new runbook knowledge, update this file in the same change:

- Add the shortest reproducible command sequence, including the working directory.
- Name required environment variables and where local state is persisted.
- Distinguish static checks from real SDK calls that consume API quota or create cloud agents.
- Add manual testing steps only when they prove behavior that static checks cannot cover.
