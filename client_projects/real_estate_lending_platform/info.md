---
title: "AI Underwriter: Real Estate Lending Platform"
slug: real-estate-lending-platform
role: Backend AI Engineer
summary: "Lending product for Malama Funding: AI document checks, an internal review pipeline, and a borrower app, replacing spreadsheets and loose files."
outcome: "Reviewers spend time on exceptions. Borrowers apply, upload, and track status in one place."
stack:
  - FastAPI
  - Python 3.12
  - SQLAlchemy 2 (async)
  - PostgreSQL + pgvector
  - Google Cloud Pub/Sub
  - Cloud Run
  - OpenAI / Claude / Gemini
  - LLMWhisperer
links:
  live: https://malamafunding.com
featured: true
order: 1
date: 2025
---

# AI Underwriter: Real Estate Lending Platform

> Underwriting help for private real-estate loans (DSCR, fix-and-flip, bridge, new construction) at Malama Funding. I owned the Python and FastAPI backend: document intake, event-driven checks, property data, quotes, and the APIs behind the internal team portal and the borrower app.

## The problem

The pipeline lived in spreadsheets and manual review. Underwriters opened every PDF by hand. Borrowers had no single place to apply or see status. The process did not hold up as volume grew.

## What I shipped

- Borrower side: applications, uploads, and loan tracking through APIs the web app calls.
- Team portal: pipeline, documents, stages, and checklists, so ops can move a loan without losing the context.
- Review: documents are indexed and checked in an event-driven flow (Pub/Sub). Workers run OCR, LLMs, and retrieval, then return a structured result. A reviewer signs off on the suggestion.
- Property data: listing and analytics sources merged into one model for sizing and underwriting checks.
- Quotes and term sheets: assumptions, options, and dynamic fields combined into a structure the team can approve and send on.
- Production setup: async SQLAlchemy 2, Alembic, encrypted sensitive fields, OpenTelemetry to Logfire, config per environment, and a Cloud Run deploy.

## Architecture (at a glance)

```
Borrower app  ·  Team portal
       |  REST (async FastAPI)
       v
   Core API ---publish--->  Pub/Sub  --->  Worker pool
       ^                              (OCR · LLM · retrieval)
       |                                     |
       +-------- structured results <--------+
       v
PostgreSQL + pgvector  ·  materialized views  ·  GCS / Drive
```

- Domain and application services stay independent of FastAPI and the database. Repositories hide storage (GCS or Google Drive) and messaging, so tests can fake them.
- FastAPI, async SQLAlchemy, and async HTTP to third parties, with retries and rate-limit handling.
- Heavy loan summaries read from a materialized view, so the tables stay fast as checklists and stages grow.

## Stack

Python 3.12, FastAPI, Pydantic v2, SQLAlchemy 2 (async), PostgreSQL 17 + pgvector, Alembic, Google Cloud Run, Pub/Sub, Cloud Storage / Drive, OpenAI / Gemini / Claude (via the worker pipeline), LLMWhisperer for document extraction, Docker, OpenTelemetry.

## How I checked it

- OCR and LLM fields were checked against known loan files. Low-confidence extractions are flagged for a reviewer instead of accepted automatically.
- Every AI check emits a suggestion and a confidence signal. A reviewer approves or overrides it. The model does not write the decision on its own.
- Validation runs on Pub/Sub, so a failed or updated document can be published again and re-scored without corrupting the earlier state. That made it safe to change prompts and rules in production.

## Result

Core loan ops no longer run on spreadsheets. Reviewers work the exceptions. Borrowers have one path from application through underwriting, with an audit trail.

[Live product: malamafunding.com](https://malamafunding.com)
