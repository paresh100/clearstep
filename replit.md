# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── clearstep/          # ClearStep mobile app (Expo + React Native)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## ClearStep — Mobile App

ClearStep is a premium mindset and action coaching app. No AI, no fluff — direct truths, reframes, and clear actions delivered daily.

### Features (MVP)
- **Onboarding**: 4-slide intro flow
- **Daily Reset** (Home): Truth, Reframe, Action, Reflect — content rotates daily
- **Mood Check-In**: 11 moods → instant direction, reframe, and next action
- **Emergency Reset**: One-tap reset with grounding + calming + action
- **Journal**: Free-text entries with 4 fields + tags
- **Progress**: 6 stats, weekly calendar, top moods
- **Library**: 10 mindset categories (confidence, discipline, focus, burnout, anxiety, starting over, hard decisions, letting go, self-respect, heartbreak)
- **Settings**: Reminder time, notifications toggle, data reset

### Architecture
- **Framework**: Expo + React Native + TypeScript
- **Persistence**: AsyncStorage (local, no backend needed)
- **State**: React Context (AppContext) + React Query (for future backend)
- **Navigation**: Expo Router with file-based routing; 5 primary tabs + modal screens
- **Theming**: Dark/light theme auto via `useColors()` hook from `constants/colors.ts`

### Key Files
- `artifacts/clearstep/context/AppContext.tsx` — global state (onboarding, resets, journal, progress)
- `artifacts/clearstep/data/content.ts` — all static content (daily resets, mood responses, library)
- `artifacts/clearstep/constants/colors.ts` — dark/light theme tokens (teal + gold + charcoal)
- `artifacts/clearstep/app/_layout.tsx` — root layout with providers + onboarding redirect
- `artifacts/clearstep/app/(tabs)/` — 5 main tabs
- `artifacts/clearstep/app/library.tsx` — library modal
- `artifacts/clearstep/app/settings.tsx` — settings modal

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
