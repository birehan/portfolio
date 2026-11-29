---
title: "Redash Chatbot Add-on: Agentic RAG for Data Analysis"
slug: redash-chatbot-agentic-rag
role: AI Engineer (personal project)
summary: "Chat add-on for Redash that turns a plain-language question into SQL against existing dashboards, using agentic RAG."
outcome: "Someone asks in chat and gets a result, without writing the SQL."
stack:
  - LangChain
  - Agentic RAG
  - Python
  - Redash
  - LLMs
links:
  github: https://github.com/birehan/Redash-NLP-Chatbot-Analytics
  medium: https://medium.com/@birehanzewdie4/revolutionizing-data-analysis-with-redash-chatbot-add-on-5f0e63187343
order: 2
date: 2024
---

# Redash Chatbot Add-on: Agentic RAG for Data Analysis

An add-on for Redash that turns a question in plain language into SQL against the connected data sources. People who do not write SQL can still get an answer.

## The problem

Redash assumes you can write SQL. Business users wait on an analyst for simple questions, and analysts spend that time on queries that repeat.

## What I built

- An agentic RAG pipeline that grounds the model in the connected schema and existing queries before it writes SQL, which cuts invented table and column names.
- The generated query runs against the user's data source, and the result comes back in the chat.
- Retrieval over the schema, so the agent picks tables and fields from the catalog rather than from the question text alone.
- A follow-up loop, so "only last quarter" or "group by region" continues the same thread.

## Stack

Python, LangChain, agentic RAG, Redash integration, LLMs.
