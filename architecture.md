# architecture.md

## Structure technique cible

- Frontend : Next.js (mobile first, Material 3, multilingue)
 - Frontend : Next.js (mobile first, Material 3, multilingue) + Tailwind CSS v4
- Backend : Node.js (API REST, serverless Vercel ou fallback PHP Infomaniak)
- Base de données : PostgreSQL (Vercel/Supabase) ou MariaDB (Infomaniak), structure 100% compatible
- Authentification : NextAuth.js (Vercel) ou JWT custom (Infomaniak)
- Stockage fichiers :
  - Vercel : Vercel Blob Storage (public/private)
  - Infomaniak : Object Storage Infomaniak
- Paiement : PayPal (boutons client, capture order)

## Schéma technique général

- Utilisateur → Frontend Next.js → API REST Node.js → DB + Storage + PayPal
– Upload PDF → Extraction IA → Suggestions métiers → Génération documents → Paiement → Accès documents

## Modules principaux
- Authentification sécurisée (multi-rôles, 2FA recommandé)
- Upload & extraction PDF
- IA de suggestion métiers
- Génération trilingue de documents
- Paiement & verrouillage (PayPal)
- Dashboard admin (gestion utilisateurs, analytics, logs, sécurité)

## Intégration & compatibilité
- Toutes les fonctions critiques sont découplées et réutilisables
- Aucune dépendance à un provider unique
- RGPD et sécurité by design

## Évolutions récentes
- Passage à Tailwind CSS v4 avec PostCSS plugin `@tailwindcss/postcss`.
- Suppression de la configuration `content` (non requise en v4) et adoption de `@import "tailwindcss";` dans `src/globals.css`.

--- 