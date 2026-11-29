---
title: "Al-Shalawi: Bilingual AI Legal Platform"
slug: bilingual-ai-legal-platform
role: Full-Stack AI Developer
summary: "Bilingual Arabic and English legal software for a Saudi firm: contract drafting with RAG, WhatsApp intake, and case and court workflows, with an RTL interface and Hijri and Gregorian dates."
outcome: "Drafts that took hours now take minutes. Cases and client messages live in one product."
stack:
  - Next.js 16
  - React 19
  - FastAPI
  - PostgreSQL + pgvector
  - OpenAI (gpt-4o)
  - WhatsApp Business Cloud API
  - Google Cloud Run
  - Sentry
links:
  live: https://cms.alshalawilaw.com
featured: true
order: 2
date: 2025
---

# Al-Shalawi: Bilingual AI Legal Platform

> A bilingual Arabic and English practice platform for Al-Shalawi Law in Saudi Arabia. The Next.js app handles RTL layout and both Hijri and Gregorian dates. The FastAPI backend and PostgreSQL with pgvector run on Google Cloud Run. It covers cases, clients, contracts, court sessions, tasks, files, and notifications, plus RAG drafting and a WhatsApp assistant.

## The problem

The firm ran on spreadsheets, WhatsApp threads, and separate tools. Contract drafting took hours, context was hard to share, and Arabic, English, and Hijri dates had to stay accurate in one place.

## What I shipped

- Practice operations: clients, cases, contracts with renewals, court sessions on both calendars, powers of attorney, tasks, attendance with geofences, files (GCS / R2), notifications, and dashboards.
- Legal Chat: a multi-turn assistant that drafts firm documents in Arabic or English. A RAG pipeline over the firm's corpus (OpenAI and pgvector) keeps a token budget on the context, returns structured outputs (Pydantic), extracts text from PDF, DOCX, and images, and exports DOCX and PDF with Arabic typography.
- WhatsApp: Meta Cloud API with signed webhooks, an allowlist of numbers, rate limits, and function-calling flows. Staff confirm a structured action before it is written.
- Alerting: reminders such as contract expiry, with schedules, deduplication, and an audit log.
- Integrations: a Google Sheets mirror for court sessions, inbound webhooks, and SMTP and SMS hooks.
- Ops: Sentry on the backend and frontend, structured logging, health and readiness checks, and separate staging and production configs.

## Architecture (at a glance)

```
Next.js app (RTL · Hijri/Greg)      WhatsApp Business Cloud API
       |  REST                             |  signed webhooks
       v                                   v
        FastAPI  (feature-sliced · async SQLAlchemy 2)
       |                  |                        |
       v                  v                        v
Legal Chat (RAG)     Practice ops           Alerting · Sheets
OpenAI + pgvector   cases · contracts       reminders · court
token-budgeted ctx   · court sessions        mirror
       v
PostgreSQL 17 + pgvector  ·  GCS / R2 files
```

- Each domain (`cases`, `contracts`, `legal_chat`, `whatsapp`) owns its models, repositories, services, and routes.
- Async SQLAlchemy 2 runs the sessions, with explicit transaction boundaries for chat and outbound sends.
- API errors use one response envelope and stable error codes the Next.js client can branch on.

## Stack

Frontend: Next.js 16 (App Router), React 19, TypeScript, Ant Design, Zustand.
Backend: Python 3.12, FastAPI, Pydantic v2, SQLAlchemy 2 async, Alembic, PostgreSQL 17 + pgvector.
AI: OpenAI (`gpt-4o` / `gpt-4o-mini`), tiktoken, function calling.
Infra: Google Cloud Run, Cloud Build, Secret Manager, Cloud Logging, Sentry, and optional OpenTelemetry.

## How I checked it

- The assistant answers from the firm's corpus. Retrieved chunks stay inside a token budget and come back as Pydantic objects, so a draft can be traced to a source.
- Arabic, English, Hijri, and Gregorian output was checked on real firm documents, including typography and RTL layout in exported DOCX and PDF.
- WhatsApp flows ask staff to confirm a structured action before anything is written. Every send is rate-limited and written to an audit log.

## Result

Drafting dropped from hours to minutes for many document types. Cases, courts, contracts, and client messages sit in one bilingual system, with RTL layout and Hijri dates built into the product.

[Live app: cms.alshalawilaw.com](https://cms.alshalawilaw.com)
