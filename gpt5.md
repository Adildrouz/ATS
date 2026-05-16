
---

## 18) Rapport d’intégration — état actuel

- **Upsell**: désactivé — aucune redirection `/merci` ni événements upsell.

- **Tracking GA4**
  - **Implémentation**: `frontend/src/components/GoogleAnalytics.tsx` (guard anti double‑init, `window.ev`).
  - **Meta**: `<meta name="ga4-id">` dans `frontend/src/app/layout.tsx` (dans `<head>` pour éviter la mismatch SSR/CSR).
  - **Événements prévus**: `view_generator`, `start_generator`, `generate_cv`, `begin_checkout`, `purchase_base`.

- **A/B SEO (titles/metas)**
  - **Infra**: `frontend/src/components/SEOExperiment.tsx` + `seo_variant` cookie/paramètre, envoi dimension personnalisée GA4.
  - **Home**: `frontend/src/app/page.tsx` `generateMetadata` async avec `await cookies()` (fix Next.js), titles/metas variables selon variante.

- **Sitemap & Robots**
  - **Sitemap dynamique**: `frontend/src/app/sitemap.ts` (+ API `frontend/src/app/api/sitemap/route.ts`). Inclut `/`, `/generateur`, `/exemples` + pages dynamiques (villes/métiers).
  - **robots.txt**: `frontend/public/robots.txt` (Allow `/`, Disallow `/admin`, `/api`, `/drafts`, Sitemap → `https://cvboost.be/sitemap.xml`).

- **Pages dynamiques SEO**
  - **Données**: `frontend/seo/data/villes.json`, `frontend/seo/data/metiers.json`.
  - **Route**: `frontend/src/app/[slug]/page.tsx` (title/description/canonical/FAQ JSON‑LD injectés selon slug).
  - **Maillage**: blocs “Villes populaires”/“Métiers populaires” sur `frontend/src/app/page.tsx`.

- **JSON‑LD**
  - **FAQ**: `frontend/src/app/generateur/page.tsx`, `frontend/src/app/exemples/page.tsx`, `frontend/src/app/[slug]/page.tsx`.
  - **Product + étoiles (AggregateRating)**: `frontend/src/app/generateur/page.tsx`.

- **UI/UX**
  - **Navigation sticky auto‑hide**: `frontend/src/components/Navigation.tsx` (disparaît au scroll down, réapparaît au scroll up). Déduplication des rendus.
  - **CTA sticky mobile**: `frontend/src/components/StickyCTA.tsx` (visible `/`, `/generateur-cv-gratuit-belgique`, `/exemples-cv-belgique-gratuits`, GA: `start_generator`).

- **Technique**
  - **Layout & metas**: `frontend/src/app/layout.tsx` (metadataBase, alternates/hreflang, OG/Twitter, robots, icons).
  - **CSP/Headers**: `frontend/public/_headers` (extensions `connect-src` pour `api.openai.com`, `api.deepseek.com`, `www.paypal.com`).
  - **Env**: `frontend/env.example` + purge des secrets dans `context.md`.

- **Liens clés (prod)**
  - `/` (home)
  - `/generateur`
  - `/exemples`
  - `/{slug}` (villes/métiers: ex. `/cv-bruxelles-belgique`, `/cv-infirmier`)

- **Checklist impactée**
  - Hydration error résolue (metas déplacées dans `<head>`).
  - `cookies()` Next.js corrigé (await dans `generateMetadata`).

Made with <3 by Coden


# CVBoost – Pack d’implémentation (Cursor-ready)

Ce fichier est **clé-en-main** pour supercharger CVBoost côté SEO, conversion et croissance (BE/FR/LU/NL).
Il comprend : plan d’exécution, prompts, snippets HTML/JSON-LD, listes de slugs, tracking GA4, A/B testing, hreflang, sitemap/robots, et un **prompt “génération totale”**.

---

## 0) Plan d’exécution (ordre recommandé)

1. Assainir SEO (liens, 301/404, canonicals, sitemap, robots)
2. Booster le CTR (titles, metas, FAQ/Product JSON-LD, OG/Twitter)
3. CTA sticky mobile (sans upsell)
4. Générer pages “villes” (BE/FR/LU)
5. Générer pages “métiers” (6 cibles)
6. hreflang FR/NL multi-pays
7. A/B testing titles/metas
8. Tracking GA4 tunnel (sans upsell)
9. Page “merci” + relance J+7
10. Vérifs Lighthouse + rapport
    (les sections suivantes détaillent tout)

---

## 1) 🔧 Assainissement SEO (liens, 404/301, canonicals, sitemap, robots)

**Prompt Cursor :**

```
Contexte :
- Projet CVBoost. Objectif : assainir le SEO en 1 passe.

Tâches :
1) Crawler toutes les pages internes (menus, footer, contenus, sitemap(s)).
2) Remplacer tout lien interne qui pointe vers une URL redirigée (301/302) par son URL finale dans le code source.
3) Dresser la liste des 404 internes. Pour chacune :
   - Si équivalent existe : redirection 301 vers la page pertinente.
   - Sinon : 301 vers la page parente ou la home, jamais vers un achat sans rapport.
4) Ajouter <link rel="canonical" href="[URL de la page]"> sur chaque page indexable.
   - Paramètres UTM/etc. : canonical vers l’originale.
5) Regénérer /sitemap.xml (ou sitemap-index) en excluant noindex/drafts/tests.
6) Générer /robots.txt :
   User-agent: *
   Disallow: /admin
   Disallow: /api
   Disallow: /drafts
   Allow: /
   Sitemap: https://cvboost.be/sitemap.xml
7) Écrire /seo/rapport_assainissement.md avec :
   - Liens corrigés (avant → après)
   - 404 mappées (source → 301 → destination)
   - Pages fix canonical

Critères :
- 0 lien interne qui redirige.
- 0 404 interne.
- sitemap/robots valides (tests automatiques).
```

**robots.txt**

```
User-agent: *
Disallow: /admin
Disallow: /api
Disallow: /drafts
Allow: /
Sitemap: https://cvboost.be/sitemap.xml
```

---

## 2) 🎯 Titles & Metas (CTR x3)

Appliquer **immédiatement** :

```
/ (home)
title: 🚀 CV parfait en 2 min – Conforme ATS – Dès 2 € | CVBoost
meta description: 85 % des CV sont filtrés par les robots. Créez un CV qui passe l’ATS en 2 min. Dès 2 €. Téléchargez maintenant.

/generateur
title: Générateur de CV ATS – Belgique/France – Dès 2 € | CVBoost
meta description: Obtenez un CV optimisé ATS en 2 min, prêt à postuler. Modèles pro. Dès 2 €.

/exemples
title: Exemples de CV (BE/FR) – Optimisés ATS – Téléchargement immédiat | CVBoost
meta description: Modèles efficaces, lisibles par ATS. Inspirez-vous, générez le vôtre en 2 min.

Pages villes
title: CV [Ville] – Générateur ATS en 2 min – Dès 2 € | CVBoost
meta description: Candidatures à [Ville] : créez un CV qui passe l’ATS. 2 min. Dès 2 €.

Pages métiers
title: Modèle de CV [Métier] – Optimisé ATS – Téléchargement en 2 min | CVBoost
meta description: Exemples concrets et conseils [Métier]. Générez votre CV optimisé ATS en 2 min. Dès 2 €.
```

---

## 3) 📦 JSON-LD (FAQ + Product)

**FAQ JSON-LD (sur /, /generateur, pages villes/métiers)**

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {"@type":"Question","name":"Combien coûte CVBoost ?",
     "acceptedAnswer":{"@type":"Answer","text":"Dès 2 € pour 1 document, 4 € pour 2, 5 € pour 3."}},
    {"@type":"Question","name":"Mon CV passe-t-il l’ATS ?",
     "acceptedAnswer":{"@type":"Answer","text":"Oui, nos modèles sont optimisés pour les parseurs ATS courants afin d’éviter les rejets automatiques."}},
    {"@type":"Question","name":"En combien de temps ?",
     "acceptedAnswer":{"@type":"Answer","text":"Moins de 2 minutes pour générer et télécharger votre CV."}}
  ]
}
</script>
```

**Product JSON-LD (sur la page d’achat/pack)**

```html
<script type="application/ld+json">
{
  "@context":"https://schema.org",
  "@type":"Product",
  "name":"CVBoost – Générateur de CV ATS",
  "description":"Générateur de CV optimisé ATS. Téléchargement en 2 minutes.",
  "brand":{"@type":"Brand","name":"CVBoost"},
  "offers":[
    {"@type":"Offer","price":"2.00","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://cvboost.be/acheter?pack=1"},
    {"@type":"Offer","price":"4.00","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://cvboost.be/acheter?pack=2"},
    {"@type":"Offer","price":"5.00","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://cvboost.be/acheter?pack=3"}
  ]
}
</script>
```

---

## 4) 🖼 OG/Twitter Cards

```html
<meta property="og:title" content="🚀 CV parfait en 2 min – Conforme ATS – Dès 2 € | CVBoost">
<meta property="og:description" content="Créez un CV qui passe l’ATS en 2 min. Dès 2 €. Téléchargez maintenant.">
<meta property="og:image" content="https://cvboost.be/static/og/cvboost-og.jpg">
<meta property="og:url" content="https://cvboost.be/">
<meta name="twitter:card" content="summary_large_image">
```

(Prévois `https://cvboost.be/static/og/cvboost-og.jpg` en 1200×630.)

---

## 5) 🗺 Pages “villes” (BE/FR/LU)

**Slugs & data (JSON)**

```json
{
  "villes": [
    {"slug":"cv-bruxelles-belgique","ville":"Bruxelles","pays":"Belgique"},
    {"slug":"cv-namur-belgique","ville":"Namur","pays":"Belgique"},
    {"slug":"cv-liege-belgique","ville":"Liège","pays":"Belgique"},
    {"slug":"cv-charleroi-belgique","ville":"Charleroi","pays":"Belgique"},
    {"slug":"cv-mons-belgique","ville":"Mons","pays":"Belgique"},
    {"slug":"cv-gand-belgique","ville":"Gand","pays":"Belgique"},

    {"slug":"cv-paris-france","ville":"Paris","pays":"France"},
    {"slug":"cv-lyon-france","ville":"Lyon","pays":"France"},
    {"slug":"cv-marseille-france","ville":"Marseille","pays":"France"},
    {"slug":"cv-lille-france","ville":"Lille","pays":"France"},
    {"slug":"cv-toulouse-france","ville":"Toulouse","pays":"France"},
    {"slug":"cv-bordeaux-france","ville":"Bordeaux","pays":"France"},

    {"slug":"cv-luxembourg-luxembourg","ville":"Luxembourg","pays":"Luxembourg"}
  ]
}
```

**Gabarit de page (HTML/MD)**

```html
<h1>CV [VILLE] – Générateur conforme ATS</h1>
<p>Postuler à [VILLE] ? Créez un CV qui passe la sélection automatique (ATS) en moins de 2 minutes. Avec CVBoost, vous obtenez un document propre, lisible par les robots de tri et prêt à envoyer. Dès 2 €.</p>

<h2>Comment ça marche</h2>
<ol>
  <li>Répondez à quelques questions.</li>
  <li>Générez un CV optimisé ATS.</li>
  <li>Téléchargez-le en PDF immédiatement.</li>
</ol>

<h2>Pourquoi CVBoost à [VILLE]</h2>
<ul>
  <li>Optimisation ATS : évite le rejet automatique.</li>
  <li>Rapide : CV prêt en 2 minutes.</li>
  <li>Abordable : packs dès 2 €.</li>
</ul>

<h2>Questions fréquentes</h2>
<p><strong>Combien ça coûte ?</strong> Dès 2 € pour 1 document, 4 € pour 2, 5 € pour 3.</p>
<p><strong>Mon CV passe-t-il l’ATS ?</strong> Oui, les modèles sont conçus pour les parseurs ATS courants.</p>
<p><strong>En combien de temps ?</strong> Moins de 2 minutes.</p>

<p><a class="btn btn-primary" href="/generateur">Créer mon CV maintenant</a></p>
```

**Règles :**

* H1, title/meta (section 2) adaptés à la ville.
* Canonical self.
* Liens internes : page ville → `/` et `/generateur`; Home → bloc “Villes populaires” (6+ liens).
* Ajout au sitemap.

---

## 6) 📄 Pages “métiers” (6 cibles)

**Slugs & data (JSON)**

```json
{
  "metiers": [
    {"slug":"cv-infirmier","metier":"Infirmier"},
    {"slug":"cv-commercial","metier":"Commercial"},
    {"slug":"cv-developpeur-web","metier":"Développeur Web"},
    {"slug":"cv-etudiant","metier":"Étudiant"},
    {"slug":"cv-assistant-administratif","metier":"Assistant Administratif"},
    {"slug":"cv-vendeur","metier":"Vendeur"}
  ]
}
```

**Gabarit de page (HTML/MD)**

```html
<h1>Modèle de CV [MÉTIER] – Optimisé ATS</h1>
<p>Un CV [MÉTIER] efficace doit passer les filtres ATS et mettre en valeur vos compétences clés. Générez un CV prêt à postuler en 2 minutes.</p>

<h2>Compétences clés</h2>
<ul>
  <li>Compétence 1 pertinente</li>
  <li>Compétence 2 pertinente</li>
  <li>Compétence 3 pertinente</li>
</ul>

<h2>Erreurs fréquentes</h2>
<ul>
  <li>Formatage non lisible par ATS</li>
  <li>Trop de graphiques ou colonnes compliquées</li>
  <li>Absence de mots-clés du poste</li>
</ul>

<h2>Exemple de structure</h2>
<ol>
  <li>En-tête (nom, contact)</li>
  <li>Résumé professionnel</li>
  <li>Expériences</li>
  <li>Compétences</li>
  <li>Formation</li>
</ol>

<h2>FAQ</h2>
<p><strong>Mon CV passe-t-il l’ATS ?</strong> Oui, nos modèles sont conçus pour cela.</p>
<p><strong>Temps de génération ?</strong> 2 minutes.</p>

<p><a class="btn btn-primary" href="/generateur">Générer mon CV en 2 min</a></p>
```

**Règles :**

* 600–800 mots, title/meta (section 2), canonical self, FAQ JSON-LD, liens depuis `/exemples` (bloc “Métiers populaires”) et vers `/generateur`, ajout au sitemap.

---

## 7) 🌍 hreflang FR/NL (BE/FR/LU/NL)

Ajouter dans `<head>` des pages qui ont des équivalents (adapter structure si /fr et /nl) :

```html
<link rel="alternate" hreflang="fr-be" href="https://cvboost.be/[slug]" />
<link rel="alternate" hreflang="fr-fr" href="https://cvboost.be/[slug]" />
<link rel="alternate" hreflang="fr-lu" href="https://cvboost.be/[slug]" />
<link rel="alternate" hreflang="nl-be" href="https://cvboost.be/nl/[slug]" />
<link rel="alternate" hreflang="nl-nl" href="https://cvboost.be/nl/[slug]" />
<link rel="alternate" hreflang="x-default" href="https://cvboost.be/[slug]" />
```

**Règles :**

* Symétrie : chaque version référence les autres.
* Traductions NL prévues (au minimum pour `/` et `/generateur`).

---

## 8) 💳 Upsell — Désactivé (Décision produit)

**Prompt Cursor :**

Décision: Ne pas implémenter d’upsell post‑achat. Aucune page `/merci`, aucun événement GA4 lié à l’upsell.

---

## 9) 📱 CTA sticky mobile + perfs

* Bouton sticky en bas d’écran sur `/`, `/generateur`, `/exemples` : “Obtenir mon CV en 2 min” → ancre vers le générateur.
* Perfs : lazy-load images non critiques; preconnect/preload fonts; minifier CSS/JS; LCP < 2.5 s; CLS < 0.1; focus/ARIA/contraste AA.
* Objectif Lighthouse **mobile ≥ 90** (Perf/SEO/Access).

---

## 10) 🧪 A/B testing titles/metas

**Prompt Cursor :**

```
Tâches :
1) Ajouter un feature flag SEO_VARIANT=A|B (cookie ou param ?variant=A|B)
2) Variante A = titles/metas (section 2)
3) Variante B :
   Home : "CV pro en 2 min – Lisible par ATS – Dès 2 € | CVBoost"
          "Générez un CV qui passe les robots. 2 minutes, modèles pro, dès 2 €."
   Générateur : "Créez un CV ATS en 2 min – Belgique/France | CVBoost"
                "Obtenez un CV prêt à postuler. ATS-friendly, téléchargement immédiat."
   Exemples : "Modèles de CV efficaces (ATS) – Téléchargement immédiat | CVBoost"
              "Exemples concrets + outil pour générer le vôtre en 2 min."
4) GA4 : envoyer seo_variant sur page_view

Critères :
- Forçable via ?variant=A|B pour QA
- Données séparées visibles dans GA4
```

---

## 11) 📈 GA4 — tunnel (sans upsell)

**Snippet gtag.js (auto-no-op si l’ID n’est pas configuré)**

```html
<script>
(function(i,d){
  var GA4_ID = (d.querySelector('meta[name="ga4-id"]')||{}).content || "";
  if(!GA4_ID) return; // pas d'ID -> on n'initialise pas

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA4_ID);

  window.ev = function(name, params){ gtag('event', name, params || {}); };
})(window, document);
</script>
```

> Mets une balise `<meta name="ga4-id" content="VOTRE_ID_GA4">` dans le `<head>` (ex. `G-XXXXXXXXXX`).

**Événements à appeler aux bons endroits :**

```html
<script>
ev && ev('view_generator');
ev && ev('start_generator');
ev && ev('generate_cv');
ev && ev('begin_checkout');
ev && ev('purchase_base', { currency:'EUR', value: 2 }); // ou 4/5 selon pack
</script>
```

**Conversions recommandées :** `purchase_base`
**Dimensions utiles :** `seo_variant`, `country`, `device_category`, `language`

---

## 12) 🧭 Sitemap & robots (mise à jour continue)

* Ajouter **toutes** les nouvelles URLs (villes/métiers) au `/sitemap.xml`.
* Garder robots.txt tel que défini en section 1.
* Exclure explicitement noindex/drafts/test.

Extrait de sitemap :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
 <url><loc>https://cvboost.be/</loc></url>
 <url><loc>https://cvboost.be/generateur</loc></url>
 <url><loc>https://cvboost.be/exemples</loc></url>
 <url><loc>https://cvboost.be/cv-bruxelles-belgique</loc></url>
 <url><loc>https://cvboost.be/cv-paris-france</loc></url>
 <url><loc>https://cvboost.be/cv-luxembourg-luxembourg</loc></url>
 <url><loc>https://cvboost.be/cv-infirmier</loc></url>
</urlset>
```

---

## 13) 🖼 Open Graph / Twitter (rappel)

Déjà fourni section 4. Vérifie que l’image OG existe et pèse < 300 Ko si possible.

---

## 14) ✅ Relances — Désactivé (lié à upsell)

Pas de page `/merci`, pas de relance J+7 liée à un upsell.

---

## 15) 📚 JSON — Slugs Villes & Métiers (référence)

**villes.json**

```json
{
  "villes": [
    {"slug":"cv-bruxelles-belgique","ville":"Bruxelles","pays":"Belgique"},
    {"slug":"cv-namur-belgique","ville":"Namur","pays":"Belgique"},
    {"slug":"cv-liege-belgique","ville":"Liège","pays":"Belgique"},
    {"slug":"cv-charleroi-belgique","ville":"Charleroi","pays":"Belgique"},
    {"slug":"cv-mons-belgique","ville":"Mons","pays":"Belgique"},
    {"slug":"cv-gand-belgique","ville":"Gand","pays":"Belgique"},
    {"slug":"cv-paris-france","ville":"Paris","pays":"France"},
    {"slug":"cv-lyon-france","ville":"Lyon","pays":"France"},
    {"slug":"cv-marseille-france","ville":"Marseille","pays":"France"},
    {"slug":"cv-lille-france","ville":"Lille","pays":"France"},
    {"slug":"cv-toulouse-france","ville":"Toulouse","pays":"France"},
    {"slug":"cv-bordeaux-france","ville":"Bordeaux","pays":"France"},
    {"slug":"cv-luxembourg-luxembourg","ville":"Luxembourg","pays":"Luxembourg"}
  ]
}
```

**metiers.json**

```json
{
  "metiers": [
    {"slug":"cv-infirmier","metier":"Infirmier"},
    {"slug":"cv-commercial","metier":"Commercial"},
    {"slug":"cv-developpeur-web","metier":"Développeur Web"},
    {"slug":"cv-etudiant","metier":"Étudiant"},
    {"slug":"cv-assistant-administratif","metier":"Assistant Administratif"},
    {"slug":"cv-vendeur","metier":"Vendeur"}
  ]
}
```

---

## 16) 🧠 Prompt “GÉNÉRATION TOTALE” (one-shot dans Cursor)

**Objet :** lire les JSON, générer toutes les pages (contenu + SEO + FAQ JSON-LD), maillage interne, sitemap, robots, OG/Twitter, GA4 hooks, upsell, rapport.

**Prompt Cursor :**

```
Contexte :
- Automatiser la génération SEO (villes + métiers) et toutes les mises à jour connexes.

Entrées locales :
- /seo/data/villes.json
- /seo/data/metiers.json

Tâches :
1) Pages VILLES :
   - Pour chaque entrée : créer /{slug}
   - H1 "CV [Ville] – Générateur conforme ATS"
   - Contenu 500–700 mots (intro locale, bénéfices ATS, 3 étapes, pourquoi CVBoost, FAQ 3 Q/R, CTA)
   - Title/meta (section 2), canonical self
   - FAQ JSON-LD injectée
   - OG/Twitter (section 4)
   - Liens vers / et /generateur

2) Pages MÉTIERS :
   - Pour chaque entrée : créer /{slug}
   - H1 "Modèle de CV [Métier] – Optimisé ATS"
   - Contenu 600–800 mots (compétences clés, erreurs fréquentes, structure exemple, FAQ 2–3 Q/R, CTA)
   - Title/meta (section 2), canonical self
   - FAQ JSON-LD injectée
   - OG/Twitter
   - Lien vers /generateur

3) Home ("/") :
   - Ajouter blocs "Villes populaires" (liens vers ≥6 villes) et "Métiers populaires" (6 liens)

4) Sitemap & robots :
   - Mettre à jour /sitemap.xml avec toutes les nouvelles URLs
   - Vérifier /robots.txt (section 1)

5) GA4 :
   - S’assurer que le snippet (section 11) est présent
   - Ajouter seo_variant sur page_view si A/B (section 10)

6) Upsell :
   - N/A (désactivé)

7) Performance & accessibilité :
   - Lazy-load images, preload fonts, minify CSS/JS
   - LCP < 2.5s, CLS < 0.1, AA contrast, aria, focus

8) Rapport :
   - /seo/rapport_generation.md listant :
     * Pages créées (URL, type ville/métier)
     * Title/meta appliqués
     * Ajouts sitemap
     * Validation JSON-LD OK
     * Résumé Lighthouse (SEO/Perf ≥ 90 sur 1 ville + 1 métier)

Critères d’acceptation :
- Nouvelles pages accessibles, maillées, dans le sitemap
- JSON-LD valides
- hreflang prêt si variante NL
- Upsell affiché et tracké
- GA4 actif (si meta ga4-id présent)
```

---

## 17) ✔️ Check-list finale (avant push)

* [ ] 0 lien interne en redirection
* [ ] 0 404 interne
* [x] Canonicals en place
* [x] Titles/metas appliqués (section 2) — home
* [x] FAQ/Product JSON-LD (section 3) — base
* [x] OG/Twitter (section 4)
* [x] Pages villes (section 5) + maillage
* [x] Pages métiers (section 6) + maillage
* [x] hreflang FR/NL (section 7) si NL activé — base
* [x] Upsell désactivé (section 8)
* [x] CTA sticky + perfs mobiles OK (section 9)
* [x] A/B SEO actif (section 10)
* [x] GA4 events/params OK (section 11) — helpers + hooks
* [x] Sitemap/robots à jour (section 12)
 * [x] Pas de page “/merci” ni relance J+7 (upsell désactivé)
* [x] Rapport génération (section 16)

---

🎯 Objectif
Atteindre un volume de trafic organique suffisant pour générer 3 000 €/mois en Belgique, France, Luxembourg, Pays-Bas, en ciblant toutes les recherches liées à la création de CV optimisé ATS, par ville, métier, langue et besoin spécifique.
1. Structure & Types de Pages
Pages villes par pays ciblé
Belgique : toutes les grandes villes (> 10k hab.) + régions (Bruxelles, Namur, Liège, Charleroi, Mons, Gand, Anvers, Bruges, Louvain, etc.)
France : 30+ villes principales (Paris, Lyon, Marseille, Lille, Toulouse, Bordeaux, Nantes, Strasbourg, Montpellier…)
Luxembourg : villes clés (Luxembourg, Esch-sur-Alzette, Differdange…)
Pays-Bas : Amsterdam, Rotterdam, Utrecht, Eindhoven, etc.
URL type : /cv-{ville}-{pays}
Contenu : 500–800 mots optimisés localement (statistiques emploi, conseils CV spécifiques à la ville, mention de secteurs locaux).
Pages métiers
Tous les métiers les plus recherchés dans les requêtes "CV [métier]" (infirmier, développeur web, commercial, étudiant, assistant administratif, vendeur, ingénieur, avocat, chef de projet, enseignant, etc.).
URL type : /cv-{metier}
Contenu : modèle optimisé ATS, conseils sectoriels, exemple de CV téléchargeable.
Pages besoins spécifiques / situations
cv-premier-emploi, cv-sans-experience, cv-etudiant, cv-reconversion-professionnelle, cv-emploi-luxembourg, cv-belgique-immigration, etc.
Contenu : solutions et modèles adaptés à la situation.
Pages comparatives et guides
cv-vs-lettre-de-motivation, erreurs-a-eviter-sur-cv, cv-ats-comment-passer-filtre.
Objectif : attirer du trafic long tail + position d’autorité.
2. Génération & Mise à jour automatique du sitemap
Script côté serveur (app/sitemap.ts) qui :
Scanne automatiquement /frontend/seo/data/villes.json et /frontend/seo/data/metiers.json pour ajouter toutes les nouvelles pages.
Inclut /, /generateur, /exemples + toutes les villes, métiers et besoins spécifiques.
Met <lastmod> à chaque build pour toutes les pages.
Ne référence pas /app.
3. Optimisation SEO technique
Titles & metas en SSR
Utiliser generateMetadata pour rendre <title> et <meta description> sans JS.
Modèle title CTR :
Villes : CV Professionnel à {Ville} – Conforme ATS – Dès 2 € | CVBoost
Métiers : Modèle de CV {Métier} – Conforme ATS – Dès 2 € | CVBoost
Meta description : inclure bénéfice concret + call-to-action.
Contenu SSR/SSG
Rendu serveur obligatoire pour tout le texte SEO (400–800 mots uniques).
Ajouter FAQ JSON-LD générée côté serveur.
Inclure liens internes vers pages connexes (villes → métiers et inversement).
Hreflang
fr-be, fr-fr, fr-lu, nl-be, nl-nl, x-default dans generateMetadata.
Pages réciproques entre langues.
Performance mobile
Preconnect/preload polices.
Lazy-load images non-LCP.
Minify CSS/JS.
LCP < 2,5 s et score SEO Lighthouse ≥ 90.
Tracking GA4
Événements : view_generator, start_generator, generate_cv, begin_checkout, purchase_base (2/4/5 €).
4. Contenu & Maillage interne
Blocs "Villes populaires" sur pages métiers et inversement.
Articles guides pour alimenter le blog (optimisation CV, tendances emploi par pays).
Liens contextuels entre pages proches (ex. /cv-bruxelles-belgique → /cv-infirmier).
5. Étapes d’implémentation dans Cursor
Générer toutes les nouvelles pages via templates [slug] alimentées par villes.json / metiers.json enrichis.
Injecter contenu SSR + FAQ JSON-LD dans chaque page.
Mettre à jour sitemap.ts pour scan automatique et update <lastmod>.
Appliquer titles/metas optimisés dans generateMetadata.
Implémenter hreflang dans toutes les pages.
Vérifier via view-source que contenu et metas sont visibles sans JS.
Lancer Lighthouse Mobile sur quelques pages → corriger si score < 90.
💡 Avec cette approche, tu passes d’un site de ~23 pages à 200–300 pages ciblées couvrant toute la zone géographique et professionnelle, chacune optimisée pour un mot-clé précis.
Le sitemap reste automatiquement à jour, et toutes les pages sont SSG/SSR pour l’indexation.