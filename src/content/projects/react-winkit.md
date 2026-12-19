---
title: 'react-winkit'
summary: 'Accessible React modal you can drag and resize by mouse or keyboard, with awaitable results.'
order: 2
featured: true
role: 'Author'
status: in-development
version: '0.2.3'
updated: 2026-12-17
npm: [react-winkit]
stack: [TypeScript, React, Radix Dialog, XState, Storybook]
demo: https://ahntn.github.io/react-winkit/
code: https://github.com/ahntn/react-winkit
---

## Overview

A React library published on npm as [react-winkit](https://www.npmjs.com/package/react-winkit): a draggable, resizable modal and a manager that opens modals from code and returns a typed result.

## Problem

A plain dialog cannot be moved or resized, and accessible floating windows are fiddly to build by hand.

## Architecture

Radix Dialog handles focus and dialog semantics. An XState machine handles drag and resize. The modal manager stacks windows and routes Escape to the top one.

## Key decisions

- Build on Radix Dialog instead of writing focus handling again.
- Keep React, Motion, XState and Radix as peer packages, so the library itself is 9.3 kB gzipped plus 1.3 kB of CSS.
- Run automated axe accessibility checks on every Storybook story in CI.

## Limits

Screen readers are not told the new position or size after a keyboard move, and touch dragging has not been tested on a physical device.
