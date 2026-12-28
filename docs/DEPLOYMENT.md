# GARY PRODUCTION — Deployment Guide

## Environment Variables
Create `.env.local` for local development or configure in Vercel Project Settings:
- `GITHUB_TOKEN` *(optional)*: Personal access token to raise GitHub REST API rate limits from 60 to 5,000 requests/hour. Never prefix with `NEXT_PUBLIC_`.
- `CONTACT_WEBHOOK_URL` *(optional)*: Server-side webhook URL to forward validated `/api/contact` submissions.

## Build & Run
```bash
npm install
npm run lint
npm run build
npm start
```

## Deploying to Vercel
1. Connect the repository to Vercel.
2. Add `GITHUB_TOKEN` (and `CONTACT_WEBHOOK_URL` if used) in Environment Variables.
3. Deploy — Next.js App Router automatically serves static, ISR (`revalidate: 3600`), and API routes.
