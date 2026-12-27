---
id: pantra
title: "Pantra — WhatsApp Booking Agent for Dental Clinics"
summary: "WhatsApp booking agent for dental clinics. Built end to end as sole engineer on FastAPI, PostgreSQL, Redis and Celery. A Haiku classifier routes each message and a Sonnet tool-use loop, capped at 5 turns, calls 10 backend-validated tools, with human handoff. Postgres advisory locks prevent double booking; reminders are idempotent and timezone-correct."
tagline: "WhatsApp booking agent for dental clinics."
stack:
  - Python
  - FastAPI
  - PostgreSQL
  - Redis
  - Celery
  - Anthropic Claude
  - WhatsApp Cloud API
images:
  - /projects/pantra.webp
cover: /projects/pantra.webp
show: true
order: 2
date: 2025-01-01
period: "2025 — present"
client: "Pantra"
role: "Founder, sole engineer"
links: {}
---

## Pantra — WhatsApp Booking Agent for Dental Clinics

Built end to end as sole engineer: niche selection, MVP scoping (WhatsApp only, Telegram/email handoff, no admin dashboard) and the backend.

### Architecture
- **FastAPI, PostgreSQL, Redis, Celery** backend
- **Haiku classifier** routes each message; a **Sonnet tool-use loop**, capped at 5 turns, handles requests
- **10 typed tools** validated and executed by the backend, so the model never touches the database
- **Postgres advisory locks** prevent double booking
- **Idempotent, timezone-correct reminders** on Celery
- **Human handoff** for cases the agent cannot answer
