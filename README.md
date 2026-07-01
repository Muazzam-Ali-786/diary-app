# DiaryFlow - Modern Diary PWA

A premium diary management app built with **Next.js + React + Redux Toolkit** featuring offline support, rich diary management, and a fully responsive mobile-first UI.

## Getting Started

First, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- ✅ Next.js application structure
- ✅ Offline-friendly UI and PWA-ready manifest
- ✅ User authentication UI (Login / Signup)
- ✅ Create, read, update, delete diary entries
- ✅ Search and filter entries
- ✅ Categories and tags
- ✅ Favorite entries
- ✅ Rich text diary editor
- ✅ Redux Toolkit state management
- ✅ Mirage JS mock backend
- ✅ Fully responsive (320px–1440px)
- ✅ Glassmorphism visual design
- ✅ Framer Motion animations

## Project Structure

```
app/
├── components/      # Reusable UI components
├── hooks/           # Custom React hooks
├── pages/           # Page components for the SPA entrypoint
├── redux/           # Redux store setup
├── slices/          # Redux slices
├── mirage/          # Mock API server
├── services/        # API and utility helpers
├── globals.css      # Global CSS imports for Next.js
├── layout.js        # Next.js root layout
└── page.js          # Next.js SPA entry page
```

## Build & Deploy

```bash
npm run build       # Production build
npm run start       # Start Next.js server
```

## Tech Stack

- Next.js 15.x
- React 18.x
- Redux Toolkit
- Mirage JS
- Tailwind CSS 4.x
- Framer Motion
- React Icons
