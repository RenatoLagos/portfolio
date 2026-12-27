---
id: chief-of-staff
title: "chief-of-staff — Local-First AI Assistant"
summary: "Personal tool. Local-first assistant on FastAPI and PostgreSQL with pgvector semantic memory (cosine retrieval), an intent classifier and a router with four specialist agents (finance, productivity, health, strategy), a ports-and-adapters layout and an OpenAI-to-Anthropic fallback."
tagline: "Local-first assistant with pgvector semantic memory."
stack:
  - Python
  - FastAPI
  - PostgreSQL
  - pgvector
  - OpenAI
  - Anthropic
images: []
show: true
order: 6
date: 2026-06-30
client: "Personal project"
role: "Sole author"
status: active
links:
  source: "https://github.com/RenatoLagos/chief-of-staff"
---

## chief-of-staff — Local-First AI Assistant

Notes are embedded and retrieved by cosine similarity to ground responses. A classifier routes each message to store, query or chat, and queries go through a router to one of four specialist agents with handoff.
