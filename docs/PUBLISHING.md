# Publishing lozhkin.cc

**Publish only when the owner explicitly asks.** The rest of the time, work locally.

## How the site is hosted

- One repository: GitHub `aslozhkin-86/lozhkin.cc`, branch `main`.
- The site is static: no database, no password, no staging domain. Pushing `main` updates [lozhkin.cc](https://lozhkin.cc/).
- `public/` is generated from `source/` by `scripts/sync-static.mjs`. Never edit it by hand. The script writes every page both as `route.html` and as `route/index.html`, so direct project URLs work on the static host.
- The old `card-portfolio` and `portfolio-site` folders are not part of this workflow.

## Steps

1. Finish and check the change locally (see [AGENTS.md](../AGENTS.md)).
2. From the repository root, run:
   ```sh
   ./scripts/publish.sh "Describe the site change"
   ```
   It must run on `main`. It builds `source/`, regenerates `public/`, commits the source, `public/` and the docs together, and pushes `main`. If nothing in `source/` changed (docs only), it skips the build. To rebuild `public/` anyway, add `--force`.
3. When hosting has updated, open https://lozhkin.cc/ and check the changed pages. If you changed `robots.txt` or `sitemap.xml`, check the served versions too, because the host can add its own robots content.

Run `cd source && pnpm test` first when a change affects rendering or routes. For small copy and spacing edits, the build checks inside `publish.sh` are enough.

## Guards: publishing stops when…

- the branch is not `main`;
- a Playground route is named `page.tsx` instead of `page.dev.tsx` (`publish.sh`);
- any Playground file reaches the build (`sync-static.mjs`), or a Playground URL answers in production (`pnpm test`);
- the unpublished Marketplace Vision 2027 route is back in `source/app/projects/birmarket/vision-2027/`;
- an expected page is missing from the build, or the HTML contains a local file path (`sync-static.mjs`).

Publishing the Playground would need the owner's explicit approval and changes to these guards.

## Keep in sync

- `sync-static.mjs` and `source/tests/` list the expected public routes. When you add or remove a public route, update them and `source/public/sitemap.xml`.
- Unpublished drafts stay outside this repository, in `../site-unpublished/`.
- Keep only active artwork in `source/public/`, and remove unused variants before publishing.
- If the publishing workflow or hosting changes, update this guide in the same task.
