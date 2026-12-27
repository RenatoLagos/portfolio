---
id: filon
title: "Filón — Proposal Drafts for Mining Tenders"
summary: "AI agent that reads mining tender documents and drafts the proposal for an engineering firm to review. Quotes are checked against the source document and costs are computed in code. Working demo."
tagline: "AI agent that drafts proposals for mining tenders."
stack:
  - TypeScript
  - Next.js
  - React
  - Node.js
  - Claude API
images:
  - /projects/filon.webp
cover: /projects/filon.webp
show: true
order: 1
date: 2026-11-22
period: "Nov 2026 — present"
client: "Filón"
role: "Founder, sole engineer"
status: demo
links:
  website: "https://filon.cl/en"
---

## Filón — Proposal Drafts for Mining Tenders

Filón drafts proposals for mining tenders, and a person reviews and approves. It is a working demo.

### How it is built
- A five-step Claude tool-use agent in **TypeScript** and **Next.js**, with a strict schema per step
- Quotes are located in the source document and marked verified or unverified
- Progress is streamed over SSE, with reconnection, step retry and replay of recorded runs
