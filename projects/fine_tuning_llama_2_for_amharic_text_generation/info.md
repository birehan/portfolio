---
title: "Fine-tuning Llama 2 for Amharic Text Generation"
slug: fine-tuning-llama-2-amharic
role: ML / NLP Engineer (10 Academy capstone)
summary: "Fine-tuned Llama 2 for Amharic embeddings and text generation, then used it in a RAG ad-copy builder for Ethiopia."
outcome: "The model is on Hugging Face, with a retrieval pipeline that writes Amharic ad copy."
stack:
  - Llama 2
  - Hugging Face Transformers
  - PyTorch
  - LangChain
  - RAG
links:
  github: https://github.com/Adwa-Collab/Amharic-RAG-Ad-Builder
  medium: https://medium.com/@birehanzewdie4/llm-finetuning-enabling-quality-embedding-and-text-generation-for-amharic-language-643d55c90d33
order: 4
date: 2024
---

# Fine-tuning Llama 2 for Amharic Text Generation

A Llama 2 fine-tune hosted on Hugging Face, plus a RAG pipeline that uses it to write ad copy for the Ethiopian market.

## The problem

Most open models handle Amharic poorly. Tokenization is wasteful and the generated text is weak, so an off-the-shelf model does not produce usable Amharic embeddings or copy.

## What I built

- Fine-tuned Llama 2 on Amharic data to improve embeddings and text generation for the language.
- Published the model on Hugging Face so it can be reused outside a notebook.
- A RAG ad-copy builder that retrieves context and generates Amharic ad copy for the brand.

## How I measured quality

I compared embedding and generation quality on Amharic samples before and after the fine-tune. The Medium write-up covers the data prep, the training setup, and the gains that made the RAG pipeline usable.

## Stack

Llama 2, Hugging Face Transformers, PyTorch, LangChain, RAG.
