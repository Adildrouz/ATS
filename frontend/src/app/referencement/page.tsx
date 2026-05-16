import Link from 'next/link';
import type { Metadata } from 'next';
import { loadVilles, loadMetiers } from '@/lib/seoData';

export const metadata: Metadata = {
  title: 'Référencement — Toutes les pages SEO | CVBoost',
  description: 'Accédez à toutes les pages SEO (villes et métiers) de CVBoost sous forme de cartes, avec liens directs vers le générateur et les modèles.',
  alternates: { canonical: '/referencement' },
};

export default function Referencement() {
  const villes = loadVilles();
  const metiers = loadMetiers();
  const all = [
    ...villes.map(v => ({ href: `/${v.slug}`, title: `CV ${v.ville}`, subtitle: v.pays, type: 'Ville' })),
    ...metiers.map(m => ({ href: `/${m.slug}`, title: `CV ${m.metier}`, subtitle: 'Métier', type: 'Métier' })),
  ];

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Référencement</h1>
          <p className="text-white/80">Toutes les pages SEO listées par cartes (villes et métiers)</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="px-5 py-2 rounded-lg bg-white text-slate-900 font-semibold hover:bg-gray-100">🏠 Accueil</Link>
            <Link href="/app" className="px-5 py-2 rounded-lg bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100">🚀 Générateur</Link>
            <Link href="/modeles-cv-gratuits-2025" className="px-5 py-2 rounded-lg bg-gray-100 text-gray-800 font-semibold hover:bg-gray-200">🎨 Modèles (25)</Link>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {all.map((item, idx) => (
              <Link key={idx} href={item.href} className="block rounded-xl border bg-white p-5 hover:shadow-lg transition-shadow">
                <div className="text-xs text-gray-500 mb-1">{item.type}</div>
                <div className="text-lg font-bold text-gray-900 mb-1">{item.title}</div>
                <div className="text-sm text-gray-600 mb-3">{item.subtitle}</div>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded bg-purple-50 text-purple-700 text-xs">SEO</span>
                  <span className="px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs">ATS</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


