# Lozhkin portfolio site: how to work here

These rules are for anyone working on the site: a person, Codex, Claude Code or any other agent.

## Golden rules

1. **Work locally.** Never push, publish or deploy unless the owner asks for it in so many words.
2. **Edit only `source/`.** The root `public/` folder is generated. Never edit it by hand.
3. **Stay in scope.** Change only what was asked. Keep unrelated layout, motion and breakpoints as they are.
4. **Reuse first.** Before adding markup, styles or a component, look for an existing one. Check `source/styles/tokens.css` and the Playground.
5. **Keep the docs true.** If you change the architecture, folders, dependencies, commands, build or publishing, update the docs in the same task. Delete instructions that no longer apply.

## What to read

| Before you… | Read |
|---|---|
| change anything on the site | [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md): components, layout rules and past decisions |
| change motion | [docs/MOTION_RULES.md](docs/MOTION_RULES.md) |
| publish | [docs/PUBLISHING.md](docs/PUBLISHING.md) |

## Two places: the Playground and the public site

| | Playground | Public site |
|---|---|---|
| What it is | Local catalog of tokens and components | The live portfolio at [lozhkin.cc](https://lozhkin.cc) |
| Code | `source/app/playground/` | Everything else in `source/` |
| Where to see it | `http://localhost:3000/playground` while `pnpm run dev` runs | Locally at `http://localhost:3000/`; online after publishing |
| Who sees it | Only you, on your machine | Everyone |
| Gets published? | **Never.** Build guards block it | Only when the owner asks |

### Working on the Playground

- Pages: `/playground` (Foundations: colors and type), `/playground/components` (component catalog) and `/playground/preview` (real components at Desktop 1120 px, Tablet 800 px and Mobile 390 px).
- Every route file must be named `page.dev.tsx`. The dev server serves it; production builds skip it. A route named `page.tsx` makes publishing fail.
- To add a specimen, register it in `source/app/playground/specimens.ts`, then render it in `preview/PreviewCanvas.tsx` or `preview/ElementSpecimens.tsx`.
- Specimens must render the real production components and tokens, not copies of them.
- Use only assets that are already published. Unpublished material stays outside the repo, in `../site-unpublished/`.
- Commit Playground changes with the rest of `source/`. Never link to the Playground from the public site.
- After a Playground edit, also check the matching real page. A specimen that renders does not prove the site works.

### Working on the public site

1. `cd source && pnpm run dev`, then open the page you are changing.
2. Make the change in `source/`.
3. Check it at desktop and mobile widths. The layout switches at **1080 px**. When it applies, also check hover, touch, keyboard focus and reduced motion.
4. Run the checks below.
5. Stop. Report what changed. Publish only if the owner asks (see [docs/PUBLISHING.md](docs/PUBLISHING.md)).

## Checks

Requires Node.js 22.13+ and pnpm 11.19.0. Run inside `source/`:

- `pnpm run lint`
- `pnpm test`: builds the site and checks the rendered pages, including that the Playground is absent
- `git diff --check` after edits

If hot reload is working, don't restart the dev server.

## Roles: Dev and Tim

The work has two roles. With sub-agents, use the Codex agents in `.codex/agents/` (`dev`, `tim`). Without them, one person or agent does Dev's steps, then Tim's.

**Dev builds.**
- Map colors and type to the existing tokens. Page layout and breakpoints live in the component's CSS Module.
- Add a new token or shared component only for a real, repeated need. Say why, and have Tim review it.
- Figma links: take the design from the node, then build it with this site's components, tokens and local assets in `source/public/`. Never ship temporary Figma asset URLs. If Figma conflicts with a documented decision, keep the decision and raise the conflict.
- Motion changes: follow `docs/MOTION_RULES.md` and check reduced motion.
- Public facts (copy, numbers, links, project data): check them against the owner's PDP sources in Notion. If you can't reach them, don't change the facts; ask.
- Report the changed files, the checks you ran and any remaining risks.

**Tim reviews and owns the Playground.**
- Look for reused tokens and components. Flag duplicate tokens, near-duplicate components and hard-coded values that should be tokens.
- Keep the Playground in line with production. When a shared token or component changes, update it in the same task. Playground-only requests are Tim's to do.
- Leave production code alone during a review. Send findings to Dev with severity, file and line, evidence and steps to reproduce. Keep existing problems apart from new regressions.

**Order:** Dev builds → Tim reviews and updates the Playground → Dev fixes the findings → Tim re-checks. Work isn't done while a serious finding is still open.

## Project skills (`.agents/skills/`)

- `figma-create-design-system-rules`: only for writing Figma-to-code rules, not for everyday edits. It needs the Figma MCP tool `create_design_system_rules`. Don't claim it ran if that tool is unavailable. Its generic examples (Tailwind, spacing scales) are not this project's rules.
- `review-animations`, `animation-performance`: extra motion review tips. Documented site behavior in `docs/MOTION_RULES.md` takes priority over them.
