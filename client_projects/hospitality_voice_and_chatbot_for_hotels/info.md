---
title: "AI Guest Communication for Hotels: Voice + Chat + Messenger"
slug: hospitality-voice-and-chatbot-for-hotels
role: Sole developer (architecture · implementation · deployment · ops)
summary: "AI concierge for four UK venues on web chat, Messenger, and phone. It answers guest questions, qualifies event leads, and hands the thread to staff with an audit trail."
outcome: "An eval suite scored 36/36 on the final Bellini run before go-live. The venues run it around the clock and log leads to a sheet."
stack:
  - n8n (self-hosted)
  - OpenAI GPT-4.1-mini
  - PostgreSQL + PGVector
  - Vapi + Twilio (voice)
  - Meta Graph API (Messenger)
  - Google Sheets (lead CRM)
  - DigitalOcean
links: {}
featured: true
order: 5
date: 2025
---

# AI Guest Communication for Hotels: Voice + Chat + Messenger

> I built this alone: an n8n stack for four UK hospitality venues, on an embedded web chat, Facebook Messenger, and phone (Vapi and Twilio). The same retrieval-backed answers and lead capture run on every channel. Each venue has its own knowledge and rules, so the reply uses that venue's facts.

## The problem

Guests message and call outside staff hours. An event enquiry sits next to "where do I park?" and gets lost. The venues needed coverage around the clock, answers that match the venue, and a lead with context, without hiring a second shift.

## What I shipped

- Three channels: a website widget (HTTP), Meta Messenger (signed webhooks and the send API), and voice (inbound Twilio into a Vapi conversation).
- RAG over venue data: embeddings and PostgreSQL / PGVector per venue (menus, packages, policies, FAQs), so replies stay on that site's facts.
- Lead capture for events, private hire, and groups: structured fields, an urgency hint, the source channel, and a row in Google Sheets for the sales team.
- Session memory in Postgres, so a follow-up such as "any vegetarian options?" stays in context.
- Rules: table bookings go to the venue's real booking flow, and lead capture fires on high-intent threads, not on every chat.
- Hosting: self-hosted n8n on DigitalOcean, with HTTPS for webhooks. I deployed it and kept tuning it.

## Architecture (at a glance)

```
 Web widget       Messenger          Phone (Twilio)
     | HTTP         | webhook            | SIP
     v              v                    v
              n8n workflows (orchestration)
     |               |                     |
     v               v                     v
OpenAI chat +   PGVector retrieval     Vapi voice layer
 embeddings      (per-venue KB)         + human transfer
     |
     v
Postgres session memory  ·  Google Sheets (lead CRM)
```

Web, Messenger, and Twilio traffic goes into n8n workflows that call OpenAI (chat and embeddings) and PGVector, then write a Sheets row when there is a lead. Voice adds Vapi, with a transfer to a person when needed.

## Stack

n8n (self-hosted), OpenAI GPT-4.1-mini and embeddings, PostgreSQL + PGVector, Vapi + Twilio, Meta Graph API (Messenger), Google Sheets, DigitalOcean.

## Quality and result

Before go-live I ran an eval suite: factual checks per venue, regression cases from real feedback, and multi-turn lead flows. The final Bellini run scored 36/36, with CSV exports for the audit. In production the venues handle guests around the clock and get structured leads from off-hours messages and calls.
