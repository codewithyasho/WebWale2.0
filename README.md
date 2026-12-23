# WebWale Agency Website

Modern React + TypeScript + Tailwind CSS v4 website for **WebWale** (`https://webwale.web.app/`), built with ChaiUI (`@chaiui`) registry components, Masterji design patterns, and warm editorial studio aesthetics.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **ChaiUI Registry (`https://ui.chaicode.com`)** (`@chaiui/button`, `@chaiui/animated-badge`, `@chaiui/rotating-word`, `@chaiui/live-dot`, `@chaiui/highlight`, `@chaiui/theme-provider`, `@chaiui/theme-switcher`)
- **Motion** (`motion/react`) & **Lucide Icons**
- **Firebase Hosting** (`firebase.json` configured with `"public": "dist"` and SPA rewrites)

## Commands

```bash
npm install
npm run dev      # Local development server
npm run build    # Type-check & production build into dist/
npm run preview  # Preview production build
```

## Deploy to Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```
