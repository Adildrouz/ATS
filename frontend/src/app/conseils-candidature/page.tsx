import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import ProTools from '@/components/ProTools';

export const metadata: Metadata = {
  title: '10 conseils pour booster votre candidature (ATS/Recruiter Mindset) | CVBoost',
  description: 'Évitez les pièges ATS, comprenez le mindset des recruteurs et maximisez vos chances de sélection avec 10 conseils concrets et actionnables.',
  alternates: { canonical: '/conseils-candidature' },
  openGraph: {
    title: '10 conseils pour booster votre candidature | CVBoost',
    description: 'Pièges ATS, mindset recruteurs, checklists pratiques pour être shortlisté.',
    url: 'https://cvboost.be/conseils-candidature',
    type: 'article'
  },
  twitter: { card: 'summary_large_image', title: '10 conseils pour booster votre candidature', description: 'Pièges ATS, mindset recruteurs, checklists pratiques.' }
};

export default function ConseilsCandidature() {
  const tips = [
    {
      title: 'Structure lisible par ATS',
      points: [
        'Évitez tableaux imbriqués, colonnes complexes, images de texte',
        'Titres de sections clairs: Profil, Expériences, Compétences, Formation',
        'Dates cohérentes (MM/AAAA) et ordre antéchronologique'
      ]
    },
    {
      title: 'Mots-clés et adéquation au poste',
      points: [
        'Reprenez les mots-clés de l’offre: intitulé, compétences, outils, contexte',
        'Prouvez par réalisations chiffrées (KPI, % amélioration, budgets)',
        'Supprimez le superflu (bruit) qui dilue la pertinence'
      ]
    },
    {
      title: 'Clarté et impact',
      points: [
        'Phrases actives, verbes d’action, formulations courtes',
        'Une page (junior) à deux pages (senior) maximum',
        'Typo lisible, hiérarchie visuelle simple'
      ]
    },
    {
      title: 'Mindset des recruteurs',
      points: [
        'Filtre rapide (6–10s): titre du poste ciblé en haut du CV',
        'Risque perçu: cohérence parcours/dates, stabilité, adéquation secteur',
        'Signal positif: réalisations concrètes, progression, certifications'
      ]
    },
    {
      title: 'Pièges courants à éviter',
      points: [
        'Photos lourdes et éléments graphiques illisibles par ATS',
        'Jargon interne, abréviations non standard',
        'Informations sensibles inutiles (statut, données privées)'
      ]
    },
    {
      title: 'Personnalisation par candidature',
      points: [
        'Titre + 3–5 compétences clés alignées à l’annonce',
        'Adapter 1–2 expériences en mettant en avant résultats pertinents',
        'Section “Projets” si valeur ajoutée (tech, data, design)'
      ]
    },
    {
      title: 'Lettre de motivation efficace',
      points: [
        '3 blocs: accroche, adéquation profil/poste, projection valeur',
        'Ton professionnel, concis, zéro faute',
        'Appel à action clair (entretien)'
      ]
    },
    {
      title: 'Email d’accompagnement',
      points: [
        'Objet clair: Nom – Poste – Référence',
        '2–3 phrases: proposition de valeur + pièces jointes',
        'Signature propre (téléphone, LinkedIn)'
      ]
    },
    {
      title: 'LinkedIn et cohérence',
      points: [
        'Titre LinkedIn = poste ciblé, bannière propre',
        'Résumé orienté résultats, mots‑clés secteur',
        'Cohérence dates/intitulés entre CV et LinkedIn'
      ]
    },
    {
      title: 'Organisation et relances',
      points: [
        'Tracker candidatures (tableur), relance J+7/J+14',
        'Préparer réponses techniques et cas concrets',
        'Soigner disponibilité et créneaux d’entretien'
      ]
    }
  ];

  const toc = tips.map((t, i) => ({
    id: `tip-${i + 1}-${t.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    title: `${i + 1}. ${t.title}`
  }));

  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">10 conseils pour booster votre candidature</h1>
          <p className="text-white/80 max-w-3xl mx-auto mb-8">Pièges ATS, mindset recruteurs, structure gagnante, et checklists concrètes pour être shortlisté.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/app" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-gray-100">🚀 Lancer le générateur</Link>
            <Link href="/modeles-cv-gratuits-2025" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 text-white font-semibold border border-white/20 hover:bg-white/20">🎨 Voir les 25 modèles</Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Article */}
          <article className="lg:col-span-8">
            {/* Breadcrumbs */}
            <nav aria-label="Fil d’Ariane" className="text-sm text-gray-600 mb-4">
              <Link href="/" className="hover:text-blue-600">Accueil</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900 font-medium">10 conseils candidature</span>
            </nav>

            {/* Header article */}
            <header className="mb-6">
              <div className="flex items-center gap-3 text-xs text-gray-600">
                <span>Par <strong>CVBoost by Coden</strong></span>
                <span>•</span>
                <time dateTime="2025-08-10">10 août 2025</time>
                <span>•</span>
                <span>Lecture: ~6 min</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mt-2">Le guide essentiel (ATS + Recruteurs)</h2>
              <p className="text-gray-700 mt-2">Un condensé pratique, professionnel et bienveillant pour transformer votre profil en candidature <em>shortlistable</em> — sans artifices, avec méthode.</p>
            </header>

            {/* Table des matières */}
            <div className="mb-6 p-4 rounded-xl border bg-white">
              <div className="font-semibold text-gray-900 mb-2">Sommaire</div>
              <ol className="grid sm:grid-cols-2 gap-2 text-sm">
                {toc.map((i) => (
                  <li key={i.id}>
                    <a href={`#${i.id}`} className="text-blue-700 hover:underline">{i.title}</a>
                  </li>
                ))}
              </ol>
            </div>

            {/* Conseils */}
            <div className="grid md:grid-cols-2 gap-6">
              {tips.map((t, i) => {
                const id = `tip-${i + 1}-${t.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                return (
                  <section key={id} id={id} className="rounded-xl border bg-white p-5 hover:shadow-lg transition-shadow">
                    <h3 className="font-bold text-gray-900 mb-2">{i + 1}. {t.title}</h3>
                    <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                      {t.points.map((p, idx) => (<li key={idx}>{p}</li>))}
                    </ul>
                  </section>
                );
              })}
            </div>

            {/* Effet Pro‑Tool */}
            <section className="mt-10">
              <h3 className="text-xl font-bold text-gray-900 mb-3">4. Effet “pro‑tool” pour impressionner</h3>
              <p className="text-gray-700 mb-4">Visualisez une <strong>heatmap de lecture recruteur</strong> (zones chaudes/froides) basée sur des schémas d’attention génériques. Objectif: clarifier où concentrer l’impact et éviter les frictions.</p>
              <ProTools />
              <p className="text-xs text-gray-500 mt-3">Illustration basée sur études UX. Inspirez‑vous des zones chaudes pour placer titre, pitch, et débuts d’expériences.</p>
            </section>

            {/* Checklist */}
            <section className="mt-10 p-5 rounded-xl bg-blue-50 border border-blue-200">
              <div className="font-semibold text-blue-900 mb-2">Checklist express avant envoi</div>
              <ul className="list-disc pl-5 text-sm text-blue-800 space-y-1">
                <li>Intitulé du poste ciblé clairement visible en haut</li>
                <li>Mots‑clés de l’annonce incorporés naturellement</li>
                <li>Dates propres, cohérence parcours, 1–2 réalisations chiffrées par expérience</li>
                <li>CV PDF léger, lisible par ATS; lettre courte et ciblée</li>
              </ul>
            </section>

            {/* CTAs article */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/app" className="inline-flex px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">Créer mon CV maintenant</Link>
              <Link href="/modeles-cv-gratuits-2025" className="inline-flex px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700">Explorer les modèles</Link>
              <Link href="/" className="inline-flex px-6 py-3 rounded-xl bg-gray-100 text-gray-800 font-semibold hover:bg-gray-200">← Retour à l’accueil</Link>
            </div>
          </article>

          {/* Aside: maillage interne */}
          <aside className="lg:col-span-4">
            <div className="sticky top-20 space-y-6">
              <div className="rounded-xl border bg-white p-5">
                <div className="font-bold text-gray-900 mb-2">Ressources recommandées</div>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li><Link className="text-blue-700 hover:underline" href="/app">🚀 Générateur CV (ATS)</Link></li>
                  <li><Link className="text-blue-700 hover:underline" href="/modeles-cv-gratuits-2025">🎨 25 Modèles CV Gratuits</Link></li>
                  <li><Link className="text-blue-700 hover:underline" href="/exemples">📚 Exemples de CV (BE/FR)</Link></li>
                  <li><Link className="text-blue-700 hover:underline" href="/referencement">🧭 Pages SEO (toutes)</Link></li>
                </ul>
              </div>
              <div className="rounded-xl border bg-white p-5">
                <div className="font-bold text-gray-900 mb-2">Cibles populaires</div>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li><Link className="text-purple-700 hover:underline" href="/cv-bruxelles-belgique">🇧🇪 CV Bruxelles</Link></li>
                  <li><Link className="text-purple-700 hover:underline" href="/cv-lyon-france">🇫🇷 CV Lyon</Link></li>
                  <li><Link className="text-purple-700 hover:underline" href="/cv-infirmier">🏥 CV Infirmier</Link></li>
                  <li><Link className="text-purple-700 hover:underline" href="/cv-developpeur-web">💻 CV Développeur Web</Link></li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Script id="faq-conseils" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {"@type":"Question","name":"Comment passer les filtres ATS ?","acceptedAnswer":{"@type":"Answer","text":"Structure simple, titres standards, mots‑clés de l’offre et dates cohérentes. Éviter colonnes/images de texte."}},
            {"@type":"Question","name":"Que regarde un recruteur en premier ?","acceptedAnswer":{"@type":"Answer","text":"Intitulé du poste ciblé, cohérence du parcours, 1–2 réalisations chiffrées et adéquation au secteur."}},
            {"@type":"Question","name":"Lettre courte ou détaillée ?","acceptedAnswer":{"@type":"Answer","text":"Courte et ciblée: accroche, adéquation poste/profil, projection valeur, appel à action."}}
          ]
        }) }}
      />
      <Script id="article-schema" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "10 conseils pour booster votre candidature",
          "author": { "@type": "Organization", "name": "CVBoost by Coden" },
          "datePublished": "2025-08-10",
          "dateModified": "2025-08-10",
          "mainEntityOfPage": { "@type": "WebPage", "@id": "https://cvboost.be/conseils-candidature" },
          "publisher": { "@type": "Organization", "name": "CVBoost" }
        }) }}
      />
      <Script id="breadcrumb-conseils" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type":"ListItem","position":1,"name":"Accueil","item":"https://cvboost.be/"},
            {"@type":"ListItem","position":2,"name":"10 conseils candidature","item":"https://cvboost.be/conseils-candidature"}
          ]
        }) }}
      />
    </main>
  );
}


