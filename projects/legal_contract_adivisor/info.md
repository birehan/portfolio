---
title: "Legal Contract Advisor: High-Precision RAG for Legal Q&A"
slug: legal-contract-advisor
role: AI Engineer (Lizzy AI capstone)
summary: "Contract Q&A for Lizzy AI, using semantic chunking, hybrid retrieval, and an evaluation loop on the RAG pipeline."
outcome: "87% relevance on contract analysis, from the chunking and hybrid retrieval changes."
stack:
  - Python
  - LangChain
  - Weaviate
  - Hugging Face
  - FastAPI
  - React
  - Hybrid Retrieval
links:
  github: https://github.com/birehan/Optimized-Contract-QA-RAG-System-Enhancements
  medium: https://medium.com/@birehanzewdie4/contract-advisor-rag-towards-building-a-high-precision-legal-expert-llm-app-560c4776370c
order: 1
date: "Feb 2024"
---

# Legal Contract Advisor: High-Precision RAG for Legal Q&A

A RAG system for Lizzy AI that answers questions about legal contracts. Relevance on the evaluation set reached 87%.

## The problem

A generic RAG setup over contracts returns answers that sound right and are wrong. Fixed-size chunks split clauses in the middle. One retrieval method misses either the exact legal term or the paraphrase. A wrong answer on a contract is costly.

## What I built

- Semantic and structural chunking that keeps clauses intact, instead of cutting on a fixed token window.
- Hybrid retrieval (dense embeddings and keywords) in Weaviate, so both exact legal terms and paraphrased questions can match.
- A FastAPI service and a React UI for questions against an uploaded contract.
- An evaluation loop that scored retrieval and answer relevance on a labelled question set.

## How I measured quality

I built a labelled question and answer set over sample contracts and tracked answer relevance as I changed chunking and retrieval. I kept a change when the eval score moved. That is how relevance reached 87%. The Medium write-up walks through each change.

## Stack

Python, LangChain, Weaviate, Hugging Face embeddings, FastAPI, React, hybrid retrieval.
