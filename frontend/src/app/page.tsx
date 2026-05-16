import Link from "next/link";
import HomeDemo from "@/components/HomeDemo";
import ModelsCarousel from "@/components/ModelsCarousel";
import ProofQuote from "@/components/ProofQuote";
import StorySteps from "@/components/StorySteps";
import type { Metadata } from 'next';
import { cookies } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
  // Détermine la variante SEO à partir du cookie; fallback A
  try {
    const store = await cookies();
    const variant = (store.get('seo_variant')?.value || 'A').toUpperCase();
    if (variant === 'B') {
      return {
        title: "CV pro en 2 min – Belgique/France – Lisible par ATS – Dès 2 € | CVBoost",
        description: "Générez un CV qui passe les robots (ATS). Belgique et France. 2 minutes, modèles pro, dès 2 €.",
        alternates: { canonical: '/' },
        openGraph: { title: 'CV pro – Belgique/France – ATS | CVBoost', description: 'CV prêt à postuler en 2 min pour la Belgique et la France.', url: 'https://cvboost.be/', type: 'website' },
        twitter: { card: 'summary_large_image', title: 'CV pro – Belgique/France – ATS', description: 'CV prêt à postuler en 2 min.' },
        keywords: ['générateur cv belgique', 'générateur cv france', 'cv ats', 'cv rapide', 'modèle cv belgique', 'modèle cv france']
      };
    }
  } catch {}
  return {
    title: "🚀 CV parfait en 2 min – Belgique/France – Conforme ATS – Dès 2 € | CVBoost",
    description: "Belgique et France: 85 % des CV sont filtrés par les robots. Créez un CV qui passe l’ATS en 2 min. Dès 2 €.",
    alternates: { canonical: '/' },
    openGraph: { title: 'CV parfait – Belgique/France – ATS | CVBoost', description: 'Créez un CV optimisé ATS en 2 minutes pour la Belgique et la France.', url: 'https://cvboost.be/', type: 'website' },
    twitter: { card: 'summary_large_image', title: 'CV parfait – Belgique/France – ATS', description: 'CV optimisé ATS en 2 minutes.' },
    keywords: ['cv belgique', 'cv france', 'générateur cv belgique', 'générateur cv france', 'cv ats', 'europass']
  };
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
        {/* 1. Promesse (Hero) */}
        <section className="relative flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 py-32 text-center overflow-hidden">
          {/* Liquid glass background orbs */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-fuchsia-500/20 to-indigo-500/20 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-[26rem] h-[26rem] rounded-full bg-gradient-to-br from-blue-500/20 to-emerald-500/20 blur-3xl" />
              </div>
          <div className="relative z-10 max-w-3xl mx-auto px-6">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Créez un CV qui décroche des entretiens. Gratuitement. En 2 minutes.
              </h1>
            <p className="mt-4 text-base md:text-lg text-white/70 tracking-wide">25 modèles + IA GPT‑4 optimisée pour le marché belge et français.</p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/app" className="inline-flex items-center px-8 py-3 rounded-full bg-white text-slate-900 font-semibold hover:bg-gray-100 transition-colors">Créer mon CV</Link>
              <Link href="/modeles-cv-gratuits-2025" className="inline-flex items-center px-8 py-3 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/15 transition-colors">Voir les 25 modèles</Link>
            </div>
          </div>
        </section>

        {/* 2. Démonstration vivante */}
        <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="backdrop-blur-xl bg-white/60 border border-white/40 rounded-3xl shadow-sm p-8">
              <HomeDemo />
                </div>
            <div className="mt-8 text-center text-sm text-gray-500">Créer. Personnaliser. Décrocher.</div>
          </div>
        </section>

        {/* 2bis. Carrousel modèles (aperçu) */}
        <section className="py-12 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <ModelsCarousel />
          </div>
        </section>

        {/* 3. Preuves humanisées */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <ProofQuote />
              <div>
                <div className="space-y-3 text-gray-800">
                  <p className="text-lg leading-relaxed">“15 000 histoires professionnelles déjà transformées.”</p>
                  <p className="text-lg leading-relaxed">“Votre futur recruteur vous lira — 95% de compatibilité ATS.”</p>
                  <p className="text-lg leading-relaxed">“2 minutes pour changer votre carrière.”</p>
              </div>
                <div className="mt-6 flex items-center gap-3 text-xs text-gray-600">
                  <span className="px-3 py-1 rounded-full bg-gray-100">VDAB</span>
                  <span className="px-3 py-1 rounded-full bg-gray-100">FOREM</span>
                  <span className="px-3 py-1 rounded-full bg-gray-100">Actiris</span>
              </div>
            </div>
            </div>
          </div>
        </section>

        {/* Villes et Métiers Populaires (maillage interne) */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Villes populaires</h2>
                <div className="flex flex-wrap gap-2 text-sm">
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-blue-300" href="/cv-bruxelles-belgique">CV Bruxelles</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-blue-300" href="/cv-namur-belgique">CV Namur</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-blue-300" href="/cv-liege-belgique">CV Liège</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-blue-300" href="/cv-charleroi-belgique">CV Charleroi</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-blue-300" href="/cv-mons-belgique">CV Mons</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-blue-300" href="/cv-paris-france">CV Paris</Link>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Métiers populaires</h2>
                <div className="flex flex-wrap gap-2 text-sm">
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-purple-300" href="/cv-infirmier">CV Infirmier</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-purple-300" href="/cv-commercial">CV Commercial</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-purple-300" href="/cv-developpeur-web">CV Développeur Web</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-purple-300" href="/cv-etudiant">CV Étudiant</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-purple-300" href="/cv-assistant-administratif">CV Assistant Administratif</Link>
                  <Link className="px-3 py-2 rounded-lg bg-white border hover:border-purple-300" href="/cv-vendeur">CV Vendeur</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section 
          className="py-24 bg-white"
          aria-label="Fonctionnalités CVBoost Belgique"
          itemScope 
          itemType="https://schema.org/Product"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
                itemProp="name"
              >
                Pourquoi Choisir CVBoost pour Votre CV en Belgique ?
              </h2>
              <p 
                className="text-xl text-gray-600 max-w-3xl mx-auto"
                itemProp="description"
              >
                La solution IA la plus avancée pour créer des CV professionnels parfaitement adaptés au marché belge, compatible VDAB, FOREM et Actiris
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="group relative">
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden">
                  <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl filter drop-shadow-sm">🧠</span>
                  </div>
                  <h3 className="relative text-xl font-bold text-gray-900 mb-4">
                    IA GPT-4 Avancée
                  </h3>
                  <p className="relative text-gray-600 leading-relaxed">
                    Intelligence artificielle de pointe spécialement entraînée pour le marché belge.
                  </p>
                </div>
              </div>

              <div className="group relative">
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden">
                  <div className="relative w-16 h-16 bg-gradient-to-br from-red-500 to-yellow-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl filter drop-shadow-sm">🇧🇪</span>
                  </div>
                  <h3 className="relative text-xl font-bold text-gray-900 mb-4">
                    Standards Belges
                  </h3>
                  <p className="relative text-gray-600 leading-relaxed">
                    Formats CV respectant les codes professionnels belges, VDAB, FOREM, Actiris compatibles.
                  </p>
                </div>
              </div>

              <div className="group relative">
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden">
                  <div className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl filter drop-shadow-sm">⚡</span>
                  </div>
                  <h3 className="relative text-xl font-bold text-gray-900 mb-4">
                    Génération Instantanée
                  </h3>
                  <p className="relative text-gray-600 leading-relaxed">
                    CV professionnel généré en moins de 2 minutes avec optimisation ATS automatique.
                  </p>
                </div>
              </div>

              <div className="group relative">
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden">
                  <div className="relative w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl filter drop-shadow-sm">🌍</span>
                  </div>
                  <h3 className="relative text-xl font-bold text-gray-900 mb-4">
                    Trilingue FR/NL/EN
                  </h3>
                  <p className="relative text-gray-600 leading-relaxed">
                    Support complet des trois langues officielles avec adaptation culturelle régionale.
                  </p>
                </div>
              </div>

              <div className="group relative">
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden">
                  <div className="relative w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl filter drop-shadow-sm">🔒</span>
                  </div>
                  <h3 className="relative text-xl font-bold text-gray-900 mb-4">
                    Sécurité RGPD
                  </h3>
                  <p className="relative text-gray-600 leading-relaxed">
                    Protection totale des données personnelles, suppression automatique après génération.
                  </p>
                </div>
              </div>

              <div className="group relative">
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden">
                  <div className="relative w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl filter drop-shadow-sm">🎯</span>
                  </div>
                  <h3 className="relative text-xl font-bold text-gray-900 mb-4">
                    Optimisation ATS
                  </h3>
                  <p className="relative text-gray-600 leading-relaxed">
                    98% de compatibilité avec les systèmes de recrutement automatisés.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Storytelling 3 étapes */}
        <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900">Pourquoi choisir CVBoost</h2>
              <p className="mt-2 text-base text-gray-600">Un parcours simple qui met votre profil au centre.</p>
          </div>
            <StorySteps />
          </div>
        </section>

        {/* 5. Moment émotionnel + CTA final */}
        <section className="relative py-28 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 text-white text-center overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-1/3 -left-20 w-[22rem] h-[22rem] rounded-full bg-gradient-to-br from-fuchsia-500/20 to-indigo-500/20 blur-3xl" />
            <div className="absolute bottom-0 -right-10 w-[20rem] h-[20rem] rounded-full bg-gradient-to-br from-blue-500/20 to-emerald-500/20 blur-3xl" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto px-6">
            <p className="text-2xl md:text-3xl leading-relaxed mb-10 opacity-90 tracking-tight">
              “Ce n’est pas juste un CV.<br />C’est votre prochaine histoire.<br />Commencez‑la aujourd’hui.”
            </p>
            <Link href="/app" className="inline-flex items-center px-9 py-3 rounded-full bg-white text-slate-900 font-semibold hover:bg-gray-100 transition-colors">Créer mon CV</Link>
              </div>
        </section>

        {/* 6. Pavé Explorer */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="rounded-3xl border bg-white shadow-sm p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900">Explorer</h3>
                <p className="text-sm text-gray-600">Guides, modèles, générateurs spécialisés et services IA</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <Link href="/modeles-cv-gratuits-2025" className="rounded-xl border bg-white p-4 hover:border-blue-300 transition-colors">📚 Guides & Exemples</Link>
                <Link href="/modeles-cv-gratuits-2025" className="rounded-xl border bg-white p-4 hover:border-emerald-300 transition-colors">🎨 Modèles</Link>
                <Link href="/app" className="rounded-xl border bg-white p-4 hover:border-violet-300 transition-colors" prefetch={false}>🤖 Générateur IA</Link>
                <Link href="/cv-europass-belgique-gratuit" className="rounded-xl border bg-white p-4 hover:border-rose-300 transition-colors">🇪🇺 Europass</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section Pages et Ressources */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Intro bienveillante */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                🌟 Toutes nos Ressources CV Belgique
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Découvrez notre écosystème complet de ressources professionnelles spécialement conçues pour le marché belge. 
                Que vous soyez débutant ou expert, en reconversion ou en recherche active, nous avons l'outil parfait pour votre réussite professionnelle.
              </p>
              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <p className="text-lg text-gray-700 font-medium">
                  ✨ Toutes nos ressources sont <span className="text-blue-600 font-bold">en accès libre</span>, 
                  optimisées ATS et conformes aux standards belges. 
                  <br className="hidden md:block" />
                  Votre succès professionnel est notre mission.
                </p>
              </div>
            </div>

            {/* Générateurs CV Spécialisés */}
            <details className="mb-16 group rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm">
              <summary className="cursor-pointer list-none p-5 md:p-6 text-lg font-semibold text-gray-900 flex items-center justify-between">
                <span>🎯 Générateurs CV Spécialisés par Secteur</span>
                <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
              </summary>
              <div className="px-4 md:px-6 pb-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Générateur Principal */}
                <Link href="/app" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-blue-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-blue-500 to-purple-500 text-white px-3 py-1 rounded-bl-lg text-sm font-semibold">
                      #1 Belgique
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🚀</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Générateur CV Gratuit Belgique</h4>
                    <p className="text-gray-600 text-sm mb-4">Le générateur #1 en Belgique. 98% taux ATS, 94% entretiens obtenus. Surpasse tous les concurrents gratuitement.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Accès libre</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">98% ATS</span>
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">IA GPT-4</span>
                    </div>
                  </div>
                </Link>

                {/* CV Maker Pro */}
                <Link href="/app" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-purple-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">💼</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Maker Professionnel</h4>
                    <p className="text-gray-600 text-sm mb-4">Interface avancée pour cadres et dirigeants. Templates premium et optimisation executives.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">Premium</span>
                      <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded text-xs">Executives</span>
                    </div>
                  </div>
                </Link>

                {/* CV IT */}
                <Link href="/cv-developpeur-web" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-green-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">💻</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Informatique IT</h4>
                    <p className="text-gray-600 text-sm mb-4">Spécialisé développeurs, DevOps, Data Scientists. Optimisé startups belges et multinationales tech.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">Tech</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">DevOps</span>
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">Data</span>
                    </div>
                  </div>
                </Link>

                {/* CV Santé */}
                <Link href="/cv-infirmier" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-red-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🏥</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Secteur Santé</h4>
                    <p className="text-gray-600 text-sm mb-4">Médecins, infirmiers, pharmaciens. Conforme INAMI, optimisé hôpitaux et cliniques belges.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs">Santé</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">INAMI</span>
                    </div>
                  </div>
                </Link>

                {/* CV Bruxelles */}
                <Link href="/cv-bruxelles-belgique" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-yellow-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🇧🇪</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Emploi Bruxelles</h4>
                    <p className="text-gray-600 text-sm mb-4">Spécialisé marché Brussels-Capital. Institutions européennes, multinationales, startups.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded text-xs">Bruxelles</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">UE</span>
                    </div>
                  </div>
                </Link>

                {/* CV ATS */}
                <Link href="/app" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-indigo-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Optimisation ATS</h4>
                    <p className="text-gray-600 text-sm mb-4">Maximisez votre passage des filtres ATS. Analyse des mots-clés et structure optimale.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded text-xs">ATS</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">98% Taux</span>
                    </div>
                  </div>
                </Link>

                {/* Gratis CV Maker België (NL-BE) */}
                <Link href="/app" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-orange-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-500 to-red-500 text-white px-3 py-1 rounded-bl-lg text-sm font-semibold">
                      NL-BE
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🇳🇱</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Gratis CV Maker België</h4>
                    <p className="text-gray-600 text-sm mb-4">Nederlandse CV generator speciaal voor de Belgische arbeidsmarkt. VDAB-geoptimaliseerd.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-xs">Nederlands</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">VDAB</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Gratis</span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            </details>

            {/* Formats CV Spécialisés */}
            <details className="mb-16 group rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm">
              <summary className="cursor-pointer list-none p-5 md:p-6 text-lg font-semibold text-gray-900 flex items-center justify-between">
                <span>📋 Formats CV Européens et Spécialisés</span>
                <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
              </summary>
              <div className="px-4 md:px-6 pb-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-blue-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🇪🇺</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Europass Belgique</h4>
                    <p className="text-gray-600 text-sm mb-4">Format officiel UE. Parfait pour institutions européennes et mobilité internationale.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Europass</span>
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">UE Officiel</span>
                    </div>
                  </div>
                </Link>

                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-orange-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🇳🇱</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Europass CV België (NL)</h4>
                    <p className="text-gray-600 text-sm mb-4">Version néerlandaise pour la Flandre. Optimisé VDAB et marché flamand.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-xs">Nederlands</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">VDAB</span>
                    </div>
                  </div>
                </Link>

                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-green-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🇬🇧</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Europass CV Belgium (EN)</h4>
                    <p className="text-gray-600 text-sm mb-4">English version for international companies and expats in Belgium.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">English</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Expats</span>
                    </div>
                  </div>
                </Link>

                {/* CV Sjablonen België 2025 (NL-BE) */}
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-orange-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">📋</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Sjablonen België 2025</h4>
                    <p className="text-gray-600 text-sm mb-4">Moderne CV templates specifiek ontworpen voor de Belgische markt en ATS-systemen.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-xs">Sjablonen</span>
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">2025</span>
                    </div>
                  </div>
                </Link>

                {/* Modèles CV Gratuits 2025 (FR-BE) */}
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-purple-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🎨</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Modèles CV Gratuits 2025</h4>
                    <p className="text-gray-600 text-sm mb-4">Collection complète de templates CV professionnels gratuits, optimisés pour tous secteurs.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">Templates</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">Gratuits</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">2025</span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            </details>

            {/* Guides et Ressources Experts */}
            <details className="mb-16 group rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm">
              <summary className="cursor-pointer list-none p-5 md:p-6 text-lg font-semibold text-gray-900 flex items-center justify-between">
                <span>📚 Guides Experts et Ressources Avancées</span>
                <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
              </summary>
              <div className="px-4 md:px-6 pb-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-purple-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-500 to-pink-500 text-white px-3 py-1 rounded-bl-lg text-sm font-semibold">
                      Guide Expert
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">📖</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Guide CV Belgique 2024</h4>
                    <p className="text-gray-600 text-sm mb-4">Guide complet avec analyse des 240,000 postes disponibles et métiers en tension.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">240k Jobs</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Statbel 2024</span>
                    </div>
                  </div>
                </Link>

                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-red-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🔥</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Métiers en Tension 2024</h4>
                    <p className="text-gray-600 text-sm mb-4">Analyse complète des métiers en pénurie avec salaires et opportunités par région.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs">Pénuries</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">Opportunités</span>
                    </div>
                  </div>
                </Link>

                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-blue-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🤝</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Aide Candidature Emploi</h4>
                    <p className="text-gray-600 text-sm mb-4">Conseils experts pour lettres de motivation, entretiens et stratégie de recherche.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Conseils</span>
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">Entretiens</span>
                    </div>
                  </div>
                </Link>

                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-cyan-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">💡</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Aide CV en Ligne</h4>
                    <p className="text-gray-600 text-sm mb-4">Support personnalisé et conseils pour optimiser votre CV selon votre profil.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-cyan-100 text-cyan-600 px-2 py-1 rounded text-xs">Support</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">Personnalisé</span>
                    </div>
                  </div>
                </Link>

                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-emerald-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🎓</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Formations Rapides Emploi</h4>
                    <p className="text-gray-600 text-sm mb-4">Formations accélérées pour reconversion et montée en compétences rapide.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-emerald-100 text-emerald-600 px-2 py-1 rounded text-xs">Formation</span>
                      <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded text-xs">Rapide</span>
                    </div>
                  </div>
                </Link>

                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-violet-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🔄</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Reconversion Pro IA</h4>
                    <p className="text-gray-600 text-sm mb-4">Accompagnement IA pour changement de carrière et transition professionnelle.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-violet-100 text-violet-600 px-2 py-1 rounded text-xs">Reconversion</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">IA</span>
                    </div>
                  </div>
                </Link>

                {/* CV Hulp Online België (NL-BE) */}
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-orange-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🤝</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Hulp Online België</h4>
                    <p className="text-gray-600 text-sm mb-4">Persoonlijke begeleiding bij het opstellen van je CV. Expert tips en coaching.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-xs">Hulp</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Coaching</span>
                    </div>
                  </div>
                </Link>

                {/* CV Voorbeelden België 2025 (NL-BE) */}
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-teal-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">📄</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Voorbeelden België 2025</h4>
                    <p className="text-gray-600 text-sm mb-4">Uitgebreide collectie van succesvolle CV voorbeelden per sector en functieniveau.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-teal-100 text-teal-600 px-2 py-1 rounded text-xs">Voorbeelden</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">Per Sector</span>
                    </div>
                  </div>
                </Link>

                {/* CV Maken Tips België (NL-BE) */}
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-emerald-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">💡</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">CV Maken Tips België</h4>
                    <p className="text-gray-600 text-sm mb-4">Complete gids met professionele tips voor het maken van een perfect CV in België.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-emerald-100 text-emerald-600 px-2 py-1 rounded text-xs">Tips</span>
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">Expert Gids</span>
                    </div>
                  </div>
                </Link>

                {/* Comment Faire CV Parfait 2025 (FR-BE) */}
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-rose-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-rose-500 to-pink-500 text-white px-3 py-1 rounded-bl-lg text-sm font-semibold">
                      Guide Complet
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Comment Faire CV Parfait 2025</h4>
                    <p className="text-gray-600 text-sm mb-4">Méthode étape par étape pour créer un CV parfait qui passe tous les filtres.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-rose-100 text-rose-600 px-2 py-1 rounded text-xs">Méthode</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">Étape par Étape</span>
                    </div>
                  </div>
                </Link>

                {/* Exemples CV Belgique Gratuits (FR-BE) */}
                <Link href="/exemples" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-violet-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">📚</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Exemples CV Belgique Gratuits</h4>
                    <p className="text-gray-600 text-sm mb-4">Bibliothèque complète d'exemples de CV gratuits adaptés au marché belge par secteur.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-violet-100 text-violet-600 px-2 py-1 rounded text-xs">Exemples</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">Gratuits</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Par Secteur</span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            </details>

            {/* Services IA et Outils Avancés */}
            <details className="mb-16 group rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm">
              <summary className="cursor-pointer list-none p-5 md:p-6 text-lg font-semibold text-gray-900 flex items-center justify-between">
                <span>🤖 Services IA et Outils Avancés</span>
                <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
              </summary>
              <div className="px-4 md:px-6 pb-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                
                <Link href="/app" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-pink-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-pink-500 to-purple-500 text-white px-3 py-1 rounded-bl-lg text-sm font-semibold">
                      IA GPT-4
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">✉️</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Lettre Motivation IA</h4>
                    <p className="text-gray-600 text-sm mb-4">Génération automatique de lettres de motivation personnalisées avec IA GPT-4 avancée.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-pink-100 text-pink-600 px-2 py-1 rounded text-xs">IA GPT-4</span>
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs">Automatique</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">Personnalisé</span>
                    </div>
                  </div>
                </Link>

                <Link href="/app" className="group">
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-indigo-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl">🇫🇷</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Générateur CV France</h4>
                    <p className="text-gray-600 text-sm mb-4">Version adaptée au marché français pour les frontaliers et candidats France.</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded text-xs">France</span>
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">Frontaliers</span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            </details>

            {/* Support et Pages Légales */}
            <details className="mb-8 group rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm">
              <summary className="cursor-pointer list-none p-5 md:p-6 text-lg font-semibold text-gray-900 flex items-center justify-between">
                <span>📞 Support et Informations Légales</span>
                <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
              </summary>
              <div className="px-4 md:px-6 pb-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <Link href="/contact" className="group">
                  <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group-hover:border-blue-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <span className="text-sm">📞</span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 mb-2">Contact</h4>
                    <p className="text-xs text-gray-600">Support client et assistance</p>
                  </div>
                </Link>

                <Link href="/politique-confidentialite" className="group">
                  <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group-hover:border-green-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <span className="text-sm">🔒</span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 mb-2">Confidentialité</h4>
                    <p className="text-xs text-gray-600">Protection des données</p>
                  </div>
                </Link>

                <Link href="/mentions-legales" className="group">
                  <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group-hover:border-gray-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-500 to-slate-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <span className="text-sm">📋</span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 mb-2">Mentions Légales</h4>
                    <p className="text-xs text-gray-600">Informations légales</p>
                  </div>
                </Link>

                <Link href="/rgpd" className="group">
                  <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group-hover:border-purple-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <span className="text-sm">🛡️</span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 mb-2">RGPD</h4>
                    <p className="text-xs text-gray-600">Conformité européenne</p>
                  </div>
                </Link>
              </div>
            </div>
            </details>

            {/* FAQ Apple-like (compatible Featured Snippets) */}
            <div className="mb-24">
              <div className="text-center mb-10">
                <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900">Foire aux questions</h3>
                <p className="mt-2 text-base text-gray-600">Création de CV en Belgique/France et services CVBoost</p>
              </div>
              
              <div className="max-w-4xl mx-auto space-y-4">
                
                {/* FAQ 1 - Recherche principale */}
                <details className="group backdrop-blur-xl bg-white/70 border border-white/50 rounded-2xl shadow-sm overflow-hidden">
                  <summary className="list-none cursor-pointer p-6 md:p-7 text-lg md:text-xl font-semibold text-gray-900 flex items-center justify-between">
                    <span>Comment créer un CV gratuit en Belgique avec CVBoost ?</span>
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <div className="px-6 md:px-7 pb-6 md:pb-7 text-gray-700 leading-relaxed text-sm md:text-base">
                      <p className="mb-3">
                        <strong>CVBoost permet de créer un CV professionnel gratuit en 3 étapes simples :</strong>
                      </p>
                    <ol className="list-decimal ml-6 space-y-2 marker:text-gray-900">
                        <li><strong>Uploadez votre CV existant</strong> ou saisissez vos informations manuellement</li>
                        <li><strong>Choisissez votre métier cible</strong> parmi plus de 500 postes analysés en Belgique</li>
                        <li><strong>Générez instantanément</strong> votre CV optimisé avec notre IA GPT-4 spécialisée</li>
                      </ol>
                    <p className="mt-3 text-xs md:text-sm text-blue-600 font-medium">
                        ✅ <strong>Compatible VDAB, FOREM, Actiris</strong> | ✅ <strong>95% taux réussite ATS</strong> | ✅ <strong>Format Europass 2024 officiel</strong>
                      </p>
                    </div>
                </details>

                {/* FAQ 2 - ATS et optimisation */}
                <details className="group backdrop-blur-xl bg-white/70 border border-white/50 rounded-2xl shadow-sm overflow-hidden">
                  <summary className="list-none cursor-pointer p-6 md:p-7 text-lg md:text-xl font-semibold text-gray-900 flex items-center justify-between">
                    <span>CVBoost est-il vraiment compatible avec les systèmes ATS en Belgique ?</span>
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <div className="px-6 md:px-7 pb-6 md:pb-7 text-gray-700 leading-relaxed text-sm md:text-base">
                      <p className="mb-3">
                        <strong>Oui, CVBoost garantit 95% de compatibilité ATS</strong> grâce à son optimisation automatique :
                      </p>
                      <ul className="list-disc ml-6 space-y-2 marker:text-gray-900">
                        <li><strong>Mots-clés sectoriels</strong> : Analyse IA des 240,000 offres d'emploi belges 2024</li>
                        <li><strong>Format optimisé</strong> : Structure parfaitement lisible par tous les ATS (Workday, SAP, etc.)</li>
                        <li><strong>Métadonnées précises</strong> : Balises invisibles pour meilleur parsing automatique</li>
                        <li><strong>Tests continus</strong> : Validation sur 50+ plateformes de recrutement belges</li>
                      </ul>
                      <p className="mt-3 text-xs md:text-sm bg-green-50 text-green-700 p-3 rounded-lg">
                        <strong>Résultat :</strong> 3x plus de chances d'être contacté par les recruteurs versus CV traditionnel
                      </p>
                    </div>
                </details>

                {/* FAQ 3 - Europass et formats */}
                <details className="group backdrop-blur-xl bg-white/70 border border-white/50 rounded-2xl shadow-sm overflow-hidden">
                  <summary className="list-none cursor-pointer p-6 md:p-7 text-lg md:text-xl font-semibold text-gray-900 flex items-center justify-between">
                    <span>Peut-on créer un CV Europass officiel 2024 avec CVBoost ?</span>
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <div className="px-6 md:px-7 pb-6 md:pb-7 text-gray-700 leading-relaxed text-sm md:text-base">
                      <p className="mb-3">
                        <strong>CVBoost propose le format Europass officiel 2024</strong> certifié CEDEFOP :
                      </p>
                      <ul className="list-disc ml-6 space-y-2 marker:text-gray-900">
                        <li><strong>Conformité 100%</strong> : Respect strict des standards européens CEDEFOP 2024</li>
                        <li><strong>Multilingue</strong> : Génération en français, néerlandais, anglais avec adaptation culturelle</li>
                        <li><strong>Niveaux CECRL</strong> : Conversion automatique des niveaux de langues (A1-C2)</li>
                        <li><strong>Reconnaissance UE</strong> : Valable dans tous les pays de l'Union Européenne</li>
                      </ul>
                      <div className="mt-3 bg-blue-50 p-3 rounded-lg">
                        <p className="text-xs md:text-sm text-blue-700">
                          <strong>Bonus :</strong> Export simultané en 3 formats (PDF, Word, JSON) pour candidatures multiples
                        </p>
                      </div>
                    </div>
                </details>

                {/* FAQ 4 - Métiers en tension */}
                <details className="group backdrop-blur-xl bg-white/70 border border-white/50 rounded-2xl shadow-sm overflow-hidden">
                  <summary className="list-none cursor-pointer p-6 md:p-7 text-lg md:text-xl font-semibold text-gray-900 flex items-center justify-between">
                    <span>CVBoost aide-t-il pour les métiers en tension en Belgique ?</span>
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <div className="px-6 md:px-7 pb-6 md:pb-7 text-gray-700 leading-relaxed text-sm md:text-base">
                      <p className="mb-3">
                        <strong>CVBoost analyse en temps réel les métiers en pénurie</strong> selon les données officielles :
                      </p>
                      <div className="grid md:grid-cols-2 gap-4 mb-2">
                        <div className="bg-red-50 p-4 rounded-lg">
                          <div className="font-bold text-red-700 mb-2">🔥 Secteurs Critiques 2024</div>
                          <ul className="text-sm space-y-1">
                            <li>• Santé : <strong>25% pénurie</strong></li>
                            <li>• IT/Tech : <strong>20% croissance</strong></li>
                            <li>• Construction : <strong>18% manque</strong></li>
                            <li>• Ingénierie : <strong>15% déficit</strong></li>
                          </ul>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg">
                          <div className="font-bold text-green-700 mb-2">💰 Avantages Candidats</div>
                          <ul className="text-sm space-y-1">
                            <li>• Salaires augmentés 10-20%</li>
                            <li>• Négociation facilitée</li>
                            <li>• Formations financées</li>
                            <li>• Évolution accélérée</li>
                          </ul>
                        </div>
                      </div>
                      <p className="text-xs md:text-sm text-gray-600">
                        <strong>Sources :</strong> Statbel, VDAB, FOREM, Actiris - Mise à jour mensuelle
                      </p>
                    </div>
                </details>

                {/* FAQ 5 - Reconversion et IA */}
                <details className="group backdrop-blur-xl bg-white/70 border border-white/50 rounded-2xl shadow-sm overflow-hidden">
                  <summary className="list-none cursor-pointer p-6 md:p-7 text-lg md:text-xl font-semibold text-gray-900 flex items-center justify-between">
                    <span>Comment CVBoost accompagne-t-il la reconversion professionnelle ?</span>
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <div className="px-6 md:px-7 pb-6 md:pb-7 text-gray-700 leading-relaxed text-sm md:text-base">
                      <p className="mb-3">
                        <strong>CVBoost propose un accompagnement IA complet pour la reconversion :</strong>
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-start">
                          <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold mr-3 mt-1">1</span>
                          <div>
                            <div className="font-bold">Analyse de profil personnalisée</div>
                            <p className="text-sm text-gray-600">Identification des compétences transférables et potentiels cachés</p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-[10px] font-bold mr-3 mt-1">2</span>
                          <div>
                            <div className="font-bold">Suggestions métiers ciblées</div>
                            <p className="text-sm text-gray-600">Recommandations basées sur 15,000+ parcours analysés en Belgique</p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <span className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-[10px] font-bold mr-3 mt-1">3</span>
                          <div>
                            <div className="font-bold">Plan formation personnalisé</div>
                            <p className="text-sm text-gray-600">Roadmap avec organismes partenaires VDAB/FOREM et financement CPF</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 bg-orange-50 p-3 rounded-lg text-xs md:text-sm">
                        <strong>Taux de réussite reconversion :</strong> 78% placement dans les 6 mois (vs 45% moyenne nationale)
                      </div>
                    </div>
                </details>

                {/* FAQ 6 - Sécurité et RGPD */}
                <details className="group backdrop-blur-xl bg-white/70 border border-white/50 rounded-2xl shadow-sm overflow-hidden">
                  <summary className="list-none cursor-pointer p-6 md:p-7 text-lg md:text-xl font-semibold text-gray-900 flex items-center justify-between">
                    <span>CVBoost respecte-t-il la confidentialité et le RGPD ?</span>
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <div className="px-6 md:px-7 pb-6 md:pb-7 text-gray-700 leading-relaxed text-sm md:text-base">
                      <p className="mb-3">
                        <strong>CVBoost garantit une protection maximale des données personnelles :</strong>
                      </p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <div className="font-bold text-green-600 mb-2">🔒 Sécurité Technique</div>
                          <ul className="text-sm space-y-1">
                            <li>• Chiffrement SSL 256-bit</li>
                            <li>• Serveurs européens (Luxembourg)</li>
                            <li>• Suppression auto après 24h</li>
                            <li>• Aucune revente de données</li>
                          </ul>
                        </div>
                        <div>
                          <div className="font-bold text-blue-600 mb-2">⚖️ Conformité Légale</div>
                          <ul className="text-sm space-y-1">
                            <li>• RGPD compliant 100%</li>
                            <li>• DPO certifié désigné</li>
                            <li>• Droit à l'oubli garanti</li>
                            <li>• Audits sécurité trimestriels</li>
                          </ul>
                        </div>
                      </div>
                      <div className="mt-3 bg-green-50 p-3 rounded-lg text-xs md:text-sm text-green-700">
                        <strong>Certification :</strong> Agréé par la Commission de la Protection de la Vie Privée (Belgique)
                      </div>
                    </div>
                </details>
              </div>
            </div>

            {/* Call-to-Action Final */}
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  🚀 Prêt à créer votre CV parfait ?
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  Avec plus de 20 ressources spécialisées, CVBoost vous accompagne à chaque étape de votre parcours professionnel.
                </p>
                <Link 
                  href="/app"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <span>✨ Commencer Maintenant - Sans engagement</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
  );
} 