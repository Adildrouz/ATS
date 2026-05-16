import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function CVEmploiBruxelles() {
  return (
    <>
      <Head>
        {/* SEO géographique Bruxelles */}
        <title>CV Emploi Bruxelles 2024 | Offres d'Emploi Région Bruxelles-Capitale</title>
        <meta name="description" content="Créez votre CV pour trouver un emploi à Bruxelles. IA spécialisée marché bruxellois, institutions européennes, secteur public. Actiris compatible." />
        <meta name="keywords" content="cv bruxelles, emploi bruxelles, job bruxelles, cv région bruxelles capitale, institutions européennes, actiris, bruxelles formation" />
        
        {/* Schema.org géographique */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "CV Emploi Bruxelles 2024",
            "description": "Générateur CV spécialisé pour trouver un emploi à Bruxelles et en Région Bruxelles-Capitale. IA adaptée aux institutions européennes et secteur public.",
            "url": "https://cvboost.be/cv-emploi-bruxelles",
            "mainEntity": {
              "@type": "Service",
              "name": "CVBoost Bruxelles",
              "description": "Service CV pour professionnels cherchant un emploi à Bruxelles",
              "provider": {
                "@type": "Organization",
                "name": "CVBoost by Coden"
              },
              "areaServed": {
                "@type": "City",
                "name": "Brussels",
                "addressRegion": "Brussels-Capital Region",
                "addressCountry": "BE"
              },
              "audience": {
                "@type": "Audience",
                "audienceType": "Job Seekers in Brussels"
              }
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 50.8503396,
              "longitude": 4.3517103
            }
          })}
        </script>
        
        {/* Liens alternatifs géographiques */}
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/cv-emploi-bruxelles" />
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/cv-werk-brussel" />
        <link rel="alternate" hrefLang="en-US" href="https://cvboost.be/cv-jobs-brussels" />
        <link rel="canonical" href="https://cvboost.be/cv-emploi-bruxelles" />
        
        {/* Open Graph */}
        <meta property="og:title" content="CV Emploi Bruxelles 2024 | Offres d'Emploi Région Bruxelles-Capitale" />
        <meta property="og:description" content="Créez votre CV pour trouver un emploi à Bruxelles. IA spécialisée marché bruxellois, institutions européennes, secteur public. Actiris compatible." />
        <meta property="og:url" content="https://cvboost.be/cv-emploi-bruxelles" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_BE" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                CVBoost
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/cv-europass-belgique-gratuit" className="text-gray-600 hover:text-blue-600">
                  Europass
                </Link>
                <Link href="/cv-secteur-sante-belgique" className="text-gray-600 hover:text-blue-600">
                  Secteur Santé
                </Link>
                <Link href="/cv-informatique-it-belgique" className="text-gray-600 hover:text-blue-600">
                  Secteur IT
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              🏛️ CV Emploi Bruxelles 2024
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Créez votre CV parfait pour décrocher un emploi à Bruxelles et en Région Bruxelles-Capitale. 
              IA spécialisée marché bruxellois, institutions européennes, secteur public.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/" 
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Créer mon CV Bruxelles
              </Link>
              <Link 
                href="/cv-europass-belgique-gratuit" 
                className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Format Europass UE
              </Link>
            </div>
          </div>
        </section>

        {/* Spécificités Marché Bruxelles */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🎯 Spécificités du Marché de l'Emploi Bruxellois
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
                <h3 className="text-xl font-bold text-blue-800 mb-4">🇪🇺 Institutions Européennes</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Commission Européenne</li>
                  <li>• Conseil de l'UE</li>
                  <li>• Parlement Européen</li>
                  <li>• Comité des Régions</li>
                  <li>• Représentations permanentes</li>
                  <li>• Lobbying & Affaires européennes</li>
                </ul>
                <div className="mt-4 text-sm text-blue-600 font-semibold">
                  📋 Exigences: Europass obligatoire, multilinguisme
                </div>
              </div>
              
              <div className="bg-green-50 rounded-lg p-6 border border-green-100">
                <h3 className="text-xl font-bold text-green-800 mb-4">🏢 Secteur Public</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Région Bruxelles-Capitale</li>
                  <li>• Communes bruxelloises</li>
                  <li>• STIB/MIVB (Transport)</li>
                  <li>• Actiris (Emploi)</li>
                  <li>• Bruxelles Formation</li>
                  <li>• Organismes para-publics</li>
                </ul>
                <div className="mt-4 text-sm text-green-600 font-semibold">
                  📋 Exigences: Bilinguisme FR/NL, concours publics
                </div>
              </div>
              
              <div className="bg-purple-50 rounded-lg p-6 border border-purple-100">
                <h3 className="text-xl font-bold text-purple-800 mb-4">🏦 Secteur Privé</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Banques & Finances</li>
                  <li>• Consultants & Cabinets</li>
                  <li>• Multinationales</li>
                  <li>• Startups tech</li>
                  <li>• Associations internationales</li>
                  <li>• Secteur immobilier</li>
                </ul>
                <div className="mt-4 text-sm text-purple-600 font-semibold">
                  📋 Exigences: Anglais, flexibilité, réseau
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quartiers & Employeurs */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🗺️ Quartiers d'Affaires & Principaux Employeurs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🏛️ Quartier Européen</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏢 Commission Européenne</span>
                    <span className="text-sm text-blue-600">30,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏛️ Conseil de l'UE</span>
                    <span className="text-sm text-blue-600">3,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏢 Lobbying & Consulting</span>
                    <span className="text-sm text-blue-600">5,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏨 Hôtellerie & Restauration</span>
                    <span className="text-sm text-blue-600">2,000+ emplois</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">💼 Quartier Nord (WTC)</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏢 World Trade Center</span>
                    <span className="text-sm text-green-600">8,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏦 Banques & Finances</span>
                    <span className="text-sm text-green-600">12,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">⚖️ Cabinets d'avocats</span>
                    <span className="text-sm text-green-600">1,500+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏗️ Immobilier & Construction</span>
                    <span className="text-sm text-green-600">3,000+ emplois</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🏛️ Centre-ville</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏢 Région Bruxelles-Capitale</span>
                    <span className="text-sm text-purple-600">8,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏪 Commerce & Retail</span>
                    <span className="text-sm text-purple-600">15,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🍽️ Horeca (Hôtels/Restaurants)</span>
                    <span className="text-sm text-purple-600">25,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🎭 Culture & Événementiel</span>
                    <span className="text-sm text-purple-600">3,000+ emplois</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🚇 Autres Quartiers</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🏥 Santé (UZ/CHU)</span>
                    <span className="text-sm text-red-600">20,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🎓 Universités (ULB/VUB)</span>
                    <span className="text-sm text-red-600">8,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">🚇 STIB/MIVB</span>
                    <span className="text-sm text-red-600">9,000+ emplois</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">💻 Tech & Startups</span>
                    <span className="text-sm text-red-600">5,000+ emplois</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conseils CV Bruxelles */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              💡 Conseils CV Spécifiques Bruxelles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
                  <h3 className="text-lg font-bold text-blue-800 mb-3">🌍 Multilinguisme Obligatoire</h3>
                  <p className="text-gray-700 mb-3">
                    À Bruxelles, mentionnez TOUS vos niveaux linguistiques (FR/NL/EN minimum) avec certifications.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Français: niveau requis pour secteur public</li>
                    <li>• Néerlandais: obligatoire fonction publique</li>
                    <li>• Anglais: indispensable institutions UE</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-500">
                  <h3 className="text-lg font-bold text-green-800 mb-3">🎯 Adaptez selon le Secteur</h3>
                  <p className="text-gray-700 mb-3">
                    Personnalisez votre CV selon l'employeur ciblé (public, privé, UE).
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Secteur public: format classique, concours</li>
                    <li>• Institutions UE: Europass obligatoire</li>
                    <li>• Privé: CV créatif, compétences business</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-purple-50 rounded-lg p-6 border-l-4 border-purple-500">
                  <h3 className="text-lg font-bold text-purple-800 mb-3">📍 Mobilité & Localisation</h3>
                  <p className="text-gray-700 mb-3">
                    Mentionnez votre localisation et mobilité (transports publics, voiture).
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Commune de résidence</li>
                    <li>• Accès métro/tram (ligne)</li>
                    <li>• Flexibilité horaires</li>
                  </ul>
                </div>
                
                <div className="bg-yellow-50 rounded-lg p-6 border-l-4 border-yellow-500">
                  <h3 className="text-lg font-bold text-yellow-800 mb-3">🤝 Réseau & Networking</h3>
                  <p className="text-gray-700 mb-3">
                    Bruxelles fonctionne beaucoup au réseau. Mentionnez vos connexions professionnelles.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Associations professionnelles</li>
                    <li>• Événements networking</li>
                    <li>• Recommandations LinkedIn</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sites d'Emploi Bruxelles */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🔍 Où Chercher un Emploi à Bruxelles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-blue-800 mb-4">🏛️ Secteur Public</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Actiris.be (service public emploi)</li>
                  <li>• Selor.be (fonction publique fédérale)</li>
                  <li>• Bruxelles-j.be (jeunes)</li>
                  <li>• Job.brussels (Région)</li>
                  <li>• Commune.brussels</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-green-800 mb-4">🇪🇺 Institutions UE</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• EPSO.europa.eu (concours UE)</li>
                  <li>• Europass.eu (CV européen)</li>
                  <li>• EuroBrussels.com</li>
                  <li>• Euractiv.com/jobs</li>
                  <li>• Parlementaire.be</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-purple-800 mb-4">🏢 Secteur Privé</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• LinkedIn.com (networking)</li>
                  <li>• Indeed.be</li>
                  <li>• StepStone.be</li>
                  <li>• Monster.be</li>
                  <li>• Glassdoor.be</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Bruxelles */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              ❓ FAQ Emploi Bruxelles
            </h2>
            <div className="space-y-8">
              {[
                {
                  question: "Faut-il être parfaitement bilingue pour travailler à Bruxelles ?",
                  answer: "Cela dépend du secteur. Secteur public : bilinguisme FR/NL obligatoire. Institutions UE : anglais prioritaire. Secteur privé : dépend de l'entreprise, mais l'anglais est souvent suffisant."
                },
                {
                  question: "Comment mentionner ma mobilité dans mon CV ?",
                  answer: "Indiquez votre commune de résidence, votre accès aux transports (métro, tram, bus), et votre flexibilité horaire. Mentionnez si vous avez une voiture ou si vous êtes mobile dans toute la Région."
                },
                {
                  question: "Dois-je utiliser le format Europass pour toutes mes candidatures ?",
                  answer: "Europass est OBLIGATOIRE pour les institutions européennes. Recommandé pour le secteur public belge. Pour le privé, un CV moderne et créatif est souvent préféré."
                },
                {
                  question: "Quels sont les salaires moyens à Bruxelles ?",
                  answer: "Très variables selon le secteur : Institutions UE (50-150K€), Secteur public (35-80K€), Secteur privé (30-120K€). Bruxelles offre les salaires les plus élevés de Belgique."
                },
                {
                  question: "Comment se faire remarquer dans un marché très concurrentiel ?",
                  answer: "Misez sur le networking, adaptez votre CV à chaque poste, maîtrisez plusieurs langues, et développez une expertise dans un domaine spécifique (numérique, environnement, etc.)."
                }
              ].map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              🚀 Décrochez votre Emploi à Bruxelles
            </h2>
            <p className="text-xl mb-8">
              Rejoignez les 5,000+ professionnels qui ont trouvé leur emploi à Bruxelles avec CVBoost
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/" 
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Créer mon CV Bruxelles
              </Link>
              <Link 
                href="/aide-candidature-emploi-belgique" 
                className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Guide Candidature
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
} 