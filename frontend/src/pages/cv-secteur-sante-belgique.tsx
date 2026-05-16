import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function CVSecteurSanteBelgique() {
  return (
    <>
      <Head>
        {/* SEO optimisé secteur santé */}
        <title>CV Secteur Santé Belgique 2024 | Infirmier, Médecin, Aide-Soignant</title>
        <meta name="description" content="Créez votre CV secteur santé en Belgique avec notre IA spécialisée. Modèles pour infirmiers, médecins, aide-soignants. Reconnu par les hôpitaux belges." />
        <meta name="keywords" content="cv infirmier belgique, cv médecin belgique, cv aide soignant, cv secteur santé, emploi santé belgique, CHU belgique, clinique emploi" />
        
        {/* Schema.org spécialisé santé */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "CV Secteur Santé Belgique 2024",
            "description": "Générateur CV spécialisé secteur santé belge avec IA. Modèles infirmiers, médecins, aide-soignants reconnus par CHU et cliniques.",
            "url": "https://cvboost.be/cv-secteur-sante-belgique",
            "mainEntity": {
              "@type": "Service",
              "name": "CVBoost Secteur Santé",
              "description": "Service de génération CV pour professionnels de santé en Belgique",
              "provider": {
                "@type": "Organization",
                "name": "CVBoost by Coden"
              },
              "areaServed": {
                "@type": "Country",
                "name": "Belgium"
              },
              "audience": {
                "@type": "Audience",
                "audienceType": "Healthcare Professionals"
              }
            },
            "specialty": [
              "Infirmier",
              "Médecin",
              "Aide-soignant",
              "Kinésithérapeute",
              "Pharmacien",
              "Dentiste",
              "Sage-femme"
            ]
          })}
        </script>
        
        {/* Hreflang */}
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/cv-secteur-sante-belgique" />
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/cv-zorg-sector-belgie" />
        <link rel="alternate" hrefLang="en-US" href="https://cvboost.be/cv-healthcare-sector-belgium" />
        <link rel="canonical" href="https://cvboost.be/cv-secteur-sante-belgique" />
        
        {/* Open Graph */}
        <meta property="og:title" content="CV Secteur Santé Belgique 2024 | Infirmier, Médecin, Aide-Soignant" />
        <meta property="og:description" content="Créez votre CV secteur santé en Belgique avec notre IA spécialisée. Modèles pour infirmiers, médecins, aide-soignants. Reconnu par les hôpitaux belges." />
        <meta property="og:url" content="https://cvboost.be/cv-secteur-sante-belgique" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_BE" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
        {/* Header avec navigation */}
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
                <Link href="/metiers-en-tension-belgique-2024" className="text-gray-600 hover:text-blue-600">
                  Métiers en Tension
                </Link>
                <Link href="/aide-candidature-emploi-belgique" className="text-gray-600 hover:text-blue-600">
                  Aide CV
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              🏥 CV Secteur Santé Belgique 2024
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Créez votre CV professionnel pour le secteur de la santé en Belgique avec notre IA spécialisée. 
              Modèles reconnus par les CHU, cliniques et maisons de repos belges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/" 
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Créer mon CV Santé
              </Link>
              <Link 
                href="/cv-europass-belgique-gratuit" 
                className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Format Europass
              </Link>
            </div>
          </div>
        </section>

        {/* Métiers Santé */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              📋 Métiers Santé Pris en Charge
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  metier: "Infirmier/Infirmière",
                  description: "CV spécialisé pour infirmiers hospitaliers, libéraux, domicile",
                  secteurs: ["CHU", "Cliniques", "Maisons de repos", "Soins à domicile"],
                  tension: "🔥 Très forte demande"
                },
                {
                  metier: "Médecin Généraliste",
                  description: "CV pour médecins généralistes, spécialistes, urgentistes",
                  secteurs: ["Cabinets médicaux", "Hôpitaux", "Maisons médicales", "Gardes"],
                  tension: "🔥 Forte demande"
                },
                {
                  metier: "Aide-Soignant",
                  description: "CV pour aide-soignants, auxiliaires de vie, assistants de soins",
                  secteurs: ["Maisons de repos", "Hôpitaux", "Aide familiale", "Handicap"],
                  tension: "🔥 Très forte demande"
                },
                {
                  metier: "Kinésithérapeute",
                  description: "CV pour kinésithérapeutes, ostéopathes, rééducateurs",
                  secteurs: ["Cabinets libéraux", "Centres de revalidation", "Sport", "Pédiatrie"],
                  tension: "🔥 Forte demande"
                },
                {
                  metier: "Pharmacien",
                  description: "CV pour pharmaciens d'officine, hospitaliers, industriels",
                  secteurs: ["Officines", "Hôpitaux", "Industrie pharma", "Contrôle qualité"],
                  tension: "🟡 Demande modérée"
                },
                {
                  metier: "Sage-femme",
                  description: "CV pour sages-femmes, maternités, consultations",
                  secteurs: ["Maternités", "Consultations libérales", "Planning familial", "PMI"],
                  tension: "🔥 Forte demande"
                }
              ].map((metier, index) => (
                <div key={index} className="bg-blue-50 rounded-lg p-6 border border-blue-100">
                  <h3 className="text-xl font-bold text-blue-800 mb-3">{metier.metier}</h3>
                  <p className="text-gray-700 mb-4">{metier.description}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Secteurs :</h4>
                    <ul className="text-sm text-gray-600">
                      {metier.secteurs.map((secteur, i) => (
                        <li key={i} className="mb-1">• {secteur}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-sm font-semibold text-green-600">{metier.tension}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Spécificités Santé Belgique */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🇧🇪 Spécificités Secteur Santé Belgique
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">📜 Agréments & Diplômes</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Agrément INAMI obligatoire</li>
                  <li>• Équivalence diplômes étrangers</li>
                  <li>• Visa médical pour non-UE</li>
                  <li>• Formation continue obligatoire</li>
                  <li>• Assurance responsabilité civile</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🏥 Employeurs Principaux</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• CHU (Centres Hospitaliers Universitaires)</li>
                  <li>• Cliniques privées</li>
                  <li>• Maisons de repos et de soins</li>
                  <li>• Mutuelles et assurances</li>
                  <li>• Services publics de santé</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">💰 Barèmes & Salaires</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Barèmes fonction publique</li>
                  <li>• Conventions collectives sectorielles</li>
                  <li>• Primes de pénibilité</li>
                  <li>• Indemnités garde/astreinte</li>
                  <li>• Avantages sociaux spécifiques</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🌍 Reconnaissance Européenne</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Directive européenne 2005/36/CE</li>
                  <li>• Mobilité professionnelle UE</li>
                  <li>• Europass secteur santé</li>
                  <li>• Reconnaissance automatique</li>
                  <li>• Stages européens validés</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Santé */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              ❓ FAQ CV Secteur Santé Belgique
            </h2>
            <div className="space-y-8">
              {[
                {
                  question: "Comment adapter mon CV aux spécificités du secteur santé belge ?",
                  answer: "Notre IA intègre automatiquement les exigences sectorielles : agréments INAMI, formations continues, expériences cliniques, compétences techniques spécialisées et connaissance des protocoles belges."
                },
                {
                  question: "Faut-il mentionner son agrément INAMI sur le CV ?",
                  answer: "Oui, absolument ! L'agrément INAMI est obligatoire pour exercer en Belgique. Mentionnez votre numéro d'agrément, votre statut (conventionné/non-conventionné) et vos droits d'exercice."
                },
                {
                  question: "Comment valoriser mon expérience européenne en santé ?",
                  answer: "Utilisez le format Europass reconnu par les autorités belges. Détaillez vos équivalences de diplômes, stages Erasmus, formations européennes et expériences dans d'autres pays UE."
                },
                {
                  question: "Quelles compétences techniques mettre en avant ?",
                  answer: "Privilégiez les compétences recherchées : maîtrise des logiciels hospitaliers belges, protocoles COVID, gestion de la douleur, soins palliatifs, urgences, et langues (FR/NL obligatoires)."
                },
                {
                  question: "Comment présenter mes formations continues ?",
                  answer: "Listez toutes vos formations post-diplôme, attestations, colloques, congrès médicaux. En Belgique, la formation continue est obligatoire et très valorisée par les employeurs."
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
        <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              🚀 Créez votre CV Santé Parfait
            </h2>
            <p className="text-xl mb-8">
              Rejoignez les 1,200+ professionnels de santé qui ont décroché leur emploi grâce à CVBoost
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/" 
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Créer mon CV Maintenant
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