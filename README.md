# Lozhkin portfolio site

Source code for [lozhkin.cc](https://lozhkin.cc/), Alexander Lozhkin's portfolio.

- `source/`: the editable site (React, TypeScript, CSS Modules, images). Shared colors and type are in `source/styles/tokens.css`.
- `source/app/playground/`: the local component Playground, which is never published.
- `public/`: the generated site that gets served. Don't edit it by hand.

## Run locally

Requires Node.js 22.13+ and pnpm 11.19.0.

```sh
cd source
pnpm install
pnpm run dev
```

Open `http://localhost:3000/` for the site and `http://localhost:3000/playground` for the Playground.

## Publish

Only when the owner asks. From the repository root:

```sh
./scripts/publish.sh "Describe the site change"
```

## More

- [AGENTS.md](AGENTS.md): how to work here, for people and AI agents
- [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md): components, layout rules and decisions
- [docs/PUBLISHING.md](docs/PUBLISHING.md): how publishing works
- [docs/MOTION_RULES.md](docs/MOTION_RULES.md): animation rules
