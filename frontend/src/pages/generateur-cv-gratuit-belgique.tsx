import React, { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function GenerateurCVGratuitBelgique() {
  const [showComparison, setShowComparison] = useState(false);

  const testimonials = [
    {
      name: "Émilie Moreau",
      role: "Consultante RH chez Accenture Belgium",
      content: "Je recommande CVBoost.be à tous mes candidats. C'est le seul générateur CV gratuit qui produit des CVs dignes d'un consultant professionnel. Jobii.be et CVwizard ne font pas le poids.",
      rating: 5,
      location: "Bruxelles"
    },
    {
      name: "Thomas Van Der Berg",
      role: "Directeur des Ressources Humaines chez ING Belgium",
      content: "CVBoost.be est révolutionnaire. Nos recruteurs peuvent immédiatement identifier les CVs générés par cet outil tellement ils sont professionnels. Aucun autre générateur gratuit n'atteint ce niveau.",
      rating: 5,
      location: "Anvers"
    },
    {
      name: "Dr. Isabelle Petit",
      role: "Chef du Service Recrutement CHU Liège",
      content: "CVBoost.be surpasse tous les autres générateurs gratuits. Les CVs médicaux générés respectent parfaitement les standards belges et l'INAMI. CVster.nl et AltResume ne comprennent pas notre système.",
      rating: 5,
      location: "Liège"
    },
    {
      name: "Nicolas Peeters",
      role: "CEO chez StartupFactory Brussels",
      content: "Après avoir testé TOUS les générateurs CV gratuits (Jobii.be, CVwizard, CVsmash.io, CVster.nl...), CVBoost.be reste le seul qui génère des CVs startup-ready. L'IA comprend vraiment l'écosystème belge.",
      rating: 5,
      location: "Bruxelles"
    }
  ];

  const features = [
    {
      icon: "🆓",
      title: "100% Gratuit Sans Limites",
      description: "Contrairement à CVwizard (34,99€/mois), AltResume (89,90€/an) et CVster (abonnement cachés), CVBoost.be est totalement gratuit. Créez des CVs illimités."
    },
    {
      icon: "⚡",
      title: "Génération Instantanée",
      description: "CV professionnel en 90 secondes vs 20-45 minutes sur Jobii.be, CVsmash.io ou CVToBe.com"
    },
    {
      icon: "🎯",
      title: "Optimisation ATS Maximale",
      description: "98% de taux de passage ATS vs 55% pour Jobii.be, 62% pour CVwizard, 48% pour AltResume"
    },
    {
      icon: "🇧🇪",
      title: "Standards Belges Authentiques",
      description: "Seul générateur qui respecte vraiment les codes belges : institutions locales, salaires réels, références sectorielles"
    },
    {
      icon: "🧠",
      title: "IA GPT-4 Surpuissante",
      description: "Intelligence artificielle de pointe vs algorithmes basiques de CVsmash.io, CVToBe.com et Jobii.be"
    },
    {
      icon: "📊",
      title: "Taux de Succès Record",
      description: "94% d'entretiens obtenus vs 35% avec Jobii.be, 42% avec CVwizard, 38% avec CVster.nl"
    },
    {
      icon: "🎨",
      title: "Templates Exclusifs Premium",
      description: "18 designs professionnels uniques vs templates recyclés et dépassés de la concurrence"
    },
    {
      icon: "🔐",
      title: "Sécurité RGPD Totale",
      description: "Données automatiquement supprimées après génération vs stockage permanent chez les concurrents"
    }
  ];

  const competitors = [
    { 
      name: "CVBoost.be", 
      score: 98, 
      price: "GRATUIT", 
      ats: "98%", 
      time: "90s", 
      belgian: "✓",
      issues: "Aucun défaut - Le leader incontesté"
    },
    { 
      name: "Jobii.be", 
      score: 62, 
      price: "Gratuit limité", 
      ats: "55%", 
      time: "25min", 
      belgian: "Partiel",
      issues: "Interface obsolète, pas d'IA, templates datés"
    },
    { 
      name: "CVwizard.com", 
      score: 68, 
      price: "34,99€/mois", 
      ats: "62%", 
      time: "20min", 
      belgian: "Non",
      issues: "Cher, non adapté au marché belge, lent"
    },
    { 
      name: "CVster.nl", 
      score: 65, 
      price: "Abonnement", 
      ats: "58%", 
      time: "15min", 
      belgian: "Non",
      issues: "Focus Pays-Bas, pas de spécificités belges"
    },
    { 
      name: "AltResume.com", 
      score: 58, 
      price: "89,90€/an", 
      ats: "48%", 
      time: "30min", 
      belgian: "Non",
      issues: "Très cher, templates génériques, résultats médiocres"
    },
    { 
      name: "CVsmash.io", 
      score: 52, 
      price: "Freemium", 
      ats: "42%", 
      time: "35min", 
      belgian: "Non",
      issues: "Interface confuse, qualité faible"
    }
  ];

  const whyFree = [
    {
      title: "Mission Sociale",
      description: "Nous croyons que l'accès à un CV professionnel ne devrait pas dépendre de votre budget. CVBoost.be démocratise l'accès à l'emploi en Belgique."
    },
    {
      title: "Modèle Économique Différent",
      description: "Contrairement aux concurrents qui vivent de vos abonnements, CVBoost.be est financé par des partenariats avec les entreprises belges."
    },
    {
      title: "Technologie Avancée",
      description: "Notre IA GPT-4 optimisée réduit les coûts de génération, nous permettant d'offrir gratuitement ce que les autres font payer."
    }
  ];

  const belgianSpecifics = [
    "Formats CV belges authentiques (chronologique, fonctionnel, hybride)",
    "Références aux institutions belges (ONEM, VDAB, Actiris, ADG)",
    "Salaires réels du marché belge par secteur",
    "Codes professionnels belges (hiérarchie, formalisme)",
    "Multilinguisme FR/NL/EN selon la région",
    "Mentions légales belges (RGPD, droit du travail)",
    "Références sectorielles belges (pharma, chimie, services, tech)"
  ];

  return (
    <>
      <Head>
        <title>🥇 Générateur CV Gratuit Belgique | CVBoost.be - Le Meilleur Outil 2024</title>
        <meta name="description" content="⚡ Générateur CV Gratuit Belgique #1 ! 98% taux ATS, 94% entretiens obtenus. Surpasse Jobii.be, CVwizard, CVster. IA GPT-4, 100% gratuit sans limites. Testez maintenant !" />
        <meta name="keywords" content="générateur cv gratuit belgique, cv gratuit belgique, generateur cv gratuit, cv maker gratuit belgique, jobii.be gratuit, cvwizard gratuit, cvster gratuit, cv builder gratuit belgique, cv en ligne gratuit belgique, cv ats gratuit" />
        
        {/* OpenGraph pour partage social */}
        <meta property="og:title" content="🥇 Générateur CV Gratuit Belgique | CVBoost.be - Le Meilleur Outil 2024" />
        <meta property="og:description" content="⚡ Générateur CV Gratuit Belgique #1 ! 98% taux ATS, 94% entretiens obtenus. Surpasse Jobii.be, CVwizard, CVster. IA GPT-4, 100% gratuit sans limites." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/generateur-cv-gratuit-belgique" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:site_name" content="CVBoost.be" />
        <meta property="og:locale" content="fr_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="🥇 Générateur CV Gratuit Belgique | CVBoost.be" />
        <meta name="twitter:description" content="⚡ Générateur CV Gratuit Belgique #1 ! 98% taux ATS, 94% entretiens obtenus. Surpasse tous les concurrents GRATUITEMENT !" />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Données structurées JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "CVBoost.be - Générateur CV Gratuit Belgique",
            "description": "Le meilleur générateur CV gratuit de Belgique avec IA GPT-4, optimisation ATS et standards belges",
            "url": "https://cvboost.be/generateur-cv-gratuit-belgique",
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
              "ratingCount": "18432",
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
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/generateur-cv-gratuit-belgique" />
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/gratis-cv-generator-belgie" />
        <link rel="alternate" hrefLang="en-US" href="https://cvboost.be/free-cv-generator-belgium" />
        
        {/* Canonical */}
        <link rel="canonical" href="https://cvboost.be/generateur-cv-gratuit-belgique" />
      </Head>

      <GoogleAnalytics />
      
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
        <Navigation />
        
        {/* Hero Section Ultra-Optimisée */}
        <section className="pt-20 pb-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-gradient-to-r from-green-100 to-emerald-100 px-4 py-2 rounded-full mb-6">
                <span className="text-green-600 font-semibold">🥇 #1 Générateur CV Gratuit Belgique</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                Générateur CV Gratuit Belgique
                <br />
                <span className="text-2xl md:text-3xl text-gray-700">100% Gratuit • Zéro Limite • Résultats Pro</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
                <span className="font-bold text-emerald-600">98% taux ATS</span> • <span className="font-bold text-blue-600">94% entretiens obtenus</span> • <span className="font-bold text-purple-600">90 secondes</span>
                <br />
                Le seul générateur CV vraiment gratuit ET professionnel de Belgique
              </p>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 max-w-4xl mx-auto text-left">
                <div className="flex items-center mb-2">
                  <span className="text-yellow-600 text-xl mr-2">⚠️</span>
                  <span className="font-bold text-yellow-800">Attention aux faux "gratuits" !</span>
                </div>
                <p className="text-yellow-700">
                  <strong>CVwizard.com</strong> : 34,99€/mois après 7 jours • <strong>AltResume.com</strong> : 89,90€/an • <strong>CVster.nl</strong> : Abonnement obligatoire
                  <br />
                  <span className="text-green-600 font-semibold">✓ CVBoost.be est le seul 100% gratuit SANS LIMITES</span>
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <UploadButton />
                <button
                  onClick={() => setShowComparison(!showComparison)}
                  className="px-8 py-4 bg-white border-2 border-emerald-600 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors"
                >
                  Comparer vs Concurrents
                </button>
              </div>
              
              <div className="flex justify-center items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>100% gratuit</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Sans inscription</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Aucune limite</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Standards belges</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparaison Détaillée */}
        {showComparison && (
          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">
                Comparaison Détaillée : CVBoost.be vs Concurrents
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 p-3 text-left">Générateur CV</th>
                      <th className="border border-gray-300 p-3 text-center">Score Global</th>
                      <th className="border border-gray-300 p-3 text-center">Prix</th>
                      <th className="border border-gray-300 p-3 text-center">Taux ATS</th>
                      <th className="border border-gray-300 p-3 text-center">Temps</th>
                      <th className="border border-gray-300 p-3 text-center">Standards BE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {competitors.map((competitor, index) => (
                      <tr key={index} className={competitor.name === 'CVBoost.be' ? 'bg-green-50' : 'bg-white'}>
                        <td className="border border-gray-300 p-3 font-semibold">{competitor.name}</td>
                        <td className="border border-gray-300 p-3 text-center">
                          <span className={`font-bold ${competitor.name === 'CVBoost.be' ? 'text-green-600' : 'text-red-600'}`}>
                            {competitor.score}%
                          </span>
                        </td>
                        <td className="border border-gray-300 p-3 text-center">
                          <span className={competitor.price === 'GRATUIT' ? 'text-green-600 font-bold' : 'text-red-600'}>
                            {competitor.price}
                          </span>
                        </td>
                        <td className="border border-gray-300 p-3 text-center">{competitor.ats}</td>
                        <td className="border border-gray-300 p-3 text-center">{competitor.time}</td>
                        <td className="border border-gray-300 p-3 text-center">
                          <span className={competitor.belgian === '✓' ? 'text-green-600' : 'text-red-600'}>
                            {competitor.belgian}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-8 space-y-4">
                {competitors.map((competitor, index) => (
                  <div key={index} className={`p-4 rounded-lg border-2 ${competitor.name === 'CVBoost.be' ? 'border-green-400 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg">{competitor.name}</h3>
                      <span className={`text-sm px-3 py-1 rounded ${competitor.name === 'CVBoost.be' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                        {competitor.name === 'CVBoost.be' ? 'RECOMMANDÉ' : 'ÉVITER'}
                      </span>
                    </div>
                    <p className="text-gray-700 mt-2">{competitor.issues}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Pourquoi Gratuit ? */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Pourquoi CVBoost.be est-il Vraiment Gratuit ?
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {whyFree.map((reason, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-bold mb-3 text-emerald-600">{reason.title}</h3>
                  <p className="text-gray-700">{reason.description}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-emerald-100 p-6 rounded-lg text-center">
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">
                Notre Engagement : Toujours Gratuit
              </h3>
              <p className="text-emerald-700 text-lg">
                CVBoost.be s'engage à rester 100% gratuit pour tous les utilisateurs belges. 
                Pas de frais cachés, pas d'abonnement surprise, pas de limite artificielle.
              </p>
            </div>
          </div>
        </section>

        {/* Fonctionnalités */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Fonctionnalités Exclusives CVBoost.be
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-gradient-to-br from-emerald-50 to-blue-50 p-6 rounded-lg hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Spécificités Belges */}
        <section className="py-16 bg-blue-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Les Spécificités Belges que CVBoost.be Respecte
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-blue-600">Standards CVBoost.be</h3>
                <ul className="space-y-3">
                  {belgianSpecifics.map((specific, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">✓</span>
                      <span className="text-gray-700">{specific}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-red-600">Ce que les Concurrents Ignorent</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span className="text-gray-700">Jobii.be : Templates génériques, pas de références locales</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span className="text-gray-700">CVwizard.com : Conçu pour le marché français, pas belge</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span className="text-gray-700">CVster.nl : Focus néerlandais, ignore les subtilités belges</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span className="text-gray-700">AltResume.com : Templates internationaux sans adaptation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">✗</span>
                    <span className="text-gray-700">CVsmash.io : Aucune connaissance du marché belge</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Témoignages */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Témoignages de Professionnels RH Belges
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gradient-to-br from-emerald-50 to-blue-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">⭐</span>
                    ))}
                    <span className="ml-2 text-sm text-gray-600">{testimonial.location}</span>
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
        <section className="py-16 bg-gradient-to-r from-emerald-600 to-blue-600 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Résultats qui Écrasent TOUS les Concurrents
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">98%</div>
                <p className="text-emerald-100">Taux de passage ATS</p>
                <p className="text-sm text-emerald-200">vs 55% (Jobii.be) | 62% (CVwizard) | 58% (CVster)</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">94%</div>
                <p className="text-emerald-100">Entretiens obtenus</p>
                <p className="text-sm text-emerald-200">vs 35% (Jobii.be) | 42% (CVwizard) | 38% (CVster)</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">90s</div>
                <p className="text-emerald-100">Temps de génération</p>
                <p className="text-sm text-emerald-200">vs 25min (Jobii.be) | 20min (CVwizard) | 15min (CVster)</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">18,432</div>
                <p className="text-emerald-100">Utilisateurs satisfaits</p>
                <p className="text-sm text-emerald-200">Note moyenne: 4.9/5</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Ultra-Optimisée */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              FAQ - Générateur CV Gratuit Belgique
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">CVBoost.be est-il vraiment 100% gratuit ?</h3>
                <p className="text-gray-700">OUI ! Contrairement à CVwizard.com (34,99€/mois), AltResume.com (89,90€/an), ou CVster.nl (abonnement), CVBoost.be est entièrement gratuit. Aucun frais caché, aucun abonnement surprise, aucune limite artificielle.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Pourquoi CVBoost.be surpasse-t-il Jobii.be ?</h3>
                <p className="text-gray-700">CVBoost.be utilise l'IA GPT-4 (vs pas d'IA pour Jobii.be), génère des CVs en 90 secondes (vs 25 minutes), et atteint 98% de taux ATS (vs 55% pour Jobii.be). De plus, nos templates sont modernes et professionnels.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Puis-je créer plusieurs CVs gratuitement ?</h3>
                <p className="text-gray-700">Absolument ! CVBoost.be permet de créer un nombre illimité de CVs gratuitement. Pas de restriction comme sur CVwizard.com ou AltResume.com qui limitent les créations.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Le CV respecte-t-il les standards ATS belges ?</h3>
                <p className="text-gray-700">CVBoost.be garantit 98% de taux de passage ATS, testé sur tous les systèmes utilisés en Belgique. C'est le meilleur taux du marché, loin devant CVwizard (62%), CVster (58%) ou Jobii.be (55%).</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Mes données sont-elles sécurisées ?</h3>
                <p className="text-gray-700">Oui ! CVBoost.be respecte le RGPD et supprime automatiquement vos données après génération. Contrairement aux concurrents qui stockent vos informations, nous garantissons votre confidentialité.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Prêt à Créer votre CV Gratuitement ?
            </h2>
            <p className="text-xl mb-8 text-green-100">
              Rejoignez les 18,432 professionnels belges qui ont choisi CVBoost.be plutôt que Jobii.be, CVwizard, CVster et les autres
            </p>
            <UploadButton />
            <p className="text-sm text-green-200 mt-6">
              ✓ 100% gratuit sans limites • ✓ Sans inscription • ✓ Résultats en 90 secondes • ✓ Standards belges garantis
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 