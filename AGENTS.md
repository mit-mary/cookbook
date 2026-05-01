# AGENTS.md

## Cursor Cloud specific instructions

### Repository structure

This is a **cookbook / examples** repository — not a monorepo or a single application. It contains 4 independent projects under `sdk/`, each demonstrating different Cursor SDK use cases. There is **no root-level `package.json`**; each project has its own `pnpm-lock.yaml` and must be installed/built independently.

| Project | Path | Runtime | Dev command | Lint/Check |
|---|---|---|---|---|
| Quickstart | `sdk/quickstart` | Node ≥22 | `pnpm dev` | `pnpm typecheck` |
| App Builder | `sdk/app-builder` | Node ≥22 | `pnpm dev` (Next.js, port 3000) | `pnpm lint` |
| Agent Kanban | `sdk/agent-kanban` | Node ≥22 | `pnpm dev` (Next.js, port 3001) | `pnpm lint` |
| Coding Agent CLI | `sdk/coding-agent-cli` | **Bun ≥1.3** | `bun run dev` | `pnpm typecheck` |

### Key caveats

- **No databases or Docker required.** All state is stored in flat JSON files under `~/.app-builder/` and `~/.agent-kanban/`.
- **All projects require `CURSOR_API_KEY`** (prefixed `crsr_`) to function at runtime. Without it, the apps will show onboarding screens asking for the key. Build and lint work fine without the key.
- **Coding Agent CLI requires Bun ≥1.3** (not Node.js) because OpenTUI uses `bun:ffi`.
- When running both Next.js apps simultaneously, use `--port` to avoid port conflicts (e.g. `pnpm dev --port 3000` for app-builder, `pnpm dev --port 3001` for agent-kanban).
- The `agent-kanban` project has `pnpm.onlyBuiltDependencies: ["sqlite3"]` in its `package.json`. Warnings about ignored build scripts for `msw`, `sharp`, `unrs-resolver` are expected and harmless.
- **nvm** is used for Node.js version management. Source it before running commands: `. "$HOME/.nvm/nvm.sh"`.
- **Bun** is installed at `~/.bun/bin/bun`. It is added to PATH via `~/.bashrc`.
- The **quickstart** and **coding-agent-cli** are CLI tools that exit after one run; they do not have persistent dev servers. The two Next.js apps (app-builder, agent-kanban) are the primary services to run during development.
- The App Builder's `pnpm dev` spawns child Vite dev servers dynamically per session — these are managed by the app, not by the developer.
