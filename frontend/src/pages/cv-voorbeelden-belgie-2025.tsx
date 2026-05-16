import React, { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function CVVoorbeeldenBelgie2025() {
  const [selectedSector, setSelectedSector] = useState('all');

  const cvExamples = [
    {
      sector: "IT",
      title: "Software Developer CV",
      experience: "3-5 jaar ervaring",
      highlights: ["Full-stack ontwikkeling", "Agile/Scrum", "Cloud technologieën"],
      description: "Modern CV voorbeeld voor software developers met focus op technische vaardigheden en projecten."
    },
    {
      sector: "Marketing",
      title: "Digital Marketing Manager CV",
      experience: "5-8 jaar ervaring",
      highlights: ["ROI verbetering 40%", "Social media campaigns", "Analytics & SEO"],
      description: "Resultaat-gedreven CV voor marketing professionals met kwantificeerbare prestaties."
    },
    {
      sector: "Finance",
      title: "Financial Analyst CV",
      experience: "2-4 jaar ervaring",
      highlights: ["Excel VBA", "Financial modeling", "Risk assessment"],
      description: "Professioneel CV voorbeeld voor finance sector met technische en analytische vaardigheden."
    },
    {
      sector: "Healthcare",
      title: "Verpleegkundige CV",
      experience: "4-7 jaar ervaring",
      highlights: ["Intensieve zorg", "RIZIV gecertificeerd", "Patiëntenzorg"],
      description: "Zorgvuldig CV voor verpleegkundigen met medische competenties en certificaten."
    },
    {
      sector: "Sales",
      title: "Account Manager CV",
      experience: "3-6 jaar ervaring",
      highlights: ["€2M+ omzet verantwoordelijk", "B2B sales", "CRM expertise"],
      description: "Prestatie-georiënteerd CV voor sales professionals met concrete verkoopcijfers."
    },
    {
      sector: "Education",
      title: "Leraar Secundair CV",
      experience: "5-10 jaar ervaring",
      highlights: ["Onderwijsbevoegdheid", "Digitale tools", "Projectbegeleiding"],
      description: "Academisch CV voor onderwijsprofessionals met focus op competenties en resultaten."
    }
  ];

  const sectors = ["all", "IT", "Marketing", "Finance", "Healthcare", "Sales", "Education"];

  const filteredExamples = selectedSector === 'all' 
    ? cvExamples 
    : cvExamples.filter(example => example.sector === selectedSector);

  const belgianFeatures = [
    {
      feature: "Belgische Contactgegevens",
      description: "Correcte formatting van adressen, telefoonnummers en postcodes volgens Belgische normen"
    },
    {
      feature: "Taalvaardigheden",
      description: "Nederlands, Frans, Engels niveaus volgens CECRL standaard (A1-C2)"
    },
    {
      feature: "Belgische Opleidingen",
      description: "Correcte vermelding van Belgische scholen, universiteiten en certificaten"
    },
    {
      feature: "Lokale Referenties",
      description: "Verwijzingen naar Belgische bedrijven, instellingen en branche-organisaties"
    },
    {
      feature: "Sectorale Specificaties",
      description: "Belgische branche codes, regelgeving en professionele vereisten"
    },
    {
      feature: "Cultuur & Etiquette",
      description: "Belgische professionele normen: bescheidenheid, precisie en resultaatgerichtheid"
    }
  ];

  return (
    <>
      <Head>
        <title>CV Voorbeelden België 2025 | Gratis Templates & Modellen | CVBoost.be</title>
        <meta name="description" content="✅ CV voorbeelden België 2025 - Gratis templates alle sectoren ✅ IT, Marketing, Finance, Zorg ✅ ATS geoptimaliseerd ✅ Belgische normen ✅ Download direct" />
        <meta name="keywords" content="cv voorbeelden belgie, cv templates belgie, cv modellen, gratis cv voorbeelden, cv samples belgie, cv examples, professionele cv voorbeelden, belgische cv formats" />
        
        {/* OpenGraph */}
        <meta property="og:title" content="CV Voorbeelden België 2025 | Gratis Templates & Modellen" />
        <meta property="og:description" content="CV voorbeelden België 2025 - Gratis templates alle sectoren. IT, Marketing, Finance, Zorg. ATS geoptimaliseerd, Belgische normen." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/cv-voorbeelden-belgie-2025" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:locale" content="nl_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CV Voorbeelden België 2025 | Gratis Templates" />
        <meta name="twitter:description" content="CV voorbeelden België 2025 - Gratis templates alle sectoren. ATS geoptimaliseerd." />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "CV Voorbeelden België 2025",
            "description": "Collectie van professionele CV voorbeelden en templates voor de Belgische arbeidsmarkt",
            "url": "https://cvboost.be/cv-voorbeelden-belgie-2025",
            "mainEntity": {
              "@type": "ItemList",
              "name": "CV Voorbeelden België",
              "numberOfItems": cvExamples.length,
              "itemListElement": cvExamples.map((example, index) => ({
                "@type": "CreativeWork",
                "position": index + 1,
                "name": example.title,
                "description": example.description,
                "about": example.sector
              }))
            },
            "provider": {
              "@type": "Organization",
              "name": "CVBoost.be",
              "url": "https://cvboost.be"
            },
            "inLanguage": "nl-BE"
          })}
        </script>
        
        <link rel="canonical" href="https://cvboost.be/cv-voorbeelden-belgie-2025" />
      </Head>

      <GoogleAnalytics />
      <Navigation />

      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              📋 Gratis CV Voorbeelden 2025
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              CV Voorbeelden<br />
              <span className="text-green-600">België 2025</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              🚀 Professionele CV voorbeelden voor alle sectoren in België. Gratis templates, 
              ATS geoptimaliseerd, Belgische normen. Download direct en pas aan naar uw profiel.
            </p>
            
            <div className="mb-12">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-4">
                ✓ Gratis CV voorbeelden • ✓ Alle sectoren • ✓ ATS geoptimaliseerd • ✓ Direct download
              </p>
            </div>
          </div>
        </section>

        {/* Sector Filter */}
        <section className="py-8 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {sectors.map((sector) => (
                <button
                  key={sector}
                  onClick={() => setSelectedSector(sector)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    selectedSector === sector
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {sector === 'all' ? 'Alle Sectoren' : sector}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CV Voorbeelden Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Professionele CV Voorbeelden per Sector
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredExamples.map((example, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  {/* CV Preview Mockup */}
                  <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 p-6">
                    <div className="bg-white rounded-lg h-full p-4 shadow-sm">
                      <div className="flex items-center mb-3">
                        <div className="w-12 h-12 bg-green-500 rounded-full mr-3"></div>
                        <div>
                          <div className="h-3 bg-gray-300 rounded w-24 mb-1"></div>
                          <div className="h-2 bg-gray-200 rounded w-32"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 bg-gray-200 rounded w-full"></div>
                        <div className="h-2 bg-gray-200 rounded w-4/5"></div>
                        <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                      </div>
                      <div className="mt-4">
                        <div className="h-3 bg-green-200 rounded w-20 mb-2"></div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-2 bg-gray-100 rounded"></div>
                          <div className="h-2 bg-gray-100 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* CV Details */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded">
                        {example.sector}
                      </span>
                      <span className="text-xs text-gray-500">{example.experience}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{example.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{example.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm text-gray-900 mb-2">Highlights:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {example.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-center">
                            <span className="text-green-600 mr-2">✓</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors text-sm">
                        Bekijk Voorbeeld
                      </button>
                      <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm">
                        Download PDF
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Belgische Specificaties */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              🇧🇪 Waarom Belgische CV Voorbeelden Essentieel Zijn
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {belgianFeatures.map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-bold text-gray-900 mb-3">{item.feature}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CV Structuur Gids */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Perfecte CV Structuur voor België
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-green-800 mb-6">Essentiële Secties</h3>
                <div className="space-y-4">
                  {[
                    { section: "1. Contactgegevens", importance: "Verplicht", description: "Naam, adres, telefoon, email, LinkedIn" },
                    { section: "2. Professioneel Profiel", importance: "Kritiek", description: "3-4 regels samenvatting van uw ervaring" },
                    { section: "3. Werkervaring", importance: "Centraal", description: "Chronologisch met bedrijf, functie, periode, taken" },
                    { section: "4. Opleiding", importance: "Belangrijk", description: "Diploma's, scholen, jaren, eventuele mentions" },
                    { section: "5. Vaardigheden", importance: "Strategisch", description: "Hard skills en soft skills relevant voor functie" },
                    { section: "6. Talen", importance: "Plus", description: "Niveau volgens CECRL (A1-C2)" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-gray-900">{item.section.split('. ')[1]}</h4>
                          <span className={`text-xs px-2 py-1 rounded ${
                            item.importance === 'Verplicht' ? 'bg-red-100 text-red-800' :
                            item.importance === 'Kritiek' ? 'bg-orange-100 text-orange-800' :
                            item.importance === 'Centraal' ? 'bg-yellow-100 text-yellow-800' :
                            item.importance === 'Belangrijk' ? 'bg-blue-100 text-blue-800' :
                            item.importance === 'Strategisch' ? 'bg-purple-100 text-purple-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {item.importance}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-green-800 mb-6">Design Principes</h3>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">✓</span>
                      <div>
                        <strong>Eenvoud:</strong>
                        <p className="text-sm text-gray-600">Clean layout, veel witruimte, leesbare fonts</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">✓</span>
                      <div>
                        <strong>Consistentie:</strong>
                        <p className="text-sm text-gray-600">Uniforme opmaak, consistente dateformats</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">✓</span>
                      <div>
                        <strong>ATS Vriendelijk:</strong>
                        <p className="text-sm text-gray-600">Geen complexe tabellen, standaard fonts</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">✓</span>
                      <div>
                        <strong>Professioneel:</strong>
                        <p className="text-sm text-gray-600">Zakelijke kleuren, gepaste vormgeving</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">✓</span>
                      <div>
                        <strong>Relevant:</strong>
                        <p className="text-sm text-gray-600">Aangepast aan sector en functie</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Download Statistieken */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">
              Meer dan 25,000 Belgen Kozen CVBoost.be
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-8">
              <div>
                <div className="text-4xl font-bold">25K+</div>
                <div className="text-green-100">CV's Gegenereerd</div>
              </div>
              <div>
                <div className="text-4xl font-bold">98%</div>
                <div className="text-green-100">ATS Slaagkans</div>
              </div>
              <div>
                <div className="text-4xl font-bold">94%</div>
                <div className="text-green-100">Interview Ratio</div>
              </div>
              <div>
                <div className="text-4xl font-bold">90s</div>
                <div className="text-green-100">Generatie Tijd</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Veelgestelde Vragen over CV Voorbeelden
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Zijn deze CV voorbeelden echt gratis?</h3>
                <p className="text-gray-700">Ja, alle CV voorbeelden op CVBoost.be zijn 100% gratis. U kunt ze bekijken, downloaden en aanpassen zonder kosten of verborgen abonnementen.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Kan ik de voorbeelden aanpassen aan mijn profiel?</h3>
                <p className="text-gray-700">Absoluut! De voorbeelden dienen als inspiratie. Upload uw gegevens en CVBoost.be past automatisch de beste template aan uw specifieke achtergrond en sector aan.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Zijn deze voorbeelden ATS geoptimaliseerd?</h3>
                <p className="text-gray-700">Ja, alle CV voorbeelden zijn getest en geoptimaliseerd voor ATS systemen gebruikt in België. Ze behalen 98% slaagkans bij automatische screening.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Welk CV voorbeeld past bij mijn sector?</h3>
                <p className="text-gray-700">Gebruik de sector filter om voorbeelden te bekijken specifiek voor uw branche. Elk voorbeeld bevat sector-specifieke vaardigheden en terminologie.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Creëer Uw CV op Basis van Deze Voorbeelden
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Upload uw gegevens en laat CVBoost.be automatisch het perfecte CV creëren gebaseerd op onze bewezen voorbeelden
            </p>
            <UploadButton />
            <p className="text-sm text-gray-500 mt-6">
              ✓ Gebaseerd op succesvolle voorbeelden • ✓ ATS geoptimaliseerd • ✓ Belgische normen • ✓ 100% gratis
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 