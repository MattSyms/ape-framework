# AGENTS.md

## Repo layout

Two packages, each has its own `package.json`, `node_modules` and `yarn.lock` (lockfiles are gitignored):

- `framework/` — published as `apeframework`
- `eslint/` — published as `@apeframework/eslint`
- `dev/` — docker dev stack (`cd dev && docker compose exec -T node ...`)

## Commands

Per package: `yarn install`, `yarn update` (ncu), `yarn compile` (tsc typecheck), `yarn lint` (eslint), `yarn build` (tsc to `build/dist`), `yarn package <version>` (generates publishable `build/`).

Releases are tag-triggered via GitHub workflows: `framework@v*` publishes `apeframework`, `eslint@v*` publishes `@apeframework/eslint`; `v0.0.0-dev.N` tags publish under the `dev` dist-tag.

## Framework

- One export per file: PascalCase for classes/types, camelCase for functions.
- Module-scoped `errors/` dirs keep error classes in their module's namespace.
- `adapters/` dirs group pluggable implementations.
- `utils/` holds pure predicates.

## ESLint config

- Declare every rule of every bundled plugin in `eslint/src/rules/*.ts` — explicitly `'off'` or `'error'`, never absent.
- `yarn analyze` enumerates installed plugin rules and reports missing, extraneous and unordered entries; keep it green.
- Default new rules to `'error'`; flip to `'off'` when a concrete case proves it wrong.
- `typescriptDisabled` lists base rules that typescript-eslint extensions replace — it is derived from `meta.docs.extendsBaseRule`.

## Self-linting

Both packages lint with the local eslint source, not the published package. Requires `jiti` for eslint to load the TS config. Plugin dependencies resolve from `eslint/node_modules`.
