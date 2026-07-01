# DiaryFlow - Vite + React + Redux PWA

A modern diary management app built with Vite, React, Redux Toolkit, and Mirage JS.

## Key Technologies

- **Framework**: Vite 5.4 + React 18.3
- **State Management**: Redux Toolkit
- **Mock API**: Mirage JS
- **Styling**: Tailwind CSS 4.3
- **Animations**: Framer Motion
- **Icons**: React Icons
- **PWA**: vite-plugin-pwa

## Project Structure

```
app/
├── components/          # UI components
├── hooks/              # Custom hooks (useToast, useLocalStorage)
├── pages/              # Page components
├── redux/              # Redux store
├── slices/             # Redux slices (auth, diary, user)
├── mirage/             # Mock API server
├── services/           # API service, notifications
└── main.jsx            # Entry point
```

## Getting Started

```bash
npm install
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Production build
npm run preview  # Preview prod build
```

## Features

- Installable PWA with offline caching
- Service worker for offline availability
- Push notifications setup
- Responsive UI (320px–1440px)
- Redux state persistence
- Mock API endpoints via Mirage JS
- Rich text diary editor
- Search, filter, categories, tags
