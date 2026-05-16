import React from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function CVMakenTipsBelgie() {
  const essentialTips = [
    {
      category: "Structuur",
      icon: "📋",
      tips: [
        "Begin met contactgegevens duidelijk bovenaan",
        "Gebruik een logische volgorde: profiel, ervaring, opleiding, vaardigheden",
        "Beperk tot 2 pagina's maximum (1 pagina voor starters)",
        "Gebruik consistente formatting en lettertypen"
      ]
    },
    {
      category: "Inhoud",
      icon: "✍️",
      tips: [
        "Schrijf een krachtig professioneel profiel van 3-4 regels",
        "Gebruik actieve werkwoorden (realiseerde, verbeterde, leidde)",
        "Kwantificeer resultaten met cijfers en percentages",
        "Vermijd clichés zoals 'gemotiveerd' en 'teamplayer'"
      ]
    },
    {
      category: "Design",
      icon: "🎨",
      tips: [
        "Kies een professionele, leesbare layout",
        "Gebruik voldoende witruimte voor overzichtelijkheid",
        "Consistent kleurgebruik (max 2-3 kleuren)",
        "Zorg voor goede contrast tussen tekst en achtergrond"
      ]
    },
    {
      category: "ATS Optimalisatie",
      icon: "🤖",
      tips: [
        "Gebruik standaard secties (Ervaring, Opleiding, Vaardigheden)",
        "Vermijd complexe tabellen en tekstboxen",
        "Gebruik keywords uit de vacaturetekst",
        "Sla op in PDF of Word formaat"
      ]
    }
  ];

  const belgianSpecifics = [
    {
      aspect: "Taalgebruik",
      description: "Gebruik de taal van de vacature. In Vlaanderen Nederlands, in Wallonië Frans, in Brussel vaak beide.",
      tip: "Bij twijfel, vraag in welke taal ze het CV willen ontvangen."
    },
    {
      aspect: "Foto",
      description: "In België is een foto niet verplicht maar vaak verwacht in bepaalde sectoren.",
      tip: "Gebruik een professionele portretfoto of laat het helemaal weg."
    },
    {
      aspect: "Persoonlijke Info",
      description: "Geboortedatum, burgerlijke staat en nationaliteit zijn niet verplicht.",
      tip: "Vermeld alleen wat relevant is voor de functie."
    },
    {
      aspect: "Referenties",
      description: "Belgische werkgevers waarderen lokale referenties en aanbevelingen.",
      tip: "Vermeld 'Referenties beschikbaar op aanvraag' of geef contactgegevens."
    }
  ];

  const stepByStepGuide = [
    {
      step: 1,
      title: "Voorbereiding",
      description: "Verzamel alle benodigde informatie",
      actions: [
        "Maak een lijst van al uw werkervaring",
        "Noteer behaalde resultaten en prestaties",
        "Verzamel diploma's en certificaten",
        "Bepaal relevante vaardigheden voor de functie"
      ]
    },
    {
      step: 2,
      title: "Structuur Bepalen",
      description: "Kies de juiste CV opbouw",
      actions: [
        "Chronologische CV voor lineair carrièrepad",
        "Functionele CV bij carrièreswitch",
        "Hybride CV voor ervaren professionals",
        "Selecteer een professionele template"
      ]
    },
    {
      step: 3,
      title: "Content Schrijven",
      description: "Formuleer overtuigende content",
      actions: [
        "Schrijf een krachtig professioneel profiel",
        "Beschrijf werkervaring met concrete resultaten",
        "Lijst relevante vaardigheden op",
        "Vermeld opleidingen en certificaten"
      ]
    },
    {
      step: 4,
      title: "Optimalisatie",
      description: "Maak uw CV perfect",
      actions: [
        "Controleer spelling en grammatica",
        "Test ATS compatibiliteit",
        "Vraag feedback van anderen",
        "Pas aan voor elke specifieke vacature"
      ]
    }
  ];

  return (
    <>
      <Head>
        <title>CV Maken Tips België | Expert Gids 2025 | CVBoost.be</title>
        <meta name="description" content="✅ CV maken tips België - Expert gids 2025 ✅ Stap-voor-stap instructies ✅ Belgische normen ✅ ATS optimalisatie ✅ Gratis professionele tips ✅ Direct toepasbaar" />
        <meta name="keywords" content="cv maken tips belgie, cv tips, cv schrijven belgie, cv gids belgie, professioneel cv maken, cv advies belgie, cv hulp, cv optimaliseren" />
        
        {/* OpenGraph */}
        <meta property="og:title" content="CV Maken Tips België | Expert Gids 2025" />
        <meta property="og:description" content="CV maken tips België - Expert gids 2025. Stap-voor-stap instructies, Belgische normen, ATS optimalisatie. Gratis professionele tips." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://cvboost.be/cv-maken-tips-belgie" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:locale" content="nl_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CV Maken Tips België | Expert Gids 2025" />
        <meta name="twitter:description" content="CV maken tips België - Expert gids 2025. Stap-voor-stap instructies, gratis professionele tips." />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "CV Maken Tips België - Expert Gids 2025",
            "description": "Uitgebreide gids met professionele tips voor het maken van een perfect CV in België",
            "url": "https://cvboost.be/cv-maken-tips-belgie",
            "step": stepByStepGuide.map((step, index) => ({
              "@type": "HowToStep",
              "position": index + 1,
              "name": step.title,
              "text": step.description,
              "url": `https://cvboost.be/cv-maken-tips-belgie#step-${step.step}`
            })),
            "totalTime": "PT3H",
            "supply": essentialTips.map(tip => ({
              "@type": "HowToSupply",
              "name": tip.category
            })),
            "author": {
              "@type": "Organization",
              "name": "CVBoost.be",
              "url": "https://cvboost.be"
            },
            "inLanguage": "nl-BE"
          })}
        </script>
        
        <link rel="canonical" href="https://cvboost.be/cv-maken-tips-belgie" />
      </Head>

      <GoogleAnalytics />
      <Navigation />

      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              💡 Expert CV Tips België
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              CV Maken Tips<br />
              <span className="text-orange-600">België</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              🚀 Professionele CV tips specifiek voor België. Expert gids met stap-voor-stap instructies, 
              Belgische normen, ATS optimalisatie en direct toepasbare adviezen voor uw perfecte CV.
            </p>
            
            <div className="mb-12">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-4">
                ✓ Expert tips toegepast • ✓ Belgische normen • ✓ ATS geoptimaliseerd • ✓ 100% gratis
              </p>
            </div>
          </div>
        </section>

        {/* Essentiële CV Tips */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Essentiële CV Maken Tips
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {essentialTips.map((category, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-900">{category.category}</h3>
                  <ul className="space-y-3">
                    {category.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <span className="text-orange-600 mr-2 mt-1 flex-shrink-0">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stap-voor-Stap Gids */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Stap-voor-Stap CV Maken Gids
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {stepByStepGuide.map((step, index) => (
                <div key={index} id={`step-${step.step}`} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  </div>
                  
                  <div className="ml-16">
                    <h4 className="font-semibold text-gray-900 mb-3">Acties:</h4>
                    <ul className="space-y-2">
                      {step.actions.map((action, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-700">
                          <span className="text-orange-600 mr-2 mt-1">✓</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Belgische Specificaties */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              🇧🇪 Belgische CV Normen & Specifieke Tips
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {belgianSpecifics.map((specific, index) => (
                <div key={index} className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-orange-800 mb-3">{specific.aspect}</h3>
                  <p className="text-gray-700 mb-4">{specific.description}</p>
                  <div className="bg-white/70 p-3 rounded-lg">
                    <p className="text-sm text-orange-700">
                      <strong>💡 Tip:</strong> {specific.tip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Do's en Don'ts */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              CV Maken: Do's & Don'ts
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-8">
                <h3 className="text-xl font-bold text-green-800 mb-6">✅ WEL DOEN</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <div>
                      <strong>Resultaten kwantificeren:</strong>
                      <p className="text-sm text-gray-600">Gebruik cijfers, percentages en concrete prestaties</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <div>
                      <strong>Keywords gebruiken:</strong>
                      <p className="text-sm text-gray-600">Neem relevante termen uit de vacaturetekst over</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <div>
                      <strong>Aanpassen per vacature:</strong>
                      <p className="text-sm text-gray-600">Personaliseer uw CV voor elke specifieke functie</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <div>
                      <strong>Professionele email:</strong>
                      <p className="text-sm text-gray-600">Gebruik voornaam.achternaam@provider.com</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <div>
                      <strong>LinkedIn profiel:</strong>
                      <p className="text-sm text-gray-600">Voeg uw bijgewerkte LinkedIn URL toe</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-8">
                <h3 className="text-xl font-bold text-red-800 mb-6">❌ NIET DOEN</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <div>
                      <strong>Algemene CV verzenden:</strong>
                      <p className="text-sm text-gray-600">Vermijd one-size-fits-all CV's zonder aanpassing</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <div>
                      <strong>Spelling- en grammaticafouten:</strong>
                      <p className="text-sm text-gray-600">Controleer altijd meerdere keren op fouten</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <div>
                      <strong>Irrelevante informatie:</strong>
                      <p className="text-sm text-gray-600">Laat hobby's en persoonlijke details achterwege</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <div>
                      <strong>Verouderde informatie:</strong>
                      <p className="text-sm text-gray-600">Update regelmatig uw vaardigheden en ervaring</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-3 mt-1">✗</span>
                    <div>
                      <strong>Complexe designs:</strong>
                      <p className="text-sm text-gray-600">Vermijd ATS-onvriendelijke layouts</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CV Checklist */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Ultimate CV Checklist
            </h2>
            
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-orange-800 mb-6">✅ Controleer Voor Verzending</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Inhoud & Structuur</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Contactgegevens compleet en correct</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Professioneel profiel krachtig en relevant</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Werkervaring chronologisch geordend</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Resultaten gekwantificeerd met cijfers</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Vaardigheden relevant voor functie</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Keywords uit vacature geïntegreerd</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Vormgeving & Technisch</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Geen spelling- of grammaticafouten</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Consistente formatting en layout</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Professionele, leesbare lettertypen</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>PDF-formaat voor verzending</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Bestandsnaam: Voornaam_Achternaam_CV</span>
                    </li>
                    <li className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>ATS-vriendelijke opmaak getest</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-orange-600 to-amber-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Pas Al Deze Tips Direct Toe
            </h2>
            <p className="text-xl mb-8 text-orange-100">
              Gebruik CVBoost.be om automatisch alle expert tips toe te passen en uw perfecte CV te creëren
            </p>
            <UploadButton />
            <p className="text-sm text-orange-200 mt-6">
              ✓ Alle tips automatisch toegepast • ✓ Belgische normen • ✓ ATS geoptimaliseerd • ✓ 100% gratis
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 