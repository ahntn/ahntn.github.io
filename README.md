# ahntn.github.io

Personal portfolio for Anh Tuan (Nathan) Nguyen. Static [Astro](https://astro.build) site, TypeScript strict, Tailwind CSS, deployed to GitHub Pages.

## Local development

```bash
pnpm install
pnpm run dev        # http://localhost:4321 (drafts and TODO boxes are visible)
```

Restart the dev server if new Tailwind classes do not appear after adding new files.

| Command                                      | What it does                                           |
| -------------------------------------------- | ------------------------------------------------------ |
| `pnpm run build`                              | Build, index search (Pagefind), then fail if any `TODO:` is left |
| `pnpm run check:links`                        | Verifies internal links and assets in `dist/`          |
| `pnpm run lint` / `pnpm run format:check`      | ESLint / Prettier                                      |
| `pnpm run check`                              | Astro and TypeScript type check                        |
| `pnpm test`                                   | Everything above, in CI order                          |

## Configuration

`site.config.ts` holds `site`, `base`, name, positioning and links. Change values there only.

**Custom domain:** set `site` to `https://your-domain`, set `base` to `'/'`, add `public/CNAME` containing the domain, and set the domain in the repo's Pages settings.

## Adding a post

Create `src/content/writing/my-post.md`:

```md
---
title: 'Post title'
description: 'One sentence for search and social cards.'
pubDate: 2026-02-01
tags: ['react']
draft: false
---
```

The file name is the URL slug. Reading time, RSS (`/rss.xml`), the social image and code highlighting are automatic. `draft: true` hides it in production.

## Adding a project

Create `src/content/projects/my-project.md`. Frontmatter: `title`, `summary`, `stack`, `npm` (published package names), `status` (`in-production`, `in-development`, `prototype`, `retired`), `version`, `updated`, `order`, `featured`, `draft`, and optionally `role`, `demo`, `code`, `image` + `imageAlt`, `video`. Leave `code` out for private repos; the layout handles it. The body uses the sections Overview, Problem, Architecture, Stack, Key decisions, What I learned. Set `draft: false` to publish. A published project missing `status`, `version`, `updated` or `stack` shows a TODO and fails the build.

## Changelog

The changelog is generated from npm releases of the packages listed in a project's `npm` frontmatter field. There is nothing to write. The deploy workflow rebuilds daily to pick up new releases. GitHub pauses scheduled workflows in a public repo after 60 days without activity; re-enable it in the Actions tab.

## Search

Search uses Pagefind. The index is built by `pnpm run build`, so search only works against a built site (`pnpm run build && pnpm run preview`), not in `pnpm run dev`.

## TODO placeholders

Anything unknown is written as `TODO: ...`. It renders as a red dashed box in dev, and `pnpm run build` fails if one remains in published output (drafts are excluded). Find them with:

```bash
grep -rn "TODO" src public site.config.ts
```

## Resume

Replace `public/resume.pdf` with the real file. While it is the placeholder, production builds hide the download button.

## Email

No email address is published, to avoid scrapers. To add one later, prefer an obfuscated link built by a small script rather than a plain `mailto:`.

## Editing content on GitHub

Edit or upload a file on github.com and commit to `main`. The deploy workflow publishes it.

| To change | Edit |
| --- | --- |
| Work history, education, skills | `src/data/experience.ts`, `src/data/skills.ts` |
| A project or post | A file in `src/content/` |
| Headline, links | `site.config.ts` |
| Resume PDF | Upload `public/resume.pdf` |

If the build fails, the live site stays as it was; the Actions tab shows why.

## Deploy

1. Create the repo `ahntn.github.io` on GitHub and push `main`.
2. Repo Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` (type check, build, link check, deploy). `ci.yml`, which also lints and checks formatting, runs on pull requests into `main` and pushes to `release/**`.

### Branches

`main` ← `dev` ← work branches.

1. Branch from `dev` and merge back without waiting for CI. The `pre-push` hook runs `pnpm run check:fast` (lint, format, type check); `pnpm install` turns it on.
2. To release, open a pull request from `dev` to `main`. CI runs the full checks, and merging deploys.
3. After editing on `main` directly (see above), merge `main` back into `dev`.
