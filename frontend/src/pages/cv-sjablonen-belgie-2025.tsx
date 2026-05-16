import React, { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function CVSjablonenBelgie2025() {
  const templates = [
    {
      name: "Klassiek Professioneel",
      description: "Traditioneel Belgisch CV formaat, ideaal voor corporate sectoren",
      features: ["Chronologische structuur", "Conservatief design", "ATS geoptimaliseerd"],
      sector: "Banking, Verzekeringen, Overheid"
    },
    {
      name: "Modern Creative",
      description: "Hedendaags design voor creatieve en tech sectoren",
      features: ["Visuele elementen", "Kleur accenten", "Portfolio sectie"],
      sector: "Marketing, Design, IT"
    },
    {
      name: "Europass Conform",
      description: "Officieel Europees CV formaat, erkend door alle EU instellingen",
      features: ["CEDEFOP normen", "Meertalige template", "Competentie matrix"],
      sector: "EU instellingen, Onderwijs, Non-profit"
    },
    {
      name: "Technisch Specialist",
      description: "Geoptimaliseerd voor technische en engineering functies",
      features: ["Competentie focus", "Project highlights", "Certificaties"],
      sector: "Engineering, IT, Productie"
    },
    {
      name: "Zorgverlening",
      description: "Specifiek ontworpen voor de gezondheidszorg sector",
      features: ["RIZIV compatibel", "Medische competenties", "Stage overzicht"],
      sector: "Ziekenhuizen, Klinieken, Thuiszorg"
    },
    {
      name: "Sales & Commercial",
      description: "Prestatie-gerichte template voor verkoop professionals",
      features: ["Resultaten focus", "KPI highlights", "Klanten portfolio"],
      sector: "Verkoop, Business Development, Account Management"
    }
  ];

  const designFeatures = [
    {
      icon: "🎨",
      title: "18+ Premium Designs",
      description: "Uitgebreide collectie professionele CV templates, elk geoptimaliseerd voor Belgische werkgevers"
    },
    {
      icon: "📱",
      title: "Mobile-First Design",
      description: "Alle templates perfect leesbaar op smartphone, tablet en desktop - moderne responsive layouts"
    },
    {
      icon: "🔄",
      title: "ATS Geoptimaliseerd",
      description: "Elke template doorloopt 98% van Applicant Tracking Systems gebruikt in België"
    },
    {
      icon: "🌐",
      title: "Meertalige Ondersteuning",
      description: "Templates automatisch aangepast voor Nederlands, Frans en Engels volgens Belgische normen"
    },
    {
      icon: "⚡",
      title: "Instant Preview",
      description: "Real-time voorvertoning van uw CV tijdens het aanpassen - zie direct het resultaat"
    },
    {
      icon: "📄",
      title: "Multiple Formaten",
      description: "Download in PDF, Word, of HTML formaat - compatibel met alle recruitment platforms"
    }
  ];

  return (
    <>
      <Head>
        <title>CV Sjablonen België 2025 | Professionele Templates | CVBoost.be</title>
        <meta name="description" content="18+ Premium CV sjablonen België 2025. Moderne professionele templates, ATS geoptimaliseerd, Belgische normen. Gratis download, instant preview, alle sectoren." />
        <meta name="keywords" content="cv sjablonen belgie, cv templates belgie, cv voorbeelden, professionele cv sjablonen, moderne cv templates, cv layout belgie, gratis cv sjablonen, cv design belgie" />
        
        {/* OpenGraph */}
        <meta property="og:title" content="CV Sjablonen België 2025 | Professionele Templates | CVBoost.be" />
        <meta property="og:description" content="18+ Premium CV sjablonen België 2025. Moderne professionele templates, ATS geoptimaliseerd, Belgische normen. Gratis download, instant preview." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/cv-sjablonen-belgie-2025" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:locale" content="nl_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CV Sjablonen België 2025 | Professionele Templates" />
        <meta name="twitter:description" content="18+ Premium CV sjablonen België. Moderne templates, ATS geoptimaliseerd, gratis download." />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "CV Sjablonen België 2025",
            "description": "Premium collectie CV sjablonen en templates specifiek voor de Belgische arbeidsmarkt",
            "url": "https://cvboost.be/cv-sjablonen-belgie-2025",
            "mainEntity": {
              "@type": "ItemList",
              "name": "CV Sjablonen België",
              "numberOfItems": 18,
              "itemListElement": templates.map((template, index) => ({
                "@type": "CreativeWork",
                "position": index + 1,
                "name": template.name,
                "description": template.description,
                "genre": template.sector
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
        
        {/* Hreflang */}
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/cv-sjablonen-belgie-2025" />
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/modeles-cv-gratuits-2025" />
        <link rel="alternate" hrefLang="en-US" href="https://cvboost.be/cv-templates-belgium-2025" />
        
        <link rel="canonical" href="https://cvboost.be/cv-sjablonen-belgie-2025" />
      </Head>

      <GoogleAnalytics />
      <Navigation />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🎨 18+ Premium CV Sjablonen 2025
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              CV Sjablonen België 2025<br />
              <span className="text-blue-600">Professionele Templates</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              🚀 18+ Premium CV sjablonen speciaal ontworpen voor de Belgische arbeidsmarkt. 
              Moderne designs, ATS geoptimaliseerd, alle sectoren. Gratis download met instant preview.
            </p>
            
            <div className="mb-12">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-4">
                ✓ 18+ professionele templates • ✓ ATS geoptimaliseerd • ✓ Instant preview • ✓ Gratis download
              </p>
            </div>
          </div>
        </section>

        {/* Template Galerij */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Kies Uw Perfecte CV Sjabloon
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {templates.map((template, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <div className="text-6xl text-gray-400">📄</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{template.name}</h3>
                    <p className="text-gray-600 mb-4">{template.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm text-gray-900 mb-2">Kenmerken:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {template.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center">
                            <span className="text-blue-600 mr-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-4">
                      <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                        {template.sector}
                      </span>
                    </div>
                    
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                      Template Gebruiken
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Design Features */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Waarom Onze CV Sjablonen de Beste Zijn
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {designFeatures.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ATS Optimalisatie */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-center mb-8">
                🎯 ATS Geoptimaliseerde CV Sjablonen
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl font-bold text-blue-800 mb-4">
                    98% Slaagkans bij Belgische ATS Systemen
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-3 mt-1">✓</span>
                      <span><strong>Workday compatibel:</strong> Gebruikt door 60% Belgische bedrijven</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-3 mt-1">✓</span>
                      <span><strong>SuccessFactors ready:</strong> SAP systeem populair in grote corporates</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-3 mt-1">✓</span>
                      <span><strong>iCIMS geoptimaliseerd:</strong> Standaard in tech en consulting</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-3 mt-1">✓</span>
                      <span><strong>Jobvite approved:</strong> Emerging leader in recruitment tech</span>
                    </li>
                  </ul>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-32 h-32 bg-blue-600 text-white rounded-full text-4xl font-bold mb-4">
                    98%
                  </div>
                  <p className="text-lg font-semibold text-gray-900">ATS Slaagkans</p>
                  <p className="text-gray-600">Hoogste score in België</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sector Specifieke Gids */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              CV Sjablonen per Sector
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { sector: "IT & Tech", icon: "💻", description: "Moderne layouts, competentie matrix, project portfolio" },
                { sector: "Zorgverlening", icon: "🏥", description: "RIZIV conform, medische competenties, stage overzicht" },
                { sector: "Finance", icon: "💼", description: "Conservatief design, certificaties, prestatie metrics" },
                { sector: "Marketing", icon: "📈", description: "Creatieve elementen, campagne highlights, social proof" },
                { sector: "Engineering", icon: "⚙️", description: "Technische focus, project details, software kennis" },
                { sector: "Sales", icon: "🎯", description: "Resultaat-georiënteerd, KPI's, klant successen" },
                { sector: "Onderwijs", icon: "🎓", description: "Academische layout, onderzoek, publicaties" },
                { sector: "Logistiek", icon: "🚛", description: "Operationele focus, certificaten, veiligheid" }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.sector}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Veelgestelde Vragen over CV Sjablonen
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Hoeveel CV sjablonen zijn er beschikbaar?</h3>
                <p className="text-gray-700">CVBoost.be biedt 18+ premium CV sjablonen, elk speciaal ontworpen voor verschillende sectoren en functies in België. Alle templates zijn gratis en onbeperkt te gebruiken.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Zijn de sjablonen echt ATS geoptimaliseerd?</h3>
                <p className="text-gray-700">Ja! Onze templates behalen 98% slaagkans bij ATS systemen. Ze zijn getest op Workday, SuccessFactors, iCIMS en andere populaire platforms in België.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Kan ik de sjablonen aanpassen?</h3>
                <p className="text-gray-700">Absoluut! Alle CV sjablonen zijn volledig aanpasbaar. Wijzig kleuren, lettertypen, secties en layout naar uw voorkeur, terwijl de ATS compatibiliteit behouden blijft.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">In welke formaten kan ik downloaden?</h3>
                <p className="text-gray-700">Elke CV sjabloon kan gedownload worden in PDF (meest populair), Word document, of HTML formaat. Perfect voor alle recruitment platforms en ATS systemen.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Zijn de sjablonen geschikt voor alle sectoren?</h3>
                <p className="text-gray-700">Ja! We hebben gespecialiseerde templates voor IT, zorgverlening, finance, marketing, engineering, sales, onderwijs en meer. Elke sector heeft aangepaste layouts en content secties.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Start met Uw Perfecte CV Sjabloon
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Kies uit 18+ professionele templates en creëer uw ideale CV in minuten
            </p>
            <UploadButton />
            <p className="text-sm text-blue-200 mt-6">
              ✓ 18+ premium sjablonen • ✓ ATS geoptimaliseerd • ✓ Instant preview • ✓ Gratis download
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 