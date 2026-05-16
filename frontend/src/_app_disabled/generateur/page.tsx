import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Générateur de CV ATS – Belgique/France – Dès 2 € | CVBoost',
  description: 'Obtenez un CV optimisé ATS en 2 min, prêt à postuler. Modèles pro. Dès 2 €.',
  alternates: { canonical: '/generateur' },
  openGraph: {
    title: 'Générateur de CV ATS – Belgique/France | CVBoost',
    description: 'CV optimisé ATS en 2 minutes, prêt à postuler. Belgique et France.',
    url: 'https://cvboost.be/generateur',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Générateur de CV ATS – BE/FR | CVBoost',
    description: 'CV optimisé ATS en 2 minutes, prêt à postuler.'
  },
  keywords: ['générateur cv belgique', 'générateur cv france', 'cv ats', 'cv en 2 minutes', 'modèles cv pro']
};

export default function Generateur() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">Générateur de CV ATS</h1>
      <div className="text-sm text-gray-600 mb-4">Note <span className="font-semibold">4.9/5</span> — 1247 avis</div>
      <p className="text-gray-700 mb-6">Obtenez un CV optimisé ATS en 2 min, prêt à postuler.</p>
      <Link href="/app" className="inline-flex px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">Lancer le générateur</Link>

      {/* Product + FAQ JSON-LD pour rich results (étoiles + FAQ) */}
      <Script id="product-schema" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context":"https://schema.org",
          "@type":"Product",
          "name":"CVBoost – Générateur de CV ATS",
          "description":"Générateur de CV optimisé ATS. Téléchargement en 2 minutes.",
          "brand":{"@type":"Brand","name":"CVBoost"},
          "aggregateRating":{
            "@type":"AggregateRating","ratingValue":"4.9","ratingCount":"1247","bestRating":"5","worstRating":"1"
          },
          "offers":[
            {"@type":"Offer","price":"2.00","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://cvboost.be/acheter?pack=1"},
            {"@type":"Offer","price":"4.00","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://cvboost.be/acheter?pack=2"},
            {"@type":"Offer","price":"5.00","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://cvboost.be/acheter?pack=3"}
          ]
        }) }}
      />
      <Script id="ga-view-generator" strategy="afterInteractive">
        {`try { window.ev && window.ev('view_generator'); } catch (e) {}`}
      </Script>
      <Script id="faq-generateur" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {"@type":"Question","name":"Combien coûte CVBoost ?","acceptedAnswer":{"@type":"Answer","text":"Dès 2 € pour 1 document, 4 € pour 2, 5 € pour 3."}},
            {"@type":"Question","name":"Mon CV passe-t-il l’ATS ?","acceptedAnswer":{"@type":"Answer","text":"Oui, nos modèles sont optimisés pour les parseurs ATS courants afin d’éviter les rejets automatiques."}},
            {"@type":"Question","name":"En combien de temps ?","acceptedAnswer":{"@type":"Answer","text":"Moins de 2 minutes pour générer et télécharger votre CV."}}
          ]
        }) }}
      />
    </main>
  );
}


