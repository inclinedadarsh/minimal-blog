# Agent Instructions

## Package manager
- Always use `bun`. Never use `npm`, `yarn`, or `pnpm`.

## Linting & formatting
- Run `bun run lint` (Biome) before finalizing changes.
- Auto-fix: `bun run lint:fix`.

## shadcn/ui
- Never write shadcn components manually.
- When adding, modifying, or debugging shadcn components, load the shadcn skill first.

## Frontend design
- For visual/styling direction, load the frontend-design skill.

## TypeScript
- Strict mode enabled. Path alias: `@/` → `./src/*`.

## Code style
- Follow Biome defaults: tabs, double quotes, semicolons, as-needed arrow parens.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
