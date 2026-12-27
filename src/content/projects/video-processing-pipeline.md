---
id: video-processing-pipeline
title: "Video Processing Pipeline"
summary: "Personal tool. Local pipeline with a web dashboard: persistent job queue, a scheduler that serializes GPU work, crash-safe restarts, FFmpeg/NVENC encoding and resumable private YouTube uploads. Covered by a large pytest suite."
tagline: "Persistent job queue, FFmpeg encoding and private YouTube uploads."
stack:
  - Python
  - aiohttp
  - SQLite
  - FFmpeg
  - YouTube Data API
images: []
show: true
order: 5
date: 2026-09-01
period: "Sep — Oct 2026"
client: "Personal project"
role: "Sole author"
status: active
links: {}
---

## Video Processing Pipeline

Queued jobs resume after a restart, interrupted encodes are never retried, and originals are only deleted by an explicit action. The dashboard binds to loopback only and is protected by a per-process token. Personal project, not public.
