import type { Metadata } from 'next';
import Link from 'next/link';
import CVVideoClient from './CVVideoClient';

export const metadata: Metadata = {
  title: 'CV Vidéo: Script IA et Conseils Tournage (Smartphone) | CVBoost',
  description: "Générez un script de CV vidéo professionnel à partir de l'offre et de votre CV. Conseils lumière, audio, cadrage, tenue. Coût IA minimal.",
  alternates: { canonical: '/cv-video' },
};

export default function CVVideoPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Apple-like */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">🎥 Studio CV Vidéo</h1>
          <p className="mt-3 text-lg md:text-xl text-gray-700">Mettez un visage sur votre candidature.</p>
          <p className="mt-1 text-gray-600">En 60–90 secondes, racontez votre histoire, montrez votre énergie et décrochez l’entretien.</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/" className="inline-flex px-5 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-black">← Accueil</Link>
            <Link href="/app" className="inline-flex px-5 py-3 rounded-xl bg-gray-100 text-gray-900 font-semibold hover:bg-gray-200">Générateur CV</Link>
          </div>
        </div>
      </section>

      <CVVideoClient />

      {/* 1-2-3 Apple-like */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="rounded-2xl border bg-white p-6">
              <div className="text-sm font-semibold text-gray-900 mb-1">1. Vous parlez. L’IA prépare la scène.</div>
              <p className="text-gray-700 text-sm">Collez votre offre et votre CV. Notre IA analyse vos points forts et écrit un script fluide, calibré pour ce poste précis.</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <div className="text-sm font-semibold text-gray-900 mb-1">2. Vous filmez. En toute simplicité.</div>
              <p className="text-gray-700 text-sm">Lumière, cadrage, son : suivez notre check‑list de tournage pensée pour un rendu net avec un simple smartphone.</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <div className="text-sm font-semibold text-gray-900 mb-1">3. Vous envoyez. L’impact est immédiat.</div>
              <p className="text-gray-700 text-sm">Votre vidéo capte l’attention, humanise votre profil et vous distingue à compétences égales.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Ce que vous obtenez</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border bg-gradient-to-br from-blue-50 to-white p-6">
              <div className="text-2xl mb-2">🧠</div>
              <div className="font-semibold mb-1">Aligné au poste</div>
              <p className="text-sm text-gray-700">Le script reprend les mots‑clés du poste pour une pertinence immédiate côté recruteur.</p>
            </div>
            <div className="rounded-2xl border bg-gradient-to-br from-emerald-50 to-white p-6">
              <div className="text-2xl mb-2">🎥</div>
              <div className="font-semibold mb-1">Tournage facilité</div>
              <p className="text-sm text-gray-700">Conseils lumière, audio, cadre, tenue et décor pour un rendu net et crédible.</p>
            </div>
            <div className="rounded-2xl border bg-gradient-to-br from-purple-50 to-white p-6">
              <div className="text-2xl mb-2">⏱️</div>
              <div className="font-semibold mb-1">Rapide & économique</div>
              <p className="text-sm text-gray-700">Coût IA minimal, génération en quelques secondes, prêt à enregistrer.</p>
            </div>
            <div className="rounded-2xl border bg-gradient-to-br from-orange-50 to-white p-6">
              <div className="text-2xl mb-2">💬</div>
              <div className="font-semibold mb-1">Téléprompteur fluide</div>
              <p className="text-sm text-gray-700">350–600 mots, débit naturel.</p>
            </div>
            <div className="rounded-2xl border bg-gradient-to-br from-pink-50 to-white p-6">
              <div className="text-2xl mb-2">📱</div>
              <div className="font-semibold mb-1">100% smartphone</div>
              <p className="text-sm text-gray-700">Pas de matériel pro requis.</p>
            </div>
            <div className="rounded-2xl border bg-gradient-to-br from-slate-50 to-white p-6">
              <div className="text-2xl mb-2">🔒</div>
              <div className="font-semibold mb-1">Confidentialité garantie</div>
              <p className="text-sm text-gray-700">Rien n’est stocké : tout reste sur votre appareil.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Comment ça marche ?</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border bg-white p-6">
              <div className="text-sm font-semibold text-blue-600 mb-1">Étape 1</div>
              <div className="font-bold text-gray-900 mb-1">Collez l’offre & votre CV</div>
              <p className="text-sm text-gray-700">Nous extrayons les éléments clés (intitulé, compétences, secteur) pour guider le script.</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <div className="text-sm font-semibold text-blue-600 mb-1">Étape 2</div>
              <div className="font-bold text-gray-900 mb-1">Générez le script & conseils</div>
              <p className="text-sm text-gray-700">Vous obtenez un téléprompteur lisible + check‑list tournage (lumière, audio, plans).</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <div className="text-sm font-semibold text-blue-600 mb-1">Étape 3</div>
              <div className="font-bold text-gray-900 mb-1">Enregistrez & envoyez</div>
              <p className="text-sm text-gray-700">Filmez en 60–90s, hébergez (Drive/YouTube non répertorié) et joignez le lien à vos candidatures.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Ressources & maillage interne</h3>
            <p className="text-gray-600 mt-2">Complétez votre démarche avec nos pages clés.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <a href="/app" className="rounded-xl border bg-white p-4 hover:border-blue-300 transition-colors">🚀 Générateur de CV (ATS)</a>
            <a href="/modeles-cv-gratuits-2025" className="rounded-xl border bg-white p-4 hover:border-emerald-300 transition-colors">🎨 25 Modèles CV Gratuits</a>
            <a href="/conseils-candidature" className="rounded-xl border bg-white p-4 hover:border-violet-300 transition-colors">📘 10 Conseils Candidature</a>
            <a href="/referencement" className="rounded-xl border bg-white p-4 hover:border-slate-300 transition-colors">🧭 Toutes les pages SEO</a>
            <a href="/cv-bruxelles-belgique" className="rounded-xl border bg-white p-4 hover:border-yellow-300 transition-colors">🇧🇪 CV Bruxelles</a>
            <a href="/cv-lyon-france" className="rounded-xl border bg-white p-4 hover:border-pink-300 transition-colors">🇫🇷 CV Lyon</a>
          </div>
        </div>
      </section>
    </main>
  );
}


