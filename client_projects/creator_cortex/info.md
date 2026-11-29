---
title: "Creator Cortex: YouTube Title Analyzer & Strategy Platform"
slug: creator-cortex
role: Full-Stack Engineer (architecture, backend, frontend, infra)
summary: "YouTube title tool: score titles, generate new ones from outlier videos (RAG), mine competitors, and feed published results into the next round."
outcome: "Creators try titles with retrieval and channel analytics in the loop. FastAPI and a React studio, Postgres and pgvector on Supabase, background jobs on Render. Internal product, no public demo."
stack:
  - Python 3.12
  - FastAPI
  - PostgreSQL + pgvector
  - Supabase
  - React 19
  - Vite
  - OpenRouter (Claude / Gemini / GPT-4o-mini)
  - APScheduler
  - YouTube Data + Analytics APIs
  - Render
links: {}
featured: true
order: 4
date: 2025
---

# Creator Cortex: YouTube Title Analyzer & Strategy Platform

> An internal YouTube strategy product. The FastAPI backend and React 19 + Vite studio let creators score titles, generate alternatives with RAG over high-performing outliers, mine competitors, connect several channels with OAuth for YouTube Analytics, and use published performance on the next generation.

## The problem

Picking titles from instinct does not scale. Creators need what has worked on their channel and elsewhere, a fast way to try another title, and one place that holds scoring, generation, outliers, and the numbers after publish.

## What I shipped

- Title scoring: length, clarity, curiosity, specificity, and patterns, with batch and health endpoints.
- Title generation with RAG: an OpenRouter gateway (Claude for long generation, smaller models for classification) and pgvector search over embedded outlier titles, so the prompt is grounded in titles that already performed.
- Outlier and competitor mining: APScheduler jobs refresh channels, scan for videos that outperformed, backfill embeddings, and support pattern discovery.
- YouTube OAuth and Analytics: several channels, encrypted token storage, and CTR, impressions, and retention on the dashboards and in later prompts.
- A record of generations, picks, edits, and post-publish snapshots, so later prompts lean on what worked for this creator.
- A multi-tab studio (scorer, generator, outliers, channels, insights, thumbnails playbook) on top of the API.

## Architecture (at a glance)

- FastAPI packages split routes, services, and repositories, so scoring, RAG, OAuth, schedulers, and traces stay separate.
- Async SQLAlchemy 2 on Postgres (Supabase), with vector search next to the relational models.
- Long generations stream structured progress to the UI over SSE.

## Stack

Python 3.12, FastAPI, Pydantic, SQLAlchemy 2 async, Alembic, PostgreSQL + pgvector (Supabase), React 19, Vite, OpenRouter (Claude / Gemini / GPT-4o-mini), YouTube Data and Analytics APIs, APScheduler, Docker, Render.

## Result

Creators go from an idea or a transcript to ranked title options, with retrieval and that channel's history in the prompt, then learn from Analytics after publish. It runs for internal use. There is no public URL.
