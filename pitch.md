# CVBoost — Rapport de fonctionnalités et implémentation (pitch technique)

## Vue d’ensemble
CVBoost est une application Next.js mobile‑first qui génère des CV, lettres de motivation, emails de candidature et rapports de reconversion à partir des données d’un candidat, avec optimisation ATS et monétisation légère. L’app est statique en production (export) et s’appuie sur des services IA côté client (OpenAI/DeepSeek) avec garde‑fous, GA4 pour le suivi, et PayPal pour le paiement.

## Périmètre fonctionnel
- Générateur guidé en 4 étapes: saisie/texte libre, suggestions métiers, validation de données, génération des documents.
- Documents pris en charge: CV, Lettre, Email, Europass, Rapport de reconversion.
- Multilingue de contenu généré (FR/EN/NL, interface simplifiée en FR).
- Modèles CV HTML éditables (25) + rendu PDF via navigateur.
- SEO massif: 200–300 pages ciblées villes/métiers, sitemap dynamique, JSON‑LD (FAQ/Product), OG/Twitter.
- CTA sticky mobile, navigation sticky auto‑hide.
- Paiement PayPal (2€/doc; 4€ pour 2; 5€ pour 3), code promo, déblocage immédiat.
- Offres d’emploi contextualisées (Indeed/LinkedIn) après téléchargement/print.
- Page Référencement listant toutes les pages SEO (cartes).

## Architecture technique
- Frontend: Next.js 15 (app router), React 19, TypeScript.
- Build: export statique (next.config.ts: output 'export'), images non optimisées, headers de sécurité/perf.
- Données SEO: `frontend/seo/data/villes.json`, `frontend/seo/data/metiers.json` chargées via `fs` (SSG).
- Routage SEO: `frontend/src/app/[slug]/page.tsx` génère toutes les pages villes/métiers (SSG).
- Sitemap: `frontend/src/app/sitemap.ts` (force-static) liste `/`, `/generateur`, `/exemples`, et tous les slugs.
- Tracking: `frontend/src/components/GoogleAnalytics.tsx` initialise GA4 une seule fois et expose `window.ev`.
- A/B SEO: `frontend/src/components/SEOExperiment.tsx` règle `seo_variant` par paramètre/cookie et l’envoie à GA.
- Paiement: `@paypal/react-paypal-js` intégré dans `DocumentGenerator` avec capture et validations client.

## Parcours utilisateur (UX)
1) Entrée profil: `UploadButton` (mode texte libre) → analyse IA optimisée via `performance-optimizer` (parallélisation + cache).
2) Suggestions métiers: affichage cartes métiers directs et reconversion; sélection d’un métier.
3) Validation: `DataValidation` permet d’éditer informations extraites (perso, expériences, skills, langues).
4) Génération/paiement: `DocumentGenerator`
   - Choix des documents (CV/Lettre/Email/Europass/Reconversion Report)
   - Code promo et panier à prix dégressif
   - Paiement PayPal (ou déverrouillage si promo)
   - Génération via IA (OpenAI/DeepSeek) avec prompts stricts qualité
   - Rendu: `CVRenderer` (CV/Europass) ou `WYSIWYGEditor` (Lettre/Email)
   - Téléchargements HTML/Print PDF; cartes offres emploi Indeed/LinkedIn contextualisées

## Composants clés et responsabilités
- `UploadButton.tsx`: orchestration des étapes (upload/texte → suggestions → validation → génération). Utilise `performance-optimizer` puis fallback `openai-client`.
- `performance-optimizer.ts`: cache mémoire, exécution parallèle (parse/suggest/reconversion) et heuristiques (GPT‑3.5 pour tâches rapides).
- `openai-client.ts`: prompts spécialisés (analyse CV, métiers, reconversion BE, génération CV/Lettre/Email/Europass/rapport). Fallback DeepSeek si 401/429.
- `DataValidation.tsx`: édition contrôlée des structures extraites (perso, expériences, skills…).
- `DocumentGenerator.tsx`: sélection docs, paiement PayPal, génération IA, rendu final, événements GA4 et offres emploi.
- `CVRenderer.tsx`: impression/affichage CV/Europass, déclenche les cartes offres après impression/téléchargement.
- `WYSIWYGEditor.tsx`: édition riche en ligne (bold/italic/listes/liens/couleur/taille) avec sauvegarde des modifications dans l’état.
- `PDFGeneratorService` (si besoin natif PDF): convertit HTML en PDF (html2canvas + jsPDF) avec nettoyage et styles forcés.
- `TemplateSelector.tsx` + templates HTML: 25 modèles catégorisés (Premium/Sectoriel/Métier/Design) stockés dans `public/modeles-cv`.
- `SEOExperiment.tsx`: set cookie `seo_variant` et envoi dimension perso.
- `GoogleAnalytics.tsx`: init GA4, expose `window.ev(name, params)`.
- `StickyCTA.tsx` et `Navigation.tsx`: CTA mobile bas de page, header sticky auto‑hide.

## SEO et contenu
- Pages dynamiques `[slug]`:
  - `generateStaticParams()` alimente toutes les villes/métiers.
  - `generateMetadata()` produit titles/descriptions/canonicals adaptés au slug.
  - Contenu unique (≥ 900 caractères) par page: seed déterministe par slug; pick de sections (bénéfices, secteurs, compétences/erreurs) → pas de duplication.
  - Hero harmonisé (gradient), double CTA (Accueil/Générateur/Modèles), cartes d’info, bloc “métiers en tension”, FAQ JSON‑LD.
- Données: JSON consolidés (Belgique/France/Luxembourg/Pays‑Bas; ~100+ villes; 150+ métiers).
- Sitemap dynamique: `app/sitemap.ts` agrège toutes les routes SEO + statiques.
- Page annuaire: `/referencement` liste toutes les pages SEO en cartes.

## Paiement et tarification
- Module PayPal Buttons (capture `CAPTURE`) dans une modale.
- Validations client: statut `COMPLETED`, présence `purchase_units`, montant attendu (tolérance 0.01€).
- Tarifs: 2€ (1 doc), 4€ (2 docs), 5€ (3 docs), dégressif au‑delà; code promo `moncvgratuit` (gratuit).
- Événements GA4: `begin_checkout` (montant), `purchase_base` (valeur réelle).

## Tracking et analytics
- GA4 auto‑no‑op si `NEXT_PUBLIC_GA_ID` absent. Événements: `view_generator`, `start_generator` (CTA), `generate_cv`, `begin_checkout`, `purchase_base`.
- Dimension A/B: `seo_variant`.

## Offres d’emploi (sans API)
- Après impression/téléchargement CV: affichage de cartes “Offres d’emploi correspondantes” avec requêtes composées (métier + localisation) vers Indeed/LinkedIn (domaines régionaux si besoin). Zéro scraping, liens directs de recherche.

## Sécurité & conformité
- Variables d’environnement documentées (OpenAI/DeepSeek/GA/PayPal). Aucune clé en dur.
- Headers sécurité (XFO, XCTO, Referrer‑Policy). Footer: coordonnées Coden SARL + email protégé (`ProtectedEmail`).
- RGPD: traitement minimal côté client; pas de stockage serveur dans cette version export.

## Performance & accessibilité
- Export statique, compression activée, CSS optimisée, arbre Webpack tree‑shaken en prod.
- Mobile‑first, contrastes, focus/ARIA soignés, CTA sticky, LCP optimisé.

## Cartographie fichiers (sélection)
- App & pages: `frontend/src/app/(page.tsx|generateur/page.tsx|exemples/page.tsx|[slug]/page.tsx|referencement/page.tsx|layout.tsx)`
- Composants: `Navigation.tsx`, `Footer.tsx`, `StickyCTA.tsx`, `GoogleAnalytics.tsx`, `SEOExperiment.tsx`, `UploadButton.tsx`, `DataValidation.tsx`, `DocumentGenerator.tsx`, `CVRenderer.tsx`, `WYSIWYGEditor.tsx`
- Services IA & PDF: `services/openai-client.ts`, `services/performance-optimizer.ts`, `services/pdf-generator.ts`
- SEO data & lib: `seo/data/*.json`, `src/lib/seoData.ts`, `app/sitemap.ts`

## Décisions produit
- Upsell désactivé (pas de `/merci`, pas d’événements `upsell_*`).
- Redirections vers `/generateur` et mise en avant `/modeles-cv-gratuits-2025`.

## Déploiement
- Build: `cd frontend && npm run build` puis export dans `out/` et packaging ZIP (déjà automatisé dans flux).
- Hébergement statique (Infomaniak/Vercel) en uploadant le contenu `out` à la racine.

---
Made with <3 by Coden


