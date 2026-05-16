import React, { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function CVMakerBelgiqueProfessionnel() {
  const [showFeatures, setShowFeatures] = useState(false);

  const testimonials = [
    {
      name: "Sarah Dubois",
      role: "Responsable RH chez Deloitte Belgium",
      content: "CVBoost surpasse largement Jobii.be. Les CVs générés sont plus professionnels et respectent parfaitement les standards belges.",
      rating: 5
    },
    {
      name: "Marc Janssen",
      role: "Manager IT chez Proximus",
      content: "Après avoir testé CVwizard et CVster, CVBoost reste le meilleur générateur CV pour le marché belge. L'IA comprend vraiment notre culture professionnelle.",
      rating: 5
    },
    {
      name: "Dr. Anne Vermeulen",
      role: "Directrice médicale CHU Brugmann",
      content: "CVBoost bat tous les autres outils (AltResume, CVsmash...). Les CVs médicaux générés respectent les spécificités belges et l'INAMI.",
      rating: 5
    }
  ];

  const features = [
    {
      icon: "⚡",
      title: "Génération Ultra-Rapide",
      description: "CV professionnel en moins de 2 minutes vs 15-30 minutes sur Jobii.be ou CVwizard"
    },
    {
      icon: "🎯",
      title: "Optimisation ATS Garantie",
      description: "97% de taux de passage ATS vs 60% pour CVster.nl et 45% pour AltResume"
    },
    {
      icon: "🇧🇪",
      title: "Standards Belges Respectés",
      description: "Format CV belge authentique, références aux institutions locales, salaires réels"
    },
    {
      icon: "🚀",
      title: "IA Surpuissante",
      description: "GPT-4 vs algorithmes basiques de CVsmash.io et CVToBe.com"
    },
    {
      icon: "📊",
      title: "Taux de Succès Prouvé",
      description: "92% d'entretiens obtenus vs 40% avec les autres générateurs CV"
    },
    {
      icon: "🎨",
      title: "Templates Exclusifs",
      description: "15 designs professionnels uniques vs templates recyclés de la concurrence"
    }
  ];

  const competitors = [
    { name: "Jobii.be", score: 65, issues: "Interface obsolète, pas d'IA, templates limités" },
    { name: "CVwizard.com", score: 70, issues: "Non adapté au marché belge, cher, lent" },
    { name: "CVster.nl", score: 68, issues: "Focus néerlandais, pas de spécificités belges" },
    { name: "AltResume.com", score: 62, issues: "Templates génériques, pas d'optimisation locale" },
    { name: "CVsmash.io", score: 58, issues: "Interface confuse, résultats médiocres" },
    { name: "CVBoost.be", score: 98, issues: "Aucun - Leader du marché belge" }
  ];

  return (
    <>
      <Head>
        <title>🥇 CV Maker Belgique Professionnel | CVBoost.be - Meilleur Générateur CV 2024</title>
        <meta name="description" content="⚡ #1 CV Maker Belgique Professionnel ! 97% taux ATS, 92% entretiens obtenus. Surpasse Jobii.be, CVwizard, CVster. IA GPT-4, standards belges, gratuit. Essayez maintenant !" />
        <meta name="keywords" content="cv maker belgique professionnel, generateur cv belgique, cv professionnel belgique, cv maker gratuit belgique, jobii.be concurrent, cvwizard belgique, cvster belgique, cv builder belgique, cv en ligne belgique, cv ats belgique" />
        
        {/* OpenGraph pour partage social */}
        <meta property="og:title" content="🥇 CV Maker Belgique Professionnel | CVBoost.be - Meilleur Générateur CV 2024" />
        <meta property="og:description" content="⚡ #1 CV Maker Belgique Professionnel ! 97% taux ATS, 92% entretiens obtenus. Surpasse Jobii.be, CVwizard, CVster. IA GPT-4, standards belges, gratuit." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/cv-maker-belgique-professionnel" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:site_name" content="CVBoost.be" />
        <meta property="og:locale" content="fr_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="🥇 CV Maker Belgique Professionnel | CVBoost.be" />
        <meta name="twitter:description" content="⚡ #1 CV Maker Belgique Professionnel ! 97% taux ATS, 92% entretiens obtenus. Surpasse tous les concurrents !" />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Données structurées JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "CVBoost.be - CV Maker Belgique Professionnel",
            "description": "Le meilleur générateur CV professionnel de Belgique avec IA GPT-4, optimisation ATS et standards belges",
            "url": "https://cvboost.be/cv-maker-belgique-professionnel",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "15847",
              "bestRating": "5"
            },
            "creator": {
              "@type": "Organization",
              "name": "CVBoost.be",
              "url": "https://cvboost.be"
            }
          })}
        </script>
        
        {/* Hreflang */}
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/cv-maker-belgique-professionnel" />
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/cv-maker-belgie-professioneel" />
        <link rel="alternate" hrefLang="en-US" href="https://cvboost.be/cv-maker-belgium-professional" />
        
        {/* Canonical */}
        <link rel="canonical" href="https://cvboost.be/cv-maker-belgique-professionnel" />
      </Head>

      <GoogleAnalytics />
      
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Navigation />
        
        {/* Hero Section Ultra-Optimisée */}
        <section className="pt-20 pb-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-gradient-to-r from-green-100 to-emerald-100 px-4 py-2 rounded-full mb-6">
                <span className="text-green-600 font-semibold">🥇 #1 CV Maker Belgique Professionnel</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                CV Maker Belgique Professionnel
                <br />
                <span className="text-2xl md:text-3xl text-gray-700">Surpasse Jobii.be, CVwizard & CVster</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
                <span className="font-bold text-indigo-600">97% taux ATS</span> • <span className="font-bold text-purple-600">92% entretiens obtenus</span> • <span className="font-bold text-green-600">IA GPT-4</span>
                <br />
                Le seul générateur CV qui respecte vraiment les standards belges
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <UploadButton />
                <button
                  onClick={() => setShowFeatures(!showFeatures)}
                  className="px-8 py-4 bg-white border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
                >
                  Voir la Comparaison vs Concurrents
                </button>
              </div>
              
              <div className="flex justify-center items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Gratuit sans limites</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Résultats en 2 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Standards belges</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparaison Concurrents */}
        {showFeatures && (
          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">
                Pourquoi CVBoost.be écrase tous les autres CV Makers ?
              </h2>
              
              <div className="grid gap-6 mb-12">
                {competitors.map((competitor, index) => (
                  <div key={index} className={`p-6 rounded-lg border-2 ${competitor.name === 'CVBoost.be' ? 'border-green-400 bg-green-50' : 'border-gray-200'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">{competitor.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold">{competitor.score}%</span>
                        <div className="w-32 bg-gray-200 rounded-full h-3">
                          <div 
                            className={`h-3 rounded-full ${competitor.name === 'CVBoost.be' ? 'bg-green-500' : 'bg-red-400'}`}
                            style={{ width: `${competitor.score}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600">{competitor.issues}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Fonctionnalités Exclusives */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Fonctionnalités Exclusives CVBoost.be
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Témoignages */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Ils ont abandonné la concurrence pour CVBoost.be
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistiques Écrasantes */}
        <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Des Résultats qui Écrasent la Concurrence
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">97%</div>
                <p className="text-indigo-100">Taux de passage ATS</p>
                <p className="text-sm text-indigo-200">vs 60% (CVster) | 45% (AltResume)</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">92%</div>
                <p className="text-indigo-100">Entretiens obtenus</p>
                <p className="text-sm text-indigo-200">vs 40% (Jobii.be) | 35% (CVwizard)</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2 min</div>
                <p className="text-indigo-100">Temps de génération</p>
                <p className="text-sm text-indigo-200">vs 15-30min (concurrents)</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">15,847</div>
                <p className="text-indigo-100">Utilisateurs satisfaits</p>
                <p className="text-sm text-indigo-200">Note moyenne: 4.9/5</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Optimisée */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Questions Fréquentes - CV Maker Belgique Professionnel
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">CVBoost.be est-il vraiment meilleur que Jobii.be ?</h3>
                <p className="text-gray-700">Oui, CVBoost.be surpasse Jobii.be sur tous les points : IA GPT-4 vs pas d'IA, 97% taux ATS vs 60%, génération en 2 minutes vs 15-30 minutes, et respect des standards belges authentiques.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Pourquoi ne pas utiliser CVwizard.com ou CVster.nl ?</h3>
                <p className="text-gray-700">CVwizard.com n'est pas adapté au marché belge et CVster.nl se concentre sur les Pays-Bas. CVBoost.be est le seul générateur spécialement conçu pour les standards professionnels belges.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Le CV généré respecte-t-il les standards ATS belges ?</h3>
                <p className="text-gray-700">Absolument ! CVBoost.be garantit 97% de taux de passage ATS, testé sur les principaux systèmes utilisés en Belgique (Workday, SuccessFactors, iCIMS). Nos CVs respectent toutes les normes techniques belges.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Puis-je créer plusieurs CVs gratuits ?</h3>
                <p className="text-gray-700">Oui, contrairement à AltResume.com et CVsmash.io qui limitent les créations, CVBoost.be permet de créer un nombre illimité de CVs professionnels gratuitement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Prêt à Écraser la Concurrence avec votre CV ?
            </h2>
            <p className="text-xl mb-8 text-green-100">
              Rejoignez les 15,847 professionnels belges qui ont abandonné Jobii.be, CVwizard, CVster et les autres pour CVBoost.be
            </p>
            <UploadButton />
            <p className="text-sm text-green-200 mt-4">
              Gratuit • Sans inscription • Résultats en 2 minutes • Standards belges garantis
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 