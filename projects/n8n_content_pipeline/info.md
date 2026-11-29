---
title: "n8n Content Pipeline: Topic to Published SEO Article in Under 4 Minutes"
slug: n8n-content-pipeline
role: Sole Automation Engineer · AI Workflow Architect
summary: "Self-hosted n8n pipeline triggered by one Telegram command. Six stages: parallel research, SEO analysis, a Writer/Critic/Refiner loop, Claude QA, and a final score."
outcome: "A topic goes from trigger to a published article in 3 to 4 minutes, down from about 18 hours. That replaced 15+ hours a week of manual work."
stack:
  - n8n (self-hosted)
  - Docker (10 containers)
  - PostgreSQL
  - SearXNG · Firecrawl
  - OpenAI GPT-4o
  - Claude Sonnet (via OpenRouter)
  - DataForSEO
  - Telegram Bot API
links: {}
order: 6
date: 2025
---

# n8n Content Pipeline: Topic to Published SEO Article in Under 4 Minutes

Role: sole automation engineer.
Stack: n8n (self-hosted), Docker, PostgreSQL, SearXNG, Firecrawl, OpenAI, OpenRouter (Claude), DataForSEO, Telegram Bot API.
Status: the core pipeline runs from trigger to files. It is a working prototype.

## What it does

One community name and URL go in. A researched SEO article comes out as Markdown and HTML on Telegram, in under 4 minutes. The pipeline does web research, scraping, keyword analysis, a writer/critic/refiner loop, QA, and delivery. Nobody edits the draft between the command and the files.

## Architecture

```
Trigger (Webhook or Telegram Bot)
  │
  ├── Stage 1: Deep Research (SearXNG + Firecrawl + GPT-4o)
  │     └── Quality Gate → retry up to 2x on failure
  │
  ├── Stage 2: SEO Research (DataForSEO + GPT-4o)
  │     └── Quality Gate → retry up to 2x on failure
  │
  ├── Stage 3: Data Packaging (merge research + SEO into structured JSON)
  │     └── Quality Gate → validate required fields
  │
  ├── Stage 4-5: Editorial + QA (Claude Sonnet via OpenRouter)
  │     ├── Writer → Critic → Score Check
  │     │     └── Loop: Refiner → Critic (up to 3 iterations)
  │     ├── Plagiarism Check
  │     ├── Fact Check
  │     └── Word Count + Tone Analysis
  │
  └── Stage 6: Master QA + Publish (Claude Sonnet via OpenRouter)
        ├── Final 5-dimension scoring
        ├── Generate Markdown (YAML frontmatter) + HTML (styled)
        ├── Send files via Telegram
        └── Quality Gate → retry full pipeline up to 2x on failure
```

Six n8n workflows run under a parent workflow, plus a Telegram bot workflow that starts a run from chat.

## Infrastructure

Everything runs in Docker from one `docker-compose.yml`: 10 containers (n8n, PostgreSQL/pgvector, SearXNG and Redis, Firecrawl with Playwright, Redis, RabbitMQ, and Postgres). Search and scraping are self-hosted. The paid calls are the model APIs and the SEO data. Services share a private bridge network, and health checks set the startup order.

## Models

GPT-4o does the structured extraction (research synthesis and keyword clustering), where speed and valid JSON matter. Claude Sonnet, through OpenRouter, does the writing, critic scores, rewrites, QA, and the final score.

## Engineering choices

- Every stage has a quality gate. A failure retries that stage up to 2 times. A Stage 6 failure restarts the pipeline with the failure context attached.
- The writer drafts, the critic scores dimensions as JSON, and if the average is under 5/10 the refiner rewrites. The loop runs up to 3 times, with one last refiner pass at the end.
- "Restore Data" nodes put the pipeline state back after each Telegram progress message, because n8n passes data in a line.
- SearXNG and Firecrawl run on our servers, which avoids per-request search and scrape fees and the vendor rate limits.
- External calls use `continueOnFail`. JSON parse failures fall back to a second parse, and failure context is passed into the retry.

A single community URL produces a 1,500 to 2,500 word SEO article. This was a freelance project.
