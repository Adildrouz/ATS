# fonctionnalites-detaillees.md

## Upload de CV
- L'utilisateur (anonyme ou connecté) peut uploader un PDF (CV ou export LinkedIn)
- Extraction automatique : nom, prénom, coordonnées, expériences, compétences
- Détection automatique de la langue
- Stockage sécurisé (S3 compatible, nommage {user_id}_{timestamp}.pdf)

## Suggestions métiers
- IA analyse le contenu extrait
- Propose 3 à 5 métiers adaptés avec explication
- L'utilisateur choisit un métier cible ou colle une offre d'emploi

## Génération de documents
- Génération trilingue (FR/EN/NL) : CV, lettre de motivation, email d'intro
- Preview gratuite floutée, paiement requis pour version complète
- Documents stockés et accessibles via dashboard utilisateur

## Paiement
- PayPal (2€ par document, bundle 3 docs à 5€)
- Déverrouillage instantané après paiement

## Historique & RGPD
- Historique facultatif (si compte créé)
- Suppression automatique des fichiers après 30 jours si pas de compte

## Dashboard admin
- Authentification sécurisée (admin, gestion rôles)
- Statistiques utilisateurs, analytics, logs, alertes sécurité
- Gestion utilisateurs, actions, permissions
- Paramètres techniques globaux
- Enrichissement automatique des données importées
- Monitoring et audit sécurité

## Présentation UI/Design
- Application mobile-first, Material 3, effets "liquid glass" selon les guidelines Apple.
- Système de design basé Tailwind CSS v4, tokens centralisés dans `src/globals.css`.

--- 