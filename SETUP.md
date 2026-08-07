# TalkFriendly — Setup Guide

## Prerequisites

Install Node.js 20 LTS from: https://nodejs.org/en/download

Verify installation:
```
node --version   # should print v20.x.x or higher
npm --version    # should print 10.x.x or higher
```

---

## Installation

Open a terminal in this folder (`TalkFriendly`) and run:

```bash
npm install
```

This installs all dependencies (~2-3 minutes on first run).

---

## Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

**Demo login:** Use any email and any password (e.g. `alex@example.com` / `password123`)

---

## Build for Production

```bash
npm run build
npm start
```

---

## Project Overview

```
src/
├── app/              ← Next.js 15 App Router pages
│   ├── (app)/        ← Protected pages (require login)
│   │   ├── dashboard/
│   │   ├── ai/
│   │   ├── journal/
│   │   ├── moods/
│   │   ├── listeners/
│   │   ├── communities/
│   │   ├── circles/
│   │   ├── events/
│   │   ├── affirmations/
│   │   ├── matching/
│   │   ├── profile/
│   │   └── settings/
│   ├── auth/         ← Login, register, forgot password, OTP
│   └── page.tsx      ← Public landing page
│
├── features/         ← Feature-first components & logic
├── components/       ← Shared UI components
│   ├── ui/           ← Button, Card, Input, Badge, etc.
│   ├── layout/       ← Sidebar, TopBar, MobileNav
│   ├── charts/       ← MoodLineChart, WeeklyBarChart
│   └── common/       ← EmptyState, ConfirmDialog, etc.
│
├── services/         ← All API calls (mock mode by default)
├── mocks/            ← Mock data mirroring FastAPI responses
├── types/            ← TypeScript interfaces
├── contexts/         ← React Context (AuthContext)
├── hooks/            ← Custom hooks
├── constants/        ← ROUTES, nav items, colors
└── lib/              ← axios instance, utility functions
```

---

## Environment Variables

Create `.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_APP_NAME=TalkFriendly
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_ENABLE_MOCK_API=true
```

---

## Connecting the Real FastAPI Backend

When your FastAPI backend is ready:

1. Update `NEXT_PUBLIC_API_URL` to your real API URL
2. In each service file (`src/services/*.ts`), replace the mock `delay()` + return with real Axios calls
3. Remove mock data from `src/mocks/`
4. No component or page changes are needed — the service layer is the only connection point

---

## Key Pages

| URL | Description |
|-----|-------------|
| `/` | Landing page |
| `/auth/login` | Sign in |
| `/auth/register` | Create account |
| `/dashboard` | Main home screen |
| `/dashboard/checkin` | Daily mood check-in |
| `/ai` | AI Companion chat |
| `/journal` | Journal list |
| `/journal/new` | New journal entry |
| `/moods` | Mood analytics |
| `/listeners` | Browse listeners |
| `/listeners/:id` | Listener profile |
| `/listeners/:id/book` | Booking flow |
| `/communities` | Community list |
| `/communities/:id` | Community discussion |
| `/circles` | Listening circles |
| `/events` | Weekly events |
| `/affirmations` | Affirmations |
| `/matching` | Peer matching |
| `/profile` | User profile |
| `/settings` | Settings |
