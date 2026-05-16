import React from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function CVHulpOnlineBelgie() {
  const helpTopics = [
    {
      icon: "📝",
      title: "CV Structuur",
      description: "Leer hoe u uw CV perfect structureert",
      points: ["Chronologische vs functionele CV", "Welke secties toevoegen", "Optimale volgorde van informatie"]
    },
    {
      icon: "🎯",
      title: "ATS Optimalisatie",
      description: "Zorg dat uw CV door automatische filters komt",
      points: ["Keyword optimalisatie", "Juiste bestandsformaat", "ATS-vriendelijke layout"]
    },
    {
      icon: "✍️",
      title: "Inhoud Schrijven",
      description: "Overtuigende teksten voor uw CV",
      points: ["Krachtige werkwoorden", "Prestaties kwantificeren", "Professionele taal"]
    },
    {
      icon: "🎨",
      title: "Design & Layout",
      description: "Professionele vormgeving die opvalt",
      points: ["Kleurgebruik en typografie", "Witruimte en leesbaarheid", "Moderne templates"]
    },
    {
      icon: "🔍",
      title: "Sector Specifiek",
      description: "CV aanpassen per branche",
      points: ["IT en technologie", "Zorgverlening", "Finance en banking"]
    },
    {
      icon: "📋",
      title: "Controle & Revisie",
      description: "Uw CV perfect maken",
      points: ["Spellingcontrole", "Consistentie checken", "Feedback incorporeren"]
    }
  ];

  const commonQuestions = [
    {
      question: "Hoe lang moet mijn CV zijn?",
      answer: "Voor starters: 1 pagina. Voor ervaren professionals: maximaal 2 pagina's. Wees beknopt en relevant.",
      category: "Structuur"
    },
    {
      question: "Moet ik een foto op mijn CV zetten?",
      answer: "In België is een foto niet verplicht. Als u er een gebruikt, zorg dan voor een professionele portretfoto.",
      category: "Design"
    },
    {
      question: "Welke vaardigheden moet ik vermelden?",
      answer: "Focus op vaardigheden relevant voor de functie. Combineer technische (hard skills) en persoonlijke (soft skills) competenties.",
      category: "Inhoud"
    },
    {
      question: "Hoe vermeld ik werkloosheid in mijn CV?",
      answer: "Wees eerlijk maar positief. Vermeld cursussen, vrijwilligerswerk of projecten tijdens werkloosheidsperiodes.",
      category: "Structuur"
    },
    {
      question: "Wat zijn ATS systemen?",
      answer: "Applicant Tracking Systems scannen CV's automatisch. Gebruik relevante keywords en eenvoudige formatting.",
      category: "ATS"
    },
    {
      question: "Hoe personaliseer ik mijn CV per vacature?",
      answer: "Pas uw profiel, vaardigheden en ervaring aan. Gebruik keywords uit de vacaturetekst in uw CV.",
      category: "Strategie"
    }
  ];

  const belgianTips = [
    {
      tip: "Nederlandse vs Franse taal",
      description: "Gebruik de taal van de vacature. In Brussel vaak tweetalig vereist."
    },
    {
      tip: "Belgische referenties",
      description: "Vermeld Belgische certificaten, instellingen en branche-organisaties."
    },
    {
      tip: "Lokale salarissen",
      description: "Ken de marktconforme salarissen voor uw sector in België."
    },
    {
      tip: "Culturele normen",
      description: "Belgische werkgevers waarderen bescheidenheid en concrete resultaten."
    }
  ];

  return (
    <>
      <Head>
        <title>CV Hulp Online België | Gratis Advies & Tips | CVBoost.be</title>
        <meta name="description" content="Gratis CV hulp online België ✓ Professioneel advies ✓ ATS optimalisatie ✓ Sector specifieke tips ✓ Belgische arbeidsmarkt ✓ Direct toepasbare tips" />
        <meta name="keywords" content="cv hulp belgie, cv advies belgie, cv tips belgie, cv schrijven hulp, professioneel cv, cv optimalisatie, cv online hulp, gratis cv advies" />
        
        {/* OpenGraph */}
        <meta property="og:title" content="CV Hulp Online België | Gratis Advies & Tips | CVBoost.be" />
        <meta property="og:description" content="Gratis CV hulp online België. Professioneel advies, ATS optimalisatie, sector specifieke tips. Direct toepasbare tips voor de Belgische arbeidsmarkt." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/cv-hulp-online-belgie" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:locale" content="nl_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CV Hulp Online België | Gratis Advies & Tips" />
        <meta name="twitter:description" content="Gratis CV hulp online België. Professioneel advies, ATS optimalisatie, direct toepasbare tips." />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "CV Hulp Online België - CVBoost.be",
            "description": "Gratis online CV hulp en advies specifiek voor de Belgische arbeidsmarkt",
            "url": "https://cvboost.be/cv-hulp-online-belgie",
            "educationalCredentialAwarded": "CV Writing Skills",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR",
              "name": "Gratis CV Hulp"
            },
            "areaServed": {
              "@type": "Country",
              "name": "België"
            },
            "inLanguage": "nl-BE"
          })}
        </script>
        
        <link rel="canonical" href="https://cvboost.be/cv-hulp-online-belgie" />
      </Head>

      <GoogleAnalytics />
      <Navigation />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🇧🇪 Gratis CV Hulp België
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              CV Hulp Online<br />
              <span className="text-blue-600">België</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              🚀 Gratis professionele CV hulp online specifiek voor België. Expert advies, ATS optimalisatie, 
              sector-specifieke tips en direct toepasbare strategieën voor de Belgische arbeidsmarkt.
            </p>
            
            <div className="mb-12">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-4">
                ✓ Gratis expert advies • ✓ Belgische arbeidsmarkt • ✓ ATS geoptimaliseerd • ✓ Direct toepasbaar
              </p>
            </div>
          </div>
        </section>

        {/* CV Hulp Onderwerpen */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Professionele CV Hulp & Advies
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {helpTopics.map((topic, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">{topic.icon}</div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">{topic.title}</h3>
                  <p className="text-gray-600 mb-4">{topic.description}</p>
                  <ul className="space-y-2">
                    {topic.points.map((point, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <span className="text-blue-600 mr-2 mt-1">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Belgische Specifieke Tips */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              🇧🇪 Belgische CV Tips & Normen
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {belgianTips.map((item, index) => (
                <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-6">
                  <h3 className="font-bold mb-3">{item.tip}</h3>
                  <p className="text-blue-100 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Veelgestelde Vragen */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Veelgestelde CV Vragen
            </h2>
            
            <div className="space-y-6">
              {commonQuestions.map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-gray-900 flex-1">{item.question}</h3>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded ml-4 flex-shrink-0">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-gray-700">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CV Stappen Plan */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Uw CV in 5 Stappen Verbeteren
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { step: "1", title: "Analyseer", description: "Huidige CV evalueren" },
                { step: "2", title: "Structureer", description: "Optimale indeling kiezen" },
                { step: "3", title: "Schrijf", description: "Overtuigende content creëren" },
                { step: "4", title: "Optimaliseer", description: "ATS vriendelijk maken" },
                { step: "5", title: "Test", description: "Feedback verzamelen" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expert Tips */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Expert CV Tips voor België
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-8">
                <h3 className="text-xl font-bold text-green-800 mb-4">✅ DO's - Wel Doen</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <span>Gebruik keywords uit de vacaturetekst</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <span>Kwantificeer uw prestaties met cijfers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <span>Houd het relevant en beknopt</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <span>Gebruik professionele e-mail en LinkedIn</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <span>Pas uw CV aan per vacature</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-8">
                <h3 className="text-xl font-bold text-red-800 mb-4">❌ DON'Ts - Niet Doen</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <span>Spelfouten of grammaticale fouten</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <span>Verouderde of irrelevante informatie</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <span>Te veel persoonlijke details</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <span>Vaage beschrijvingen zonder resultaten</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <span>Onprofessionele e-mail adressen</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Klaar om Uw CV te Verbeteren?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Gebruik CVBoost.be om al deze tips automatisch toe te passen en een perfect geoptimaliseerd CV te creëren
            </p>
            <UploadButton />
            <p className="text-sm text-blue-200 mt-6">
              ✓ Automatische optimalisatie • ✓ Belgische normen • ✓ ATS vriendelijk • ✓ 100% gratis
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 