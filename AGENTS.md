# AGENTS.md

## Repo layout

A pnpm workspace where each package has its own `package.json` and `node_modules`; the root `pnpm-lock.yaml` is committed:

- `framework/` — published as `apeframework`
- `eslint/` — published as `@apeframework/eslint`
- `dev/` — docker dev stack (`cd dev && docker compose exec -T node ...`)

## Commands

Per package:

- `pnpm install` — installs dependencies
- `pnpm compile` — tsc typecheck
- `pnpm lint` — eslint
- `pnpm build` — tsc to `build/dist`
- `pnpm package <version>` — generates publishable `build/`

Releases are tag-triggered via GitHub workflows:

- `framework@v*` publishes `apeframework`
- `eslint@v*` publishes `@apeframework/eslint`
- `v0.0.0-dev.N` tags publish under the `dev` dist-tag

## Framework

- One export per file: PascalCase for classes/types, camelCase for functions.
- Modules `adapters/` dir contains pluggable implementations.
- Modules `errors/` dir contains error classes for that module.
- Error messages are lowercase except proper nouns and initialisms, have no trailing period, and follow `invalid <thing> "<value>": <detail>` / `failed <verb>ing <thing> "<value>": <detail>`.
- Adapters never write to stdout/stderr; they expose optional hook params so the app decides how to log.

## ESLint config

- Declare every rule of every bundled plugin in `eslint/src/rules/*.ts` — explicitly `'off'` or `'error'`, never absent.
- `pnpm analyze` enumerates installed plugin rules and reports missing, extraneous and unordered entries; keep it green.
- Default new rules to `'error'`; flip to `'off'` when a concrete case proves it wrong.

## Self-linting

- Lint both packages with the local eslint source, not the published package.
- Requires `jiti` for eslint to load the TS config; plugin dependencies resolve from `eslint/node_modules`.
