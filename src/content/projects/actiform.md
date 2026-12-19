---
title: 'actiform'
summary: 'Headless XState form engine with one actor per field, so typing re-renders only that input.'
order: 1
featured: true
role: 'Author'
status: in-development
version: '0.1.3'
updated: 2026-12-18
npm: [actiform, actiform-mcp]
stack: [TypeScript, XState, React, Zod, MCP]
demo: https://ahntn.github.io/actiform/
code: https://github.com/ahntn/actiform
---

## Overview

A form engine for large or dynamic React forms, published on npm as [actiform](https://www.npmjs.com/package/actiform). [actiform-mcp](https://www.npmjs.com/package/actiform-mcp) lets an AI agent fill in a form and read validation errors, while only a person can approve the submit. It has been tested with scripted evals, not yet with a real model.

## Problem

In a large React form, changing one field can re-render the whole form, and a field can lose its state when its component unmounts.

## Architecture

A form definition is a tree of fields, objects and arrays. Each node is its own XState actor, held outside React, so a component subscribes only to the field it shows. The same engine runs without React.

## Key decisions

- React bindings and the Zod adapter are optional, so the core depends on neither.
- Validation runs only on triggers, and the latest run wins.
- The form is locked while it validates and submits.

## Performance

Keystroke time was 0.10 ms at 1,000 and 5,000 fields, and 0.36 ms at 25,000. These are medians from the repo's benchmark (Apple M4 Pro, Node 24, React 19, jsdom), so they exclude layout and paint. The API may change while the version is 0.x.
