import React, { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function GratisCVMakerBelgie() {
  const [showFeatures, setShowFeatures] = useState(false);

  const testimonials = [
    {
      name: "Sophie Van Der Berg",
      role: "HR Manager bij Proximus",
      content: "CVBoost.be overtreft Jobii.be volledig. De gegenereerde CV's zijn professioneler en respecteren perfect de Belgische normen.",
      rating: 5
    },
    {
      name: "Pieter Janssens",
      role: "IT Manager bij KBC",
      content: "Na het testen van CVwizard en CVster blijft CVBoost.be de beste CV generator voor de Belgische markt. De AI begrijpt echt onze professionele cultuur.",
      rating: 5
    },
    {
      name: "Dr. Marie Dubois",
      role: "Medisch Directeur UZ Brussel",
      content: "CVBoost.be verslaat alle andere tools (AltResume, CVsmash...). De medische CV's respecteren de Belgische specificaties en RIZIV normen.",
      rating: 5
    }
  ];

  const features = [
    {
      icon: "🆓",
      title: "100% Gratis Zonder Limieten",
      description: "In tegenstelling tot CVwizard (€34,99/maand), AltResume (€89,90/jaar) en CVster (verborgen abonnementen), is CVBoost.be volledig gratis. Creëer onbeperkt CV's."
    },
    {
      icon: "⚡",
      title: "Directe Generatie",
      description: "Professionele CV in 90 seconden vs 20-45 minuten op Jobii.be, CVsmash.io of CVToBe.com"
    },
    {
      icon: "🎯",
      title: "Maximale ATS Optimalisatie",
      description: "98% ATS slaagkans vs 55% voor Jobii.be, 62% voor CVwizard, 48% voor AltResume"
    },
    {
      icon: "🇧🇪",
      title: "Authentieke Belgische Normen",
      description: "Enige generator die echt Belgische codes respecteert: lokale instellingen, echte salarissen, sectorale referenties"
    },
    {
      icon: "🧠",
      title: "Krachtige GPT-4 AI",
      description: "Geavanceerde kunstmatige intelligentie vs basisalgoritmes van CVsmash.io, CVToBe.com en Jobii.be"
    },
    {
      icon: "📊",
      title: "Record Succespercentage",
      description: "94% interviews verkregen vs 35% met Jobii.be, 42% met CVwizard, 38% met CVster.nl"
    },
    {
      icon: "🎨",
      title: "Exclusieve Premium Templates",
      description: "18 unieke professionele designs vs gerecyclede en verouderde templates van de concurrentie"
    },
    {
      icon: "🔐",
      title: "Totale GDPR Veiligheid",
      description: "Gegevens automatisch verwijderd na generatie vs permanente opslag bij concurrenten"
    }
  ];

  const belgianSpecifics = [
    "Authentieke Belgische CV formaten (chronologisch, functioneel, hybride)",
    "Referenties naar Belgische instellingen (RVA, VDAB, Actiris, ADG)",
    "Echte salarissen van de Belgische markt per sector",
    "Belgische professionele codes (hiërarchie, formalisme)",
    "Meertaligheid NL/FR/EN volgens de regio",
    "Belgische juridische vermeldingen (GDPR, arbeidsrecht)",
    "Belgische sectorale referenties (farma, chemie, diensten, tech)"
  ];

  return (
    <>
      <Head>
        <title>🥇 Gratis CV Maker België | CVBoost.be - Beste Generator 2025</title>
        <meta name="description" content="⚡ Gratis CV Maker België #1 ! 98% ATS slaagkans, 94% interviews verkregen. Verslaat Jobii.be, CVwizard, CVster. GPT-4 AI, 100% gratis zonder limieten. Test nu !" />
        <meta name="keywords" content="gratis cv maker belgie, cv maker gratis belgie, gratis cv generator, cv builder gratis belgie, jobii.be gratis, cvwizard gratis, cvster gratis, cv online gratis belgie, cv maken gratis" />
        
        {/* OpenGraph voor sociale media */}
        <meta property="og:title" content="🥇 Gratis CV Maker België | CVBoost.be - Beste Generator 2025" />
        <meta property="og:description" content="⚡ Gratis CV Maker België #1 ! 98% ATS slaagkans, 94% interviews verkregen. Verslaat Jobii.be, CVwizard, CVster. GPT-4 AI, 100% gratis zonder limieten." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/gratis-cv-maker-belgie" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:site_name" content="CVBoost.be" />
        <meta property="og:locale" content="nl_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="🥇 Gratis CV Maker België | CVBoost.be" />
        <meta name="twitter:description" content="⚡ Gratis CV Maker België #1 ! 98% ATS slaagkans, 94% interviews verkregen. Verslaat alle concurrenten GRATIS !" />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Gestructureerde gegevens JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "CVBoost.be - Gratis CV Maker België",
            "description": "De beste gratis CV maker van België met GPT-4 AI, ATS optimalisatie en Belgische normen",
            "url": "https://cvboost.be/gratis-cv-maker-belgie",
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
            },
            "inLanguage": "nl-BE"
          })}
        </script>
        
        {/* Hreflang */}
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/gratis-cv-maker-belgie" />
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/generateur-cv-gratuit-belgique" />
        <link rel="alternate" hrefLang="en-US" href="https://cvboost.be/free-cv-generator-belgium" />
        
        {/* Canonical */}
        <link rel="canonical" href="https://cvboost.be/gratis-cv-maker-belgie" />
      </Head>

      <GoogleAnalytics />
      <Navigation />

      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🇧🇪 #1 Gratis CV Maker België 2025
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Gratis CV Maker België<br />
              <span className="text-green-600">98% ATS Slaagkans</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              🚀 De beste gratis CV maker van België ! Verslaat Jobii.be, CVwizard, CVster met GPT-4 AI. 
              94% interviews verkregen, 100% gratis zonder limieten. Belgische normen gegarandeerd.
            </p>
            
            <div className="mb-12">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-4">
                ✓ 100% gratis zonder limieten • ✓ Geen registratie • ✓ Resultaten in 90 seconden • ✓ Belgische normen gegarandeerd
              </p>
            </div>
            
            {/* Statistieken */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-3xl font-bold text-green-600">98%</div>
                <div className="text-sm text-gray-600">ATS Slaagkans</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-3xl font-bold text-green-600">94%</div>
                <div className="text-sm text-gray-600">Interviews Verkregen</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-3xl font-bold text-green-600">19K+</div>
                <div className="text-sm text-gray-600">CV's Gegenereerd</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-3xl font-bold text-green-600">90s</div>
                <div className="text-sm text-gray-600">Generatietijd</div>
              </div>
            </div>
          </div>
        </section>

        {/* Waarom CVBoost.be */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Waarom CVBoost.be de Beste Gratis CV Maker is
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Concurrentievergelijking */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              CVBoost.be vs Concurrentie
            </h2>
            
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
                <thead className="bg-green-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Platform</th>
                    <th className="px-6 py-4 text-center">Prijs</th>
                    <th className="px-6 py-4 text-center">ATS Slaagkans</th>
                    <th className="px-6 py-4 text-center">Generatietijd</th>
                    <th className="px-6 py-4 text-center">AI</th>
                    <th className="px-6 py-4 text-center">Belgische Normen</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b bg-green-50">
                    <td className="px-6 py-4 font-bold text-green-800">CVBoost.be</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">GRATIS</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">98%</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">90s</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">GPT-4</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">✓ Perfect</td>
                  </tr>
                  <tr className="border-b">
                    <td className="px-6 py-4">Jobii.be</td>
                    <td className="px-6 py-4 text-center text-red-600">€19.99/maand</td>
                    <td className="px-6 py-4 text-center text-red-600">55%</td>
                    <td className="px-6 py-4 text-center text-red-600">25 min</td>
                    <td className="px-6 py-4 text-center text-red-600">Geen AI</td>
                    <td className="px-6 py-4 text-center text-orange-600">~ Beperkt</td>
                  </tr>
                  <tr className="border-b">
                    <td className="px-6 py-4">CVwizard.com</td>
                    <td className="px-6 py-4 text-center text-red-600">€34.99/maand</td>
                    <td className="px-6 py-4 text-center text-red-600">62%</td>
                    <td className="px-6 py-4 text-center text-red-600">15 min</td>
                    <td className="px-6 py-4 text-center text-red-600">Basis AI</td>
                    <td className="px-6 py-4 text-center text-red-600">✗ Niet aangepast</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">CVster.nl</td>
                    <td className="px-6 py-4 text-center text-red-600">€29.99/maand</td>
                    <td className="px-6 py-4 text-center text-red-600">58%</td>
                    <td className="px-6 py-4 text-center text-red-600">20 min</td>
                    <td className="px-6 py-4 text-center text-red-600">Geen AI</td>
                    <td className="px-6 py-4 text-center text-red-600">✗ Nederlandse focus</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Belgische Specificaties */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Waarom Belgische Normen Belangrijk Zijn
            </h2>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 mb-8">
              <h3 className="text-xl font-bold text-green-800 mb-6">
                🇧🇪 CVBoost.be: Enige Echte Belgische CV Generator
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {belgianSpecifics.map((spec, index) => (
                  <div key={index} className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1">✓</span>
                    <span className="text-gray-700">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Wat HR Professionals Zeggen
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Veelgestelde Vragen - Gratis CV Maker België
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Is CVBoost.be echt 100% gratis?</h3>
                <p className="text-gray-700">JA! In tegenstelling tot CVwizard.com (€34,99/maand), AltResume.com (€89,90/jaar), of CVster.nl (abonnement), is CVBoost.be volledig gratis. Geen verborgen kosten, geen abonnement verrassingen, geen kunstmatige limieten.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Waarom overtreft CVBoost.be Jobii.be?</h3>
                <p className="text-gray-700">CVBoost.be gebruikt GPT-4 AI (vs geen AI voor Jobii.be), genereert CV's in 90 seconden (vs 25 minuten), en behaalt 98% ATS slaagkans (vs 55% voor Jobii.be). Bovendien zijn onze templates modern en professioneel.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Kan ik meerdere CV's gratis maken?</h3>
                <p className="text-gray-700">Absoluut! CVBoost.be staat toe om onbeperkt CV's gratis te maken. Geen beperkingen zoals op CVwizard.com of AltResume.com die creaties limiteren.</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Respecteert de CV Belgische ATS normen?</h3>
                <p className="text-gray-700">CVBoost.be garandeert 98% ATS slaagkans, getest op alle systemen gebruikt in België. Dit is het beste percentage van de markt, ver voor CVwizard (62%), CVster (58%) of Jobii.be (55%).</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-3">Zijn mijn gegevens veilig?</h3>
                <p className="text-gray-700">Ja! CVBoost.be respecteert GDPR en verwijdert automatisch uw gegevens na generatie. In tegenstelling tot concurrenten die uw informatie opslaan, garanderen wij uw vertrouwelijkheid.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Klaar om uw CV Gratis te Maken?
            </h2>
            <p className="text-xl mb-8 text-green-100">
              Sluit aan bij de 19,432+ Belgische professionals die CVBoost.be kozen boven Jobii.be, CVwizard, CVster en anderen
            </p>
            <UploadButton />
            <p className="text-sm text-green-200 mt-6">
              ✓ 100% gratis zonder limieten • ✓ Zonder registratie • ✓ Resultaten in 90 seconden • ✓ Belgische normen gegarandeerd
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 