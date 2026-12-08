# Portfoliyo — 3D Developer Portfolio & CMS

Interactive 3D personal developer portfolio for **Sonigara Tirth** built with React, TypeScript, Vite, Three.js (`@react-three/fiber` / `@react-three/drei`), Framer Motion, Tailwind CSS, and Firebase.

## Features

- **Interactive 3D Scenes**: Scroll-reactive particle/geometry background, 3D Hero with floating tech logos, 3D Tech Node Matrix, 3D Technology Constellation with brand SVG logos, and a data-driven Digital Lab.
- **Project Worlds & Demo Videos**: Project-specific visual HUDs, optional MP4/WebM demo video player with lazy loading and fallback, and full-screen screenshot lightbox.
- **GitHub Integration**: Live/cached GitHub profile showcase (`TIRTH1818y`) and Admin repository importer (`Fetch → Analyze → Preview → Edit → Save Draft → Publish`).
- **Admin CMS & Firebase Sync**: Full CRUD management for Profile, Projects, Skills, Experience, Education, Certifications, Services, Socials, Blog, Resume, Media Library, Theme & Background Colors, 3D Settings, SEO, and Contact Inbox backed by Firebase Auth, Firestore, and Storage (with `localStorage` fallback).

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Framer Motion, Three.js, React Three Fiber, Drei
- **Backend / CMS**: Firebase Auth, Cloud Firestore, Firebase Storage

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Fill in your `VITE_FIREBASE_*` keys (optional; runs in local CMS mode if omitted).
3. Start development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Seed Firestore using Firebase Admin SDK (optional):
   ```bash
   FIREBASE_SERVICE_ACCOUNT_PATH=/path/to/serviceAccountKey.json npm run firebase:seed
   ```

## License

Licensed under the [MIT License](LICENSE).
