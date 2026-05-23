# Node Mind Agent Instructions

Use this file as the operating guide for coding agents working in this repository.

## Project Intent

Node Mind is structured as a monorepo for an AI-assisted mind/node workspace. The repo is currently a scaffold, so agents should preserve the existing top-level boundaries while adding implementation details:

- `apps/`: runnable applications.
- `packages/`: shared libraries.
- `docs/`: product, architecture, API, flow, and task documentation.
- `infra/`: deployment and infrastructure code.
- `tools/`: local automation scripts.

## Working Rules

- Read the relevant docs and nearby files before changing code.
- Keep changes scoped to the requested feature or bug.
- Prefer adding focused docs when a behavior or decision is not yet represented in code.
- Do not move top-level directories unless the user explicitly asks for a repo restructure.
- Add tests when adding behavior that can regress.
- Avoid committing generated artifacts, secrets, local environment files, and dependency folders.

## Implementation Defaults

Until the project chooses a concrete stack, use these defaults when scaffolding new code:

- TypeScript for application and package code.
- Node.js runtime.
- `apps/web` for the primary web UI.
- `packages/core` for domain logic.
- `packages/agent` for AI orchestration, tools, prompts, and provider adapters.
- `docs/decisions` for architecture decision records.

## Agent Workflow

1. Clarify the task from docs or user request.
2. Inspect affected files and current conventions.
3. Make the smallest coherent change.
4. Run the most relevant verification available.
5. Report changed files and verification results.

## Documentation Map

- Product context: `docs/ba/`
- Architecture: `docs/architecture/`
- Agent profile: `.agent/agent.md`
- API contracts: `docs/api/`
- User and system flows: `docs/flows/`
- Decisions: `docs/decisions/`
- Execution backlog: `docs/tasks/`
