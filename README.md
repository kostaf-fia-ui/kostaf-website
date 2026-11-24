# KOSTAF FIA UI website

Static React foundation for the rebuild of the [KOSTAF FIA UI Wix website](https://www.kostaffiaui.com/). The current pages are placeholders for client-approved designs and content.

## Local development

Use Node.js 24 and npm. Run `npm ci` from this directory to install the lockfile versions.

| Command                | Purpose                                                                      |
| ---------------------- | ---------------------------------------------------------------------------- |
| `npm install`          | Install dependencies and update the lockfile when dependency versions change |
| `npm run dev`          | Start the Vite development server                                            |
| `npm run lint`         | Run ESLint                                                                   |
| `npm run typecheck`    | Check TypeScript                                                             |
| `npm run build`        | Type-check and build to `dist/`                                              |
| `npm run preview`      | Serve the built site locally                                                 |
| `npm run format`       | Format the source and documentation                                          |
| `npm run format:check` | Check formatting                                                             |

The stack is React, React Router, TypeScript, Vite, Tailwind CSS, ESLint, and Prettier. The definitive dependency versions are in `package-lock.json`.

## Project layout

- `src/app/` defines routes and `src/data/pages.ts` defines the placeholder navigation inventory.
- `src/components/` holds layout, navigation, and shared UI. `src/pages/` holds page-level views.
- `src/features/` holds articles, programs, Student Corner, and Recruitment code as it grows.
- `src/styles/` holds global CSS and the Tailwind entry point. Put approved public assets under `public/assets/`.
- `docs/` holds scope, architecture, migration, assets, and planning. `.github/workflows/ci.yml` defines validation.

See the [sitemap](docs/sitemap.md) for Wix URLs and proposed routes, including `/articles/:slug`. Replace placeholders with approved pages and enter legacy URL mappings only after content review.

## GitHub workflow

Target repository is private `kostaf-website` under the KOSTAF GitHub organization, with `main` as default. The organization URL and remote are pending administrator setup. Work on a branch, run local checks, and open a pull request to `main` once the remote is available. CI installs from the lockfile, then runs lint, type checking, and build.

## Next handover

Collect the Figma designs, approved assets, content and links listed in the [asset checklist](docs/asset-checklist.md). Review the [roadmap](docs/roadmap.md) before implementing page layouts.
