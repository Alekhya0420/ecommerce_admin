# Admin Ecommerce

Caveman communication mode is ON for this project. Keep updates concise; preserve technical clarity. Write code and documentation in normal English.

Use Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 and Yarn. Follow doc/folder-structure.md. Business API calls belong in src/api/hooks/<module>/hooks.ts. Keep interfaces in schema.ts, query keys in key.ts, and Zod validation in src/module/<module>/zod. Page routes compose module pages. Only administrators may access this panel. Never add public staff creation or editing. Enforce permissions on the backend as well as the UI.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
