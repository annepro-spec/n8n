# CLAUDE.md - n8n Repository Guide

## Repository Overview

n8n is a fair-code workflow automation platform. This is a **pnpm monorepo** managed with **Turbo** containing 30+ packages.

### Key Packages

| Package | Path | Description |
|---------|------|-------------|
| `n8n` (CLI) | `packages/cli` | Main server application (Express.js backend) |
| `n8n-core` | `packages/core` | Workflow execution engine |
| `n8n-workflow` | `packages/workflow` | Shared workflow types and interfaces |
| `n8n-editor-ui` | `packages/editor-ui` | Vue 3 frontend (workflow editor) |
| `n8n-design-system` | `packages/design-system` | Shared Vue 3 component library |
| `n8n-nodes-base` | `packages/nodes-base` | 1000+ integration nodes |
| `@n8n/nodes-langchain` | `packages/@n8n/nodes-langchain` | AI/LangChain nodes |
| `@n8n/config` | `packages/@n8n/config` | Configuration management |
| `@n8n/di` | `packages/@n8n/di` | Dependency injection container |
| `@n8n/task-runner` | `packages/@n8n/task-runner` | Task execution runner |
| `@n8n/api-types` | `packages/@n8n/api-types` | Shared API type definitions |
| `@n8n/permissions` | `packages/@n8n/permissions` | Authorization/permissions system |

## Prerequisites

- **Node.js** >= 20.15
- **pnpm** >= 10.2.1 (enable via `corepack enable`)

## Common Commands

### Build & Dev

```bash
pnpm install          # Install all dependencies
pnpm build            # Build entire monorepo
pnpm build:backend    # Build backend packages only
pnpm build:frontend   # Build frontend packages only
pnpm build:nodes      # Build node packages only
pnpm dev              # Start dev mode (auto-rebuild + hot reload)
pnpm dev:be           # Backend development only
pnpm dev:fe           # Frontend development only
pnpm start            # Start n8n (production mode)
```

### Testing

```bash
pnpm test             # Run all tests
pnpm test:backend     # Backend tests only (Jest)
pnpm test:frontend    # Frontend tests only (Vitest)
pnpm test:nodes       # Node integration tests only

# Run tests in a specific package:
cd packages/cli && pnpm test
cd packages/nodes-base && pnpm test

# CLI supports multiple DB backends for testing:
cd packages/cli
pnpm test:sqlite      # Default
pnpm test:postgres
pnpm test:mysql
pnpm test:mariadb

# E2E tests (requires cypress: pnpm cypress:install)
pnpm test:e2e:ui      # Interactive with built UI
pnpm test:e2e:dev     # Interactive with dev server
pnpm test:e2e:all     # Headless
```

### Linting & Formatting

```bash
pnpm lint             # Run ESLint across all packages
pnpm lintfix          # Auto-fix lint issues
pnpm format           # Format code with Biome
pnpm format:check     # Check formatting without writing
pnpm typecheck        # TypeScript type checking
```

**Pre-commit hooks** (via lefthook):
- Biome auto-formats staged `.js`, `.ts`, `.json` files
- Prettier auto-formats staged `.vue`, `.yml`, `.md`, `.css`, `.scss` files

## Code Style & Conventions

### TypeScript

- **Strict mode** is enabled globally (`strict: true`, `noImplicitAny`, `strictNullChecks`, `noUnusedLocals`, `noUnusedParameters`)
- Target: ES2021, Module: CommonJS
- **Never use `ts-ignore`** - fix the type error properly
- Use `unknown` in catch variables (`useUnknownInCatchVariables: true`)

### Formatting Rules

- **Tabs** for indentation (2-space width)
- **Single quotes** for strings
- **Semicolons** always required
- **Trailing commas** everywhere
- **100 character** line width
- **LF** line endings
- Biome handles `.js/.ts/.json`, Prettier handles `.vue/.yml/.md/.css/.scss`

### General Rules

- Reuse existing components, parameters, and logic - avoid duplication
- All PRs must include tests (unit tests, workflow tests for nodes, UI tests if applicable)
- Typo-only changes are not accepted as standalone PRs
- New node PRs are auto-closed unless requested by the n8n team

## Architecture Patterns

### Backend (`packages/cli`)

**Dependency Injection**: Uses `@n8n/di` with `@Service()` decorator.

```typescript
@Service()
export class MyService {
  constructor(private readonly dep: SomeDependency) {}
}
```

**Controllers**: Decorator-based routing with `@RestController`, `@Get`, `@Post`, etc.

```typescript
@RestController('/my-resource')
export class MyController {
  constructor(private readonly myService: MyService) {}

  @Post('/', { rateLimit: { limit: 100 } })
  async create(req: AuthenticatedRequest, res: Response, @Body payload: MyDto) { ... }
}
```

**Database**: TypeORM entities in `packages/cli/src/databases/entities/`, repositories in `packages/cli/src/databases/repositories/`. Migrations organized by DB type under `packages/cli/src/databases/migrations/` (common/, sqlite/, postgresdb/, mysqldb/).

**Supported databases**: SQLite (default), PostgreSQL, MySQL, MariaDB.

### Frontend (`packages/editor-ui`)

- **Vue 3** with Composition API (`<script setup lang="ts">`)
- **Pinia** stores in `packages/editor-ui/src/stores/`
- **Element Plus** as base component library
- **Vue Flow** for workflow canvas visualization
- **Vite** for build tooling

### Node Creation Pattern (`packages/nodes-base`)

Nodes implement `INodeType` with a `description: INodeTypeDescription` and an `execute()` method. Nodes follow a **Resource/Operation** pattern for organizing functionality.

Key interfaces: `IExecuteFunctions`, `ITriggerFunctions`, `IWebhookFunctions`, `ISupplyDataFunctions`.

Workflow tests for nodes should follow the pattern in `packages/nodes-base/nodes/*/test/`.

### Workflow Engine (`packages/workflow`, `packages/core`)

- `packages/workflow/src/Interfaces.ts` - Core type definitions
- `packages/core/src/execution-engine/` - Execution engine implementation
- **Contact n8n before making changes to `packages/core`**

## PR Title Convention

Follows Angular Commit Message Convention:

```
<type>(<scope>): <summary>
```

**Types**: `feat`, `fix`, `perf`, `test`, `docs`, `refactor`, `build`, `ci`, `chore`

**Scopes** (optional): `API`, `benchmark`, `core`, `editor`, `* Node` (e.g. `Mattermost Node`)

**Summary rules**: Imperative present tense, capitalize first letter, no period at end, no ticket IDs.

**Examples**:
- `feat(editor): Add dark mode toggle`
- `fix(Slack Node): Handle empty message payload`
- `refactor(core): Simplify execution context creation`

Breaking changes: Add `!` before `:` (e.g. `feat(editor)!: Remove legacy API`) and include `BREAKING CHANGE:` footer. Must also update `packages/cli/BREAKING-CHANGES.md`.

## Key Configuration Files

| File | Purpose |
|------|---------|
| `turbo.json` | Build pipeline and task orchestration |
| `pnpm-workspace.yaml` | Monorepo workspace definitions |
| `tsconfig.json` | Root TypeScript config (strict mode) |
| `biome.jsonc` | Biome formatter/linter config |
| `.prettierrc.js` | Prettier config (Vue/YAML/MD files) |
| `lefthook.yml` | Pre-commit hook definitions |
| `jest.config.js` | Root Jest test config |
| `.github/docker-compose.yml` | Dev database services (Postgres, MySQL, MariaDB) |
