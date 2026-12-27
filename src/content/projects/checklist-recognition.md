---
id: checklist-recognition
title: "Checklist Recognition System"
summary: "Personal project. A habit tracker on paper: print PDF sheets with a unique QR per page, tick boxes by hand, then upload a photo. The API returns 202 and processes the scan asynchronously, and Claude Haiku vision reads the checkboxes using forced tool use. Covered by pytest, Vitest and Playwright."
tagline: "Printable habit sheets; Claude Haiku vision reads the checkboxes."
stack:
  - Next.js
  - React
  - FastAPI
  - PostgreSQL
  - Claude vision
images: []
show: true
order: 4
date: 2026-04-01
period: "Apr — May 2026"
client: "Personal project"
role: "Sole author"
status: active
links:
  source: "https://github.com/RenatoLagos/checklist-recognition"
---

## Checklist Recognition System

Monorepo with a Next.js web app and a FastAPI API. WeasyPrint-generated PDF sheets carry a unique QR per page. Photo uploads return 202 and are classified asynchronously by a vision model; upload limits (size, magic bytes) and page-ownership checks are enforced. Personal project, not public.
