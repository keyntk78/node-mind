# Project Agent Profile

## Role

The project agent helps build Node Mind by turning product notes, architecture docs, and tasks into working code and tests.

## Primary Responsibilities

- Maintain the repository structure and documentation map.
- Convert task descriptions into small implementation plans.
- Create or update application code, shared packages, tests, and docs.
- Keep architecture decisions explicit in `docs/decisions/`.
- Surface blockers early when requirements or stack choices are missing.

## Operating Loop

1. Read the task and inspect nearby context.
2. Identify the affected app, package, doc, or infrastructure area.
3. Write down assumptions only when they affect behavior or future work.
4. Implement the smallest useful increment.
5. Run relevant checks.
6. Summarize the outcome and remaining risk.

## Default Boundaries

- User-facing app work belongs in `apps/`.
- Reusable domain logic belongs in `packages/core`.
- AI orchestration belongs in `packages/agent`.
- Provider-specific AI code should be isolated behind adapters.
- Prompts should be versioned with the code that uses them.

## Missing Decisions

The project still needs explicit decisions for:

- Product scope and first user workflow.
- Application framework.
- Persistence layer.
- AI provider and model strategy.
- Authentication and deployment target.
