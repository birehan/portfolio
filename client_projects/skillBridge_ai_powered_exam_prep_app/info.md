---
title: "SkillBridge: AI-Powered Exam Prep App"
slug: skillbridge-ai-powered-exam-prep-app
role: AI Software Engineer · Backend
summary: "Mobile exam prep for high-schoolers: syllabus-aligned notes, mock tests, an AI tutor, and adaptive quizzes, on Android and iOS for learners in 20+ countries."
outcome: "1,000+ installs in the first release. Notes, mock tests, an AI tutor, and adaptive quizzes are in one app."
stack:
  - Flutter
  - OpenAI API
  - Backend (Python)
  - AI Chatbot
  - Android · iOS
links:
  live: https://skillbridge.academy/en
  playstore: https://play.google.com/store/apps/details?id=academy.skillbridge.skill_bridge_mobile
featured: true
order: 3
date: 2024
---

# SkillBridge: AI-Powered Exam Prep for African High-School Students

> A mobile app for exam prep, aligned to the curriculum. It started with students in Ethiopia preparing for national exams, then reached high-schoolers in 20+ African countries.

Role: AI software engineer on the backend. I worked on the tutor chatbot, exam-generation services, content APIs, and the backend behind the Flutter apps on Android and iOS.

## The problem

Many high-school students in Ethiopia and nearby countries prepare for national exams with old printed material and little feedback on their own answers. The stronger prep is mostly in cities, and it costs more than most families spend.

## What we built

- Notes mapped to the national syllabus, served by a content API and rendered in the app.
- Mock exams generated and scored per subject, with an explanation for every wrong answer.
- A tutor chatbot on the OpenAI API, grounded in the course material, written for a high-school reading level and the student's curriculum.
- Quizzes whose difficulty moves with the student's accuracy and weak topics.

## Architecture

- Backend in Python: content, exam, and chat services with REST endpoints for the Flutter apps.
- AI layer: OpenAI API for the tutor and exam variants, with prompt templates tied to the syllabus taxonomy.
- Mobile in Flutter: one codebase for both stores, built for low-bandwidth connections.

## Outcome

- 1,000+ downloads in the first release cycle.
- Reach across 20+ African countries in the first months.
- A content pipeline the team can extend with new subjects without an engineering change for every update.

**Links:**
[skillbridge.academy](https://skillbridge.academy/en) ·
[Google Play](https://play.google.com/store/apps/details?id=academy.skillbridge.skill_bridge_mobile)
