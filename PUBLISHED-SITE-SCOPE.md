# Published website scope

This file is repository documentation only. It is at the repository root and is **not deployed** by the current GitHub Pages workflow.

## Single source of truth

- Repository: `nur-alam-analytics/nur-alam-analytics.github.io`
- Branch: `main`
- GitHub Pages deployment source: `./docs`
- Workflow: `.github/workflows/deploy-pages.yml`
- Deployment command uploads the entire `./docs` directory.
- Live homepage: `docs/index.html`
- Work With Me page: `docs/work-with-me/index.html`

## Scope rule for future work

Only files inside `docs/` are in the published website scope. Do not use root-level files, other repositories, old copies, or external previews as source material. Make website changes only in this repository's `docs/` tree unless a deployment configuration change is explicitly required.

## Important deployment detail

The workflow currently uploads **all of `docs/`**, not only the main pages. Therefore `docs/preview/` and `docs/index.pre-preview-backup-2026-12-09.html` are also included in the deployed artifact as public paths. They are not the canonical homepage, but they are not excluded from deployment. Do not delete or move them until a separate, deliberate cleanup is approved.

## Inventory snapshot

- Snapshot: current `main` tree at 2026-12-09.
- Entries under `docs/`: 282 (188 files, 94 directories).
- HTML files: 90.

### Top-level published directories

- `docs/about/`
- `docs/assets/`
- `docs/blog/`
- `docs/case-studies/`
- `docs/contact/`
- `docs/faq/`
- `docs/free-ecom-tools/`
- `docs/home/`
- `docs/insights/`
- `docs/preview/`
- `docs/privacy/`
- `docs/projects/`
- `docs/resources/`
- `docs/sample-analysis/`
- `docs/sample-reports/`
- `docs/services/`
- `docs/tools/`
- `docs/work-with-me/`

### Canonical page paths

- `docs/index.html` — homepage
- `docs/work-with-me/index.html` — Work With Me
- `docs/case-studies/index.html` — Case Studies
- `docs/blog/index.html` — Insights/Blog
- `docs/free-ecom-tools/index.html` — Free Tools
- `docs/contact/index.html` — Contact

## Maintenance rule

Before editing any page, inspect its file and the assets it directly references within `docs/`. Preserve existing content and working routes. Keep all commits in this repository and verify the GitHub Pages workflow after each published change.
