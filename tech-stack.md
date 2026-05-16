# tech-stack.md

## Frontend
- Next.js 15 (mobile first, Material 3, multilingue)
- React 19
- UI : Material 3 (design Liquid Glass Apple)
- Tailwind CSS v4 + PostCSS plugin `@tailwindcss/postcss`
- Auth : NextAuth.js

## Backend
- Node.js 20+
- API REST (serverless Vercel ou fallback PHP Infomaniak)
- Auth : NextAuth.js (Vercel) ou JWT custom (Infomaniak)

## Base de données
- PostgreSQL (Vercel/Supabase)
- MariaDB (Infomaniak)
- Structure 100% compatible (voir context.md)

## Stockage fichiers
- Vercel Blob Storage
- Infomaniak Object Storage

## Paiement
- PayPal (buttons SDK)

## IA
- OpenAI API (clé stockée en variable d'env)

## Mises à jour récentes
- 2025-08-11 — Migration Tailwind v4, `globals.css` mis à jour, build validé.

## Outils
- ESLint, Prettier, Husky, Commitlint
- Documentation : Markdown, schémas Mermaid

---

## Journal technique

- [FRONTEND-INIT] 2024-06-10  — Initialisation du frontend Next.js (TypeScript, Tailwind, structure src/, mobile first)
- [FRONTEND-UI] 2024-06-10  — Footer global, layout.tsx mis à jour, page d'accueil simplifiée, tailwind.config.js minimal.
- [UPLOAD-MVP] 2024-06-10  — Route API /api/upload (POST) + composant UploadButton (FormData)
- [STORAGE-VERCEL] 2024-06-10  — Stockage Vercel Blob, variable d'env STORAGE_PROVIDER (vercel|infomaniak)
- [ANALYZE-PDF] 2024-06-10  — Route /api/analyze (pdf-parse), types déclarés, appel client après upload
- [SUGGEST-JOBS] 2024-06-10  — Route /api/suggest (OpenAI), SDK openai installé
- [LOCAL-STORAGE] 2024-06-10  — Stockage local (public/uploads) pour dev

--- 