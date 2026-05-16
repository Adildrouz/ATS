⚠️ Sécurité: Toutes les clés et identifiants sensibles sont stockés en variables d’environnement. Aucun secret ne doit apparaître dans ce fichier.

Variables d’environnement attendues (voir `frontend/env.example`):
- `OPENAI_API_KEY`
- `DEEPSEEK_API_KEY`
- `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`
- `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET`
- `NEXT_PUBLIC_GA_ID`

# context.md

gpt5.md contient les recommandation de chatgpt5 pour améliorer le SEO ainsi que le code, à éxécuter parfaitement

LA SIMPLICITE D'ABORD, ON NE COMPLIQUE RIEN

> Cette règle impose que chaque décision d'architecture, de code ou d'UX privilégie la solution la plus simple, la plus lisible et la plus maintenable. Toute complexité inutile est proscrite. Les choix techniques, les flux utilisateurs et la documentation doivent refléter cette exigence de simplicité radicale.

**Phase build officiellement lancée le 2024-06-10. Toutes les implémentations suivent la règle de simplicité.**

## 🎯 Objectif
Créer une web app conversationnelle trilingue (fr, en, nl) pour chercheurs d'emploi, permettant l'upload de CV, l'analyse IA, la suggestion de métiers, la génération de documents personnalisés (CV, lettre de motivation, email), et la monétisation par micro-paiement. L'app doit être mobile first, sécurisée, conforme RGPD, et s'appuyer sur une base PostgreSQL optimisée.

## 📝 Justification
Ce projet répond à la demande croissante d'outils d'aide à la candidature automatisés, multilingues et personnalisés, tout en garantissant la sécurité, la confidentialité et la conformité légale. L'approche modulaire et la compatibilité multi-environnements (Vercel/Infomaniak) assurent la pérennité et la réutilisabilité du code.

## 📋 État initial
- Fichier context.md présent
- Aucune structure de code, ni backend, ni frontend initialisés
- Stack technique, objectifs et contraintes documentés
- Prochaine étape : structuration documentaire et technique complète

## 🧑‍💻 Fonctionnalités principales
- Upload de fichier PDF
- Extraction automatique des informations clés :
  - Nom, prénom, coordonnées
  - Expériences professionnelles
  - Compétences
- Recommandation de métiers avec explication
- Choix du métier cible (ou possibilité de coller une offre d'emploi)
- **Validation interactive des données extraites** :
  - Vérification nom de société, rôle, dates pour chaque expérience
  - Correction/ajout d'informations manquantes ou erronées
  - Validation des compétences et formations
- **Génération collaborative des documents** :
  - Prévisualisation partielle avec animations de génération
  - Interaction utilisateur pour personnaliser le contenu
  - Modification du prompt utilisateur (parties modifiables uniquement)
  - Validation étape par étape avant génération finale
- Génération trilingue (FR/EN/NL) des documents
- Interface conversationnelle étape par étape
- Historique facultatif (si création de compte)
- RGPD : suppression automatique des fichiers après génération si l'utilisateur ne crée pas de compte

## 🎨 UX Interactive Documents
### **CV Optimisé**
- **Étape 1** : Validation données extraites (société, rôle, dates, compétences)
- **Étape 2** : Prévisualisation structure avec animation "génération en cours"
- **Étape 3** : Personnalisation prompt ("Mettez l'accent sur...", "Valorisez particulièrement...")
- **Étape 4** : Génération finale avec aperçu partiel animé
- **Étape 5** : Révision avant verrouillage payant

### **Lettre de Motivation**
- **Étape 1** : Choix ton/style (formel, moderne, créatif)
- **Étape 2** : Personnalisation motivations ("Pourquoi cette entreprise ?", "Vos atouts ?")
- **Étape 3** : Prévisualisation introduction avec animation
- **Étape 4** : Ajustement prompt ("Insistez sur...", "Mentionnez...")
- **Étape 5** : Génération finale interactive

### **Email de Candidature**
- **Étape 1** : Choix niveau formalité (très formel, professionnel, moderne)
- **Étape 2** : Personnalisation objet et accroche
- **Étape 3** : Prévisualisation structure avec animation
- **Étape 4** : Ajustement prompt utilisateur
- **Étape 5** : Génération finale

## 🎭 Animations et Feedback
- **Animations de génération** : Typewriter effect, progress bars, étapes visuelles
- **Aperçus partiels** : Montrer le travail en cours, extraits révélateurs
- **Feedback temps réel** : "Analyse de votre profil...", "Optimisation pour [métier]..."
- **Validation visuelle** : Checkmarks, corrections suggérées, améliorations proposées

## 🌐 Multilingue
- Détection automatique de la langue du CV
- Choix manuel de la langue d'affichage
- Traduction des outputs IA dans la langue choisie

## 💸 Monétisation
- Freemium :
  - L'analyse et les suggestions visibles gratuitement
  - Les documents générés sont affichés partiellement floutés
- Paiement via PayPal (boutons PayPal côté client, capture immédiate)
  - 2€ par document
  - Bundle 3 documents à 5€

## ⚙️ Tech stack envisagé
L'app doit être conçue **sans improvisation** et permettre de supporter deux environnements principaux :

### **Option 1 : Vercel**
- Node.js backend (serverless functions)
- Next.js frontend
- PostgreSQL (Vercel Postgres ou Supabase)
- Vercel Blob Storage ou Supabase Storage

### **Option 2 : Infomaniak**
- PHP backend (API REST si Node.js indisponible)
- Next.js frontend ou HTML/CSS simple
- MariaDB
- Infomaniak Object Storage compatible S3

La base de données doit être **100% compatible PostgreSQL et MariaDB**, sans fonctionnalités spécifiques à l'un ou l'autre.

## 🗃️ Base de données (structure compatible)
### Table `users`
- id (SERIAL / AUTO_INCREMENT)
- email
- password_hash
- language (ENUM fr, en, nl)
- created_at

### Table `uploads`
- id
- user_id
- filename
- original_name
- status (ENUM pending, processed, paid)
- created_at

### Table `documents`
- id
- upload_id
- doc_type (ENUM cv, letter, email)
- preview_text
- full_text
- created_at

## 🗂️ Stockage fichiers
- Nommage : {user_id}_{timestamp}.{ext}
- Exemple : uploads/3245_20250630.pdf
- S3 compatible pour les deux environnements

## ✅ À décider avant le build
- Environnement prioritaire : Vercel ou Infomaniak ?
- Node.js obligatoire ou fallback PHP prévu ?
- S3 unique pour tous les environnements ou séparation ?
- Frontend unique (Next.js) ?

## 🔐 Sécurité et conformité
- Authentification via NextAuth.js (Vercel) ou JWT maison (Infomaniak)
- Suppression automatique des fichiers après 30 jours
- Paiement sécurisé Stripe
- RGPD

## 🚀 Roadmap
1. ✅ MVP upload + analyse + suggestions métiers
2. ✅ Génération des documents trilingues (version basique)
3. **🚧 UX Interactive & Validation** (en cours) :
   - Composants de validation des données extraites
   - Interface step-by-step pour chaque type de document
   - Animations et prévisualisations partielles
   - Système de prompts personnalisables utilisateur
4. **Paiement et verrouillage avancé** :
   - Intégration Stripe avec validation interactive
   - Système de révision post-génération
5. **Multilingue complet interface + outputs**
6. **Déploiement production**

## 🎯 Priorités Techniques Immédiates
- **Composant DataValidation** : Interface de correction des données CV
- **Composant StepByStepGenerator** : Workflow interactif pour chaque document
- **Animations CSS/Framer** : Typewriter effect et progress indicators
- **Système de prompts modulaires** : Parties fixes + parties personnalisables
- **Prévisualisation temps réel** : Aperçus partiels animés

## 📌 Mise à jour 2025-08-11
- Migration Tailwind CSS vers v4 finalisée côté frontend.
- `src/globals.css` utilise désormais `@import "tailwindcss";` (remplace les directives v3).
- `tailwind.config.ts` simplifié (la clé `content` n'est plus utilisée en v4).
- Build Next.js repassé au vert. Quelques règles `group-open:rotate-180` ignorées par le compilateur (sélecteur vide), sans impact bloquant sur le rendu global.

