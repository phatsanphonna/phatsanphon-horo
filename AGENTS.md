# Repository Guidelines

## Project Structure & Module Organization

This is a single-package TanStack Start application built with React, TypeScript,
Vite, Tailwind CSS, and Drizzle. File-based pages and API handlers live in
`src/routes/`; protected pages are under `src/routes/_protected/`. Put reusable
application components in `src/components/react/` and shadcn primitives in
`src/components/ui/`. Domain logic, authentication, server functions,
middleware, and database code belong in `src/lib/`; schemas and queries are
separated under `src/lib/db/schema/` and `src/lib/db/query/`. Follow the TanStack
Start file naming: `*.functions.ts` holds `createServerFn` wrappers (importable
anywhere), `*.middleware.ts` holds middleware, `*.server.ts` holds server-only code, and plain `*.ts` is client-safe.
Static files go in
`public/`, while global styles are in `src/styles.css`. Do not edit
`src/routeTree.gen.ts`; TanStack Router regenerates it.

## Build, Test, and Development Commands

Use pnpm and keep `pnpm-lock.yaml` current.

- `pnpm install` installs dependencies.
- `pnpm dev` starts Vite at `http://localhost:3001`.
- `pnpm build` creates a production build; `pnpm preview` serves it locally.
- `pnpm lint` runs the TanStack ESLint configuration.
- `pnpm typecheck` checks strict TypeScript without emitting files.
- `pnpm format` formats JavaScript and TypeScript sources.
- `pnpm test` runs the Vitest suite once.
- `pnpm db:generate` creates migrations after schema changes; use
  `pnpm db:migrate` to apply committed migrations.

## Coding Style & Naming Conventions

Prettier enforces two-space indentation, LF endings, double quotes, no
semicolons, ES5 trailing commas, and an 80-column target. Run formatting, lint,
and type checking before opening a pull request. Name React components and their
files in `PascalCase`, functions and variables in `camelCase`, and route files in
lowercase kebab case. Prefer the `@/` alias for imports from `src/`.

## Testing Guidelines

Vitest, jsdom, and Testing Library are installed, but the repository currently
has no tracked tests or coverage threshold. Add tests alongside the code as
`*.test.ts` or `*.test.tsx`. Cover domain calculations and server functions with
unit tests; use Testing Library for user-visible component behavior. Every bug
fix should include a regression test where practical.

## Commit & Pull Request Guidelines

Recent history favors short, imperative messages such as
`feat: add daily omen summary`. Follow `type: imperative summary`, using prefixes
like `feat`, `fix`, `docs`, `test`, or `refactor`. Pull requests should explain
the motivation and behavior change, link relevant issues, list verification
commands, and include screenshots for UI changes. Call out migrations, schema
changes, and new environment variables explicitly.

## Security & Configuration

Keep `.env` untracked and never commit credentials. Local development may need
`DATABASE_URL`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET`. Avoid logging
secrets or including real credentials in fixtures, screenshots, or pull-request
descriptions.
