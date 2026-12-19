---
title: 'docproc'
summary: 'Invoice extractor that runs on a local LLM and flags doubtful fields for a person to review.'
order: 3
featured: true
role: 'Author'
status: prototype
version: '0.1.0'
updated: 2026-12-16
stack: [Python, FastAPI, Ollama, LiteLLM, SQLite, React]
code: https://github.com/ahntn/docproc
---

## Overview

Upload a PDF or DOCX invoice, a local model extracts the fields, rule-based checks flag the doubtful ones and you correct them in a React UI. It is a learning project, tested on synthetic documents, and not ready for production use.

## Problem

A language model can return wrong values with no warning, so its output needs checks and a human review step.

## Architecture

A FastAPI service reads the document text and sends it to an Ollama model through LiteLLM. Checks cover required fields, date formats and line item totals. If one fails, the model is asked once more, then the field is marked for review.

## Key decisions

- Run the model locally, so invoices stay on your machine.
- Validate with plain rules and leave the final say to a person.
- Compare models with an eval harness before choosing one.

## Results

On 30 synthetic invoices of one layout, the model the app uses (qwen2.5:7b) got all six single-value fields exactly right in one run on 2026-12-16. Line items are not scored, and this is not the accuracy to expect on real invoices.
