---
title: "Lorenzo: AI Campaign Strategy Builder"
slug: lorenzo-campaign-agent
role: ML Engineer @ Adludio (LLM backends & Lambda APIs, campaign automation)
summary: "At Adludio: advertisers describe a campaign in chat and get a structured, pre-targeted draft on the mobile ad stack."
outcome: "Advertisers reach a usable draft in one session. Campaign managers spend less time cleaning briefs after launch."

stack:
  - LLMs
  - AWS Lambda
  - Backend Integration
  - API Deployment
links:
  demo: https://drive.google.com/file/d/1ZIvLmUBAwKuz2etdoRIEhRgkyS9SR5As/view?usp=sharing
featured: true
order: 0
date: 2024
---

# Lorenzo: AI Campaign Strategy Builder

> Built at Adludio in London while I was an ML engineer. Advertisers describe the campaign in chat. Lorenzo returns a brief, segments, and suggested targeting before anything goes live.

Scope: LLM prompts, structured outputs, AWS Lambda APIs, and the connection into the existing campaign UI.

## The problem

Campaign setup was a long static form. Advertisers often sent thin or inconsistent briefs, and the gaps showed up after the campaign was already running. Managers then went back to the client. That was slow for the client and expensive for the team.

## What I built

A chat builder for the early setup path:

1. Guided brief capture. Messages are checked as they come in. The model rejects vague or off-topic input and asks for the missing detail so the campaign definition stays usable.
2. Structured strategy. From a short description it infers industry, product context, and audience. American football in Europe is not the same request as generic "sports".
3. Targeting suggestions. Age bands, interest groups, and keyword clusters are editable defaults. When someone accepts them, they land in the platform's targeting model.

## Architecture

- LLM layer: prompt templates with strict schemas for validation, context extraction, and suggestions. If the model breaks the schema, the call retries.
- API: serverless Python on AWS Lambda for the chat flow, session state, and a stable JSON contract for the frontend.
- Integration: the chat sits in the existing management UI, so approved segments go into the live campaign configuration.

## Outcome

Advertisers got from an idea to a checked, pre-targeted draft in one session. Managers spent less time repairing briefs after launch.

[Watch the demo (Google Drive)](https://drive.google.com/file/d/1ZIvLmUBAwKuz2etdoRIEhRgkyS9SR5As/view?usp=sharing)
