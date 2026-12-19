# ahntn.github.io

Personal portfolio for Anh Tuan Nguyen. Astro (static) + Tailwind CSS, deployed to GitHub Pages. See `README.md` for content workflows (posts, projects, changelog) and `DESIGN.md` / `PRODUCT.md` for design and product direction.

## Local context

If `AGENTS.local.md` exists in this folder, read it before starting work. It is a private file on the maintainer's machine and is never committed. Contributors can ignore this section.

## Repo notes
- This repo is standalone and is the source of truth for the site.
- Use pnpm, never npm. Pin exact versions (`pnpm add <pkg> --save-exact`).
- `pnpm test` runs lint, format check, type check, build and link check.
- Personal site: it keeps its own design language (`DESIGN.md`) rather than the Gambasoft brand tokens/Flowbite. Styling is still Tailwind utility classes only.
- `build` fails on purpose while any `TODO:` placeholder remains in published pages.
