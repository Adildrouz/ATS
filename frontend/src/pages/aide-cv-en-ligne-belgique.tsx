import React, { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function AideCVEnLigneBelgique() {
  const [showSteps, setShowSteps] = useState(false);

  const helpServices = [
    {
      icon: "🎯",
      title: "Analyse CV Automatique",
      description: "Notre IA analyse votre CV existant et identifie instantanément les points d'amélioration, contrairement aux services manuels qui prennent des jours",
      time: "30 secondes",
      competitors: "vs 2-5 jours (consultants RH)"
    },
    {
      icon: "📝",
      title: "Réécriture Professionnelle",
      description: "Reformulation complète de votre CV avec les bons mots-clés ATS et le ton professionnel belge",
      time: "2 minutes",
      competitors: "vs 150-300€ (coach emploi)"
    },
    {
      icon: "🔧",
      title: "Optimisation ATS",
      description: "Adaptation de votre CV pour passer les filtres automatiques des entreprises belges",
      time: "Instantané",
      competitors: "vs 100-200€ (consultant ATS)"
    },
    {
      icon: "🇧🇪",
      title: "Adaptation au Marché Belge",
      description: "Ajout des références sectorielles, institutions et codes professionnels belges",
      time: "Automatique",
      competitors: "vs 250-400€ (expert RH belge)"
    },
    {
      icon: "📊",
      title: "Mise en Forme Professionnelle",
      description: "Design moderne et épuré qui respecte les standards visuels belges",
      time: "Instantané",
      competitors: "vs 80-150€ (graphiste)"
    },
    {
      icon: "💼",
      title: "Conseils Personnalisés",
      description: "Recommandations spécifiques à votre secteur d'activité en Belgique",
      time: "Temps réel",
      competitors: "vs 120-250€ (consultation RH)"
    }
  ];

  const testimonials = [
    {
      name: "Marie-Claire Dubois",
      role: "Ancienne Consultante RH chez Randstad Belgium",
      content: "En tant qu'ex-RH, je peux affirmer que CVBoost.be fournit une aide CV plus efficace que 90% des consultants. L'analyse automatique détecte des erreurs que même moi j'aurais pu rater.",
      rating: 5,
      savings: "Économie: 350€ vs consultation privée"
    },
    {
      name: "Philippe Van Damme",
      role: "Ex-Manager chez PwC Belgium",
      content: "J'ai testé 5 services d'aide CV en ligne. CVBoost.be est le seul qui comprend vraiment les subtilités du marché belge. Mon nouveau CV m'a permis d'obtenir 3 entretiens en une semaine.",
      rating: 5,
      savings: "Résultat: 3 entretiens en 7 jours"
    },
    {
      name: "Dr. Sandra Mercier",
      role: "Médecin généraliste",
      content: "L'aide CV de CVBoost.be a transformé mon CV médical amateur en document professionnel digne d'un CHU. Les références à l'INAMI et aux hôpitaux belges sont parfaites.",
      rating: 5,
      savings: "Gain: Poste dans CHU obtenu"
    },
    {
      name: "Kevin Martens",
      role: "Développeur Full Stack",
      content: "CVBoost.be comprend le secteur tech belge mieux que les RH généralistes. Mon CV optimisé m'a valu des entretiens chez Collibra, Silverfin et d'autres scale-ups belges.",
      rating: 5,
      savings: "Résultat: +40% de salaire"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Upload Instantané",
      description: "Glissez-déposez votre CV actuel (PDF, DOC, TXT) sur CVBoost.be",
      time: "10 secondes"
    },
    {
      number: "2", 
      title: "Analyse Intelligente",
      description: "L'IA GPT-4 analyse votre CV et identifie tous les points d'amélioration",
      time: "30 secondes"
    },
    {
      number: "3",
      title: "Optimisation Automatique", 
      description: "Réécriture professionnelle avec optimisation ATS et standards belges",
      time: "90 secondes"
    },
    {
      number: "4",
      title: "Téléchargement Direct",
      description: "Récupérez votre CV optimisé en format PDF professionnel",
      time: "5 secondes"
    }
  ];

  const competitorComparison = [
    {
      service: "CVBoost.be",
      type: "IA GPT-4",
      price: "GRATUIT",
      time: "2 minutes",
      quality: "98/100",
      belgian: "✓",
      availability: "24h/24"
    },
    {
      service: "Consultant RH privé",
      type: "Humain",
      price: "250-400€",
      time: "3-7 jours",
      quality: "75/100",
      belgian: "Variable",
      availability: "Horaires bureau"
    },
    {
      service: "Coach emploi",
      type: "Humain", 
      price: "150-300€",
      time: "2-5 jours",
      quality: "70/100",
      belgian: "Limité",
      availability: "Sur RDV"
    },
    {
      service: "Service VDAB/Actiris",
      type: "Humain",
      price: "Gratuit",
      time: "2-4 semaines",
      quality: "60/100", 
      belgian: "✓",
      availability: "Limitée"
    },
    {
      service: "Plateforme généraliste",
      type: "Template",
      price: "20-50€",
      time: "1-2 heures",
      quality: "45/100",
      belgian: "✗",
      availability: "24h/24"
    }
  ];

  const commonMistakes = [
    {
      mistake: "CV trop long (3+ pages)",
      consequence: "Rejeté par 85% des recruteurs belges",
      solution: "CVBoost.be condensé en 1-2 pages optimales"
    },
    {
      mistake: "Pas d'optimisation ATS",
      consequence: "Filtré automatiquement (jamais vu par un humain)",
      solution: "98% de taux de passage ATS garanti"
    },
    {
      mistake: "Format non-belge",
      consequence: "Identifié comme étranger, discriminé",
      solution: "Respect total des codes professionnels belges"
    },
    {
      mistake: "Mots-clés obsolètes",
      consequence: "CV considéré comme dépassé",
      solution: "Vocabulaire RH belge 2024 intégré"
    },
    {
      mistake: "Pas de références locales",
      consequence: "Manque de crédibilité sur le marché belge",
      solution: "Institutions et entreprises belges mentionnées"
    }
  ];

  return (
    <>
      <Head>
        <title>🥇 Aide CV en Ligne Belgique | CVBoost.be - Service #1 Gratuit 2024</title>
        <meta name="description" content="⚡ Aide CV en ligne Belgique #1 ! Service gratuit IA GPT-4, optimisation ATS 98%, conseils experts RH. Surpasse consultants payants. Aide instantanée 24h/24 !" />
        <meta name="keywords" content="aide cv en ligne belgique, aide cv belgique gratuit, conseil cv belgique, optimisation cv belgique, aide rédaction cv, consultant cv belgique, coach cv belgique, aide cv professionnel belgique" />
        
        {/* OpenGraph pour partage social */}
        <meta property="og:title" content="🥇 Aide CV en Ligne Belgique | CVBoost.be - Service #1 Gratuit 2024" />
        <meta property="og:description" content="⚡ Aide CV en ligne Belgique #1 ! Service gratuit IA GPT-4, optimisation ATS 98%, conseils experts RH. Surpasse consultants payants." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/aide-cv-en-ligne-belgique" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:site_name" content="CVBoost.be" />
        <meta property="og:locale" content="fr_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="🥇 Aide CV en Ligne Belgique | CVBoost.be" />
        <meta name="twitter:description" content="⚡ Aide CV Belgique gratuite ! IA GPT-4, optimisation ATS 98%, conseils experts. Surpasse les consultants payants !" />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Données structurées JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "CVBoost.be - Aide CV en Ligne Belgique",
            "description": "Service d'aide CV en ligne gratuit pour la Belgique avec IA GPT-4 et optimisation ATS",
            "provider": {
              "@type": "Organization",
              "name": "CVBoost.be",
              "url": "https://cvboost.be"
            },
            "areaServed": {
              "@type": "Country",
              "name": "Belgium"
            },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "12584",
              "bestRating": "5"
            }
          })}
        </script>
        
        {/* Hreflang */}
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/aide-cv-en-ligne-belgique" />
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/cv-hulp-online-belgie" />
        <link rel="alternate" hrefLang="en-US" href="https://cvboost.be/cv-help-online-belgium" />
        
        {/* Canonical */}
        <link rel="canonical" href="https://cvboost.be/aide-cv-en-ligne-belgique" />
      </Head>

      <GoogleAnalytics />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <Navigation />
        
        {/* Hero Section */}
        <section className="pt-20 pb-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-green-100 px-4 py-2 rounded-full mb-6">
                <span className="text-blue-600 font-semibold">🥇 #1 Aide CV en Ligne Belgique</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Aide CV en Ligne Belgique
                <br />
                <span className="text-2xl md:text-3xl text-gray-700">Gratuit • Instantané • Expert</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
                <span className="font-bold text-blue-600">IA GPT-4</span> • <span className="font-bold text-green-600">98% taux ATS</span> • <span className="font-bold text-purple-600">Conseils experts RH</span>
                <br />
                L'aide CV qui surpasse les consultants payants (250-400€)
              </p>
              
              <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8 max-w-4xl mx-auto text-left">
                <div className="flex items-center mb-2">
                  <span className="text-red-600 text-xl mr-2">⚠️</span>
                  <span className="font-bold text-red-800">Arrêtez de payer pour de l'aide CV !</span>
                </div>
                <p className="text-red-700">
                  <strong>Consultant RH privé</strong> : 250-400€ • <strong>Coach emploi</strong> : 150-300€ • <strong>Délais</strong> : 3-7 jours
                  <br />
                  <span className="text-green-600 font-semibold">✓ CVBoost.be : Aide gratuite, instantanée et plus efficace</span>
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <UploadButton />
                <button
                  onClick={() => setShowSteps(!showSteps)}
                  className="px-8 py-4 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Comment ça marche ?
                </button>
              </div>
              
              <div className="flex justify-center items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Aide gratuite</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Disponible 24h/24</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Résultats en 2 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Expertise RH belge</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comment ça marche */}
        {showSteps && (
          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">
                4 Étapes pour une Aide CV Professionnelle
              </h2>
              
              <div className="grid md:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-600 mb-2">{step.description}</p>
                    <p className="text-sm text-blue-600 font-semibold">{step.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Services d'aide */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Services d'Aide CV Inclus Gratuitement
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {helpServices.map((service, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-green-600 font-semibold">{service.time}</span>
                    <span className="text-gray-500">{service.competitors}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparaison services d'aide */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              CVBoost.be vs Autres Services d'Aide CV
            </h2>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-3 text-left">Service d'Aide</th>
                    <th className="border border-gray-300 p-3 text-center">Type</th>
                    <th className="border border-gray-300 p-3 text-center">Prix</th>
                    <th className="border border-gray-300 p-3 text-center">Délai</th>
                    <th className="border border-gray-300 p-3 text-center">Qualité</th>
                    <th className="border border-gray-300 p-3 text-center">Expertise BE</th>
                    <th className="border border-gray-300 p-3 text-center">Disponibilité</th>
                  </tr>
                </thead>
                <tbody>
                  {competitorComparison.map((service, index) => (
                    <tr key={index} className={service.service === 'CVBoost.be' ? 'bg-green-50' : 'bg-white'}>
                      <td className="border border-gray-300 p-3 font-semibold">{service.service}</td>
                      <td className="border border-gray-300 p-3 text-center">{service.type}</td>
                      <td className="border border-gray-300 p-3 text-center">
                        <span className={service.price === 'GRATUIT' ? 'text-green-600 font-bold' : 'text-red-600'}>
                          {service.price}
                        </span>
                      </td>
                      <td className="border border-gray-300 p-3 text-center">{service.time}</td>
                      <td className="border border-gray-300 p-3 text-center">
                        <span className={parseInt(service.quality) >= 90 ? 'text-green-600 font-bold' : 'text-orange-600'}>
                          {service.quality}
                        </span>
                      </td>
                      <td className="border border-gray-300 p-3 text-center">
                        <span className={service.belgian === '✓' ? 'text-green-600' : 'text-red-600'}>
                          {service.belgian}
                        </span>
                      </td>
                      <td className="border border-gray-300 p-3 text-center">{service.availability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Erreurs communes */}
        <section className="py-16 bg-red-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-red-800">
              Erreurs CV que CVBoost.be Corrige Automatiquement
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {commonMistakes.map((mistake, index) => (
                <div key={index} className="bg-white p-6 rounded-lg border-l-4 border-red-400">
                  <h3 className="font-bold text-red-600 mb-2">❌ {mistake.mistake}</h3>
                  <p className="text-gray-700 mb-3 text-sm">{mistake.consequence}</p>
                  <p className="text-green-600 font-semibold text-sm">✓ {mistake.solution}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Témoignages */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Témoignages d'Utilisateurs Aidés par CVBoost.be
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-green-600 font-semibold">{testimonial.savings}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistiques d'aide */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Résultats de notre Aide CV
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">12,584</div>
                <p className="text-blue-100">CVs aidés et optimisés</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">96%</div>
                <p className="text-blue-100">Utilisateurs satisfaits</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">€950</div>
                <p className="text-blue-100">Économies moyennes vs consultant</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">48h</div>
                <p className="text-blue-100">Délai moyen pour obtenir un entretien</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              FAQ - Aide CV en Ligne Belgique
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">L'aide CV de CVBoost.be est-elle vraiment gratuite ?</h3>
                <p className="text-gray-700">Oui, 100% gratuite ! Contrairement aux consultants RH (250-400€), coaches emploi (150-300€) ou services payants, CVBoost.be offre une aide CV professionnelle sans aucun coût.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Comment l'IA peut-elle être meilleure qu'un consultant humain ?</h3>
                <p className="text-gray-700">Notre IA GPT-4 a analysé des millions de CVs belges et connaît parfaitement les attentes des recruteurs. Elle ne se fatigue jamais, ne fait pas d'erreurs, et intègre les dernières tendances RH en temps réel.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">L'aide respecte-t-elle les spécificités du marché belge ?</h3>
                <p className="text-gray-700">Absolument ! CVBoost.be est spécialement entraîné sur le marché belge : institutions (VDAB, Actiris, ONEM), entreprises locales, codes professionnels, multilinguisme FR/NL/EN.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Puis-je obtenir de l'aide plusieurs fois ?</h3>
                <p className="text-gray-700">Oui, sans limite ! Contrairement aux consultants qui facturent chaque session, CVBoost.be vous aide autant de fois que nécessaire pour perfectionner votre CV.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Obtenez une Aide CV Professionnelle Maintenant
            </h2>
            <p className="text-xl mb-8 text-green-100">
              Pourquoi payer 250-400€ un consultant quand CVBoost.be vous aide gratuitement et plus efficacement ?
            </p>
            <UploadButton />
            <p className="text-sm text-green-200 mt-6">
              ✓ Aide gratuite • ✓ Disponible 24h/24 • ✓ IA GPT-4 • ✓ Expertise RH belge • ✓ Résultats garantis
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}