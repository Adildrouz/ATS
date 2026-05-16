import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Exemples de CV (BE/FR) – Optimisés ATS – Téléchargement immédiat | CVBoost',
  description: 'Modèles efficaces, lisibles par ATS. Inspirez-vous, générez le vôtre en 2 min.',
  alternates: { canonical: '/exemples' },
  openGraph: {
    title: 'Exemples de CV (BE/FR) – Optimisés ATS | CVBoost',
    description: 'Modèles efficaces, lisibles par ATS. Inspirez-vous, générez le vôtre en 2 min.',
    url: 'https://cvboost.be/exemples',
    type: 'website'
  },
  twitter: { card: 'summary_large_image', title: 'Exemples de CV (BE/FR)', description: 'Modèles optimisés ATS.' },
  keywords: ['exemples cv belgique', 'exemples cv france', 'modèles cv', 'cv ats']
};

export default function Exemples() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Exemples de CV</h1>
      <p className="text-gray-700 mb-6">Inspirez-vous des meilleurs modèles, puis générez le vôtre en 2 minutes.</p>
      <Link href="/app" className="inline-flex px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">Créer mon CV</Link>
      <Script id="faq-exemples" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {"@type":"Question","name":"Les modèles sont-ils compatibles ATS ?","acceptedAnswer":{"@type":"Answer","text":"Oui, nos modèles sont conçus pour maximiser la compatibilité ATS."}},
            {"@type":"Question","name":"Puis-je les personnaliser ?","acceptedAnswer":{"@type":"Answer","text":"Oui, édition complète en ligne, impression optimisée et autosave."}}
          ]
        }) }}
      />
    </main>
  );
}


