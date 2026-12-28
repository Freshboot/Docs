# Contributing to the docs

## Run it

You need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
npm ci
npm start             # dev server on http://localhost:3000
npm run build         # production build, fails on broken links
npm run preview       # the built site through the Worker, like it is served
npm test
npm run typecheck
npm run format
npm run check-text    # no em or en dashes
```

Search only works in a built site, not in the dev server.

## Where things are

| Path                        | What it is                               |
| --------------------------- | ---------------------------------------- |
| `docs/`, `sidebars.ts`      | The pages and their order                |
| `src/pages/`                | The home page                            |
| `src/css/custom.css`        | Colors and styles, same tokens as Termix |
| `static/img/`               | Logo and pictures                        |
| `openapi/`, `api/`          | The app's OpenAPI file and the reference |
| `worker/`, `wrangler.jsonc` | Serves both names from one build         |

## The API reference

`npm run sync-api` copies `openapi.json` from the main branch of the app into `openapi/`. To use a local file or a running server, pass it:

```bash
npm run sync-api -- ../Freshboot/openapi.json
npm run sync-api -- http://localhost:8400/api/v1/openapi.json
```

Commit the file. The build makes the pages in `api/` from it, so don't edit those.

## The command line page

`docs/automate/command-line.md` is made from the help of the `freshboot` tool, so don't edit it. It needs Go and a checkout of the app:

```bash
npm run gen-cli -- ../Freshboot
```

CI checks once a week that this page and the API reference still match the app.

## Links from the app

The app's help buttons point at pages here. Before you move or rename a page, run this with a checkout of the app:

```bash
node scripts/check-app-links.mjs ../Freshboot
```

CI runs it on every push, here and in the app.

## Pictures

A comment like `<!-- picture: what to show -->` marks a place that still needs a screenshot.

## Making a change

1. Fork the repo and create a branch.
2. Make your change and run `npm run build`.
3. Commit with a short message, like `docs: explain extra hosts`.
4. Open a pull request.

## Writing

Short sentences, plain words, no em dashes. Say only what the app really does.
