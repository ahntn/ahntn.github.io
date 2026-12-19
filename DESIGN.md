---
name: Anh Tuan Nguyen, Data Sheet
description: Plain white or neutral near-black, black ink, one teal, heavy section rules and striped spec tables.
colors:
  paper: "#ffffff"
  stripe: "#f2f4f5"
  ink: "#111416"
  muted: "#474e54"
  rule: "#c6cbd0"
  accent: "#00604f"
  accent-ink: "#ffffff"
  todo-line: "#d00000"
  todo-bg: "#fff3f3"
  todo-ink: "#8a0000"
  paper-night: "#111315"
  stripe-night: "#1a1d20"
  ink-night: "#eef0f2"
  muted-night: "#bac1c7"
  rule-night: "#3a4046"
  accent-night: "#5fd6bb"
  accent-ink-night: "#06231d"
typography:
  display:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  hero:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(3rem, 9vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.05
  headline:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.3
  subtitle:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.3
  small:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.3
  caption:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.3
  todo:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.3
  code:
    fontFamily: "Source Code Pro, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  none: "0px"
spacing:
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "3rem"
---

# Design System: Anh Tuan Nguyen, Data Sheet

## Overview

The site reads like a component data sheet for an engineer: who, what and availability in
ruled sections and tables. Readability leads; nothing is decorative. It replaced an earlier
green "field guide" look that was hard to read.

## Colors

White (or neutral near-black) ground, near-black (or near-white) ink, and one teal for
links, the current page, focus and the primary action. Grey stripes mark table rows.
Red is only for dashed TODO boxes, which fail the production build.
Every text pair meets WCAG AA in both themes. Never tint the ground.

## Typography

Source Sans 3 for reading and headings (400, 600, 800). Source Code Pro only for code and
TODO boxes. No uppercase tracked labels. Nothing a visitor reads is below 0.9375rem.

## Layout

A top header (brand, search, theme, LinkedIn button, then a wrapping nav with a teal
underline on the current page), 76rem max width. The Overview has a name masthead closed by
a 10px ink rule, then Summary and projects beside an "At a glance" table. Other pages use a
reading column (68ch) with a right "On this page" list. Below 62rem the columns stack, with
"At a glance" first.

## Logo

A square tile holding a lowercase "an" built from two solid curved shapes: ink tile, paper
letters, inverted in dark. It sits in the header (`src/components/Logo.astro`) and is the
favicon (`public/favicon.svg`). The curves belong to the mark only; the rest of the site stays
square.

## Elevation, shapes, components

Flat: no shadows, no radius. Section headings sit on a 3px ink rule. Buttons are solid
teal (primary) or teal outline (quiet). Project entries are ruled rows with a striped key
table. Status is always a glyph plus a word.

## Motion

Page changes use a 0.12s cross-document view transition that holds the header still, off
under reduced motion. Fonts are preloaded and the scrollbar gutter is reserved, so
navigation does not flash or shift.

## Do's and Don'ts

- Do keep one accent. Don't add gradients, shadows, rounded cards, side stripes or large color fields.
- Do show unknown facts as TODO boxes. Don't invent copy.
