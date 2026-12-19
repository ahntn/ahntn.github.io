---
version: 1
slug: "src-layouts-docs-astro"
primary_target: "src/layouts/Docs.astro"
related_targets: ["src/pages/index.astro"]
---

# Surface brief: portfolio docs site

Mode: Read (Overview also persuades). Audience: recruiters scanning in seconds; engineers reading architecture and writing. Action: LinkedIn, resume, or a project page. Proof: only confirmed facts in PRODUCT.md; TODOs elsewhere. Constraints: static Astro, Pagefind, no trackers, Lighthouse 95+, light/dark, reduced motion. User asked for high readability and nothing decorative.

## Direction contract

THESIS: The site is a component data sheet for an engineer; facts come in tables and ruled sections. It refuses the themed guidebook and the default docs theme.

OWN-WORLD: Pure white or neutral near-black ground, black ink, one deep teal accent for links and the primary action, heavy section rules, striped spec tables, Source Sans 3 reading and headings, Source Code Pro for code only. Square corners, no shadows.

STORY: Who Anh is, that he is open to remote work, what he has built, and how to reach him.

FIRST VIEWPORT: Top navigation, large name with role and LinkedIn button over a 10px rule, two columns: description and highlights left, at-a-glance table right.

FORM: Data sheet, chosen by the user as Impeccable's pick over the assigned drawing sheet. seed:a1032d6da6ec3c79

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
