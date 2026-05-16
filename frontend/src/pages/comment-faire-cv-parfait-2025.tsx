import React from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function CommentFaireCVParfait2025() {
  const steps = [
    {
      number: "1",
      title: "Choisir le bon format",
      description: "CV chronologique, fonctionnel ou hybride selon votre profil",
      details: ["Chronologique : pour parcours linéaire", "Fonctionnel : pour reconversion", "Hybride : pour profils expérimentés"]
    },
    {
      number: "2",
      title: "Structurer parfaitement",
      description: "Organisation logique et sections essentielles",
      details: ["Contact en en-tête", "Profil professionnel", "Expériences détaillées", "Compétences ciblées"]
    },
    {
      number: "3",
      title: "Optimiser pour ATS",
      description: "Passer les filtres automatiques des recruteurs",
      details: ["Mots-clés de l'offre", "Format simple", "Police standard", "Éviter images/tableaux"]
    },
    {
      number: "4",
      title: "Personnaliser le contenu",
      description: "Adapter chaque CV au poste visé",
      details: ["Titre accrocheur", "Missions pertinentes", "Compétences ciblées", "Résultats chiffrés"]
    }
  ];

  const commonMistakes = [
    {
      mistake: "CV trop long",
      solution: "Maximum 2 pages, 1 page pour débutants",
      impact: "❌ Perte d'attention recruteur"
    },
    {
      mistake: "Fautes d'orthographe",
      solution: "Relecture multiple + correcteur",
      impact: "❌ Éliminatoire immédiat"
    },
    {
      mistake: "Photo non professionnelle",
      solution: "Photo corporate ou pas de photo",
      impact: "❌ Première impression négative"
    },
    {
      mistake: "Expériences non détaillées",
      solution: "Missions concrètes + résultats chiffrés",
      impact: "❌ Manque de crédibilité"
    },
    {
      mistake: "CV générique",
      solution: "Personnalisation pour chaque poste",
      impact: "❌ Manque de pertinence"
    },
    {
      mistake: "Design trop créatif",
      solution: "Simplicité et lisibilité ATS",
      impact: "❌ Rejet automatique"
    }
  ];

  const sections = [
    {
      title: "En-tête Contact",
      importance: "Essentiel",
      content: "Nom, téléphone, email pro, LinkedIn, ville",
      tips: "Email professionnel obligatoire, LinkedIn à jour"
    },
    {
      title: "Profil Professionnel",
      importance: "Critique",
      content: "3-4 lignes résumant votre valeur ajoutée",
      tips: "Éviter 'Motivé, dynamique' - être spécifique"
    },
    {
      title: "Expérience Professionnelle",
      importance: "Central",
      content: "Entreprise, poste, dates, missions, résultats",
      tips: "Verbes d'action, chiffres, impact business"
    },
    {
      title: "Formation",
      importance: "Important",
      content: "Diplôme, école, année, mentions",
      tips: "Formations récentes en premier"
    },
    {
      title: "Compétences",
      importance: "Stratégique",
      content: "Hard skills + soft skills pertinents",
      tips: "Mots-clés de l'offre d'emploi"
    },
    {
      title: "Langues",
      importance: "Plus-value",
      content: "Niveau précis (A1-C2 ou CECRL)",
      tips: "Certifications si disponibles"
    }
  ];

  return (
    <>
      <Head>
        <title>Comment Faire un CV Parfait en 2025 | Guide Complet + Exemples</title>
        <meta name="description" content="Guide complet : comment faire un CV parfait en 2025. Étapes détaillées, exemples concrets, erreurs à éviter. Optimisation ATS, conseils RH experts. Gratuit." />
        <meta name="keywords" content="comment faire un cv, comment faire un cv parfait, faire un cv, créer un cv, rédiger un cv, cv parfait 2025, guide cv, conseils cv, cv professionnel" />
        
        {/* OpenGraph */}
        <meta property="og:title" content="Comment Faire un CV Parfait en 2025 | Guide Complet" />
        <meta property="og:description" content="Guide complet pour créer un CV parfait : étapes détaillées, exemples, erreurs à éviter. Optimisation ATS, conseils RH experts." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://cvboost.be/comment-faire-cv-parfait-2025" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Comment Faire un CV Parfait en 2025" />
        <meta name="twitter:description" content="Guide complet pour créer un CV parfait : étapes, exemples, conseils RH." />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "Comment Faire un CV Parfait en 2025",
            "description": "Guide complet pour créer un CV parfait : étapes détaillées, conseils d'experts RH, optimisation ATS",
            "url": "https://cvboost.be/comment-faire-cv-parfait-2025",
            "step": steps.map((step, index) => ({
              "@type": "HowToStep",
              "position": index + 1,
              "name": step.title,
              "text": step.description
            })),
            "totalTime": "PT2H",
            "supply": [
              {
                "@type": "HowToSupply",
                "name": "CVBoost.be générateur"
              }
            ],
            "tool": [
              {
                "@type": "HowToTool",
                "name": "CVBoost.be"
              }
            ]
          })}
        </script>
        
        <link rel="canonical" href="https://cvboost.be/comment-faire-cv-parfait-2025" />
      </Head>

      <GoogleAnalytics />
      <Navigation />

      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              📚 Guide Complet 2025
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Comment Faire un<br />
              <span className="text-purple-600">CV Parfait en 2025</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Guide complet étape par étape pour créer un CV parfait qui décroche des entretiens. 
              Conseils d'experts RH, optimisation ATS, exemples concrets et erreurs à éviter.
            </p>
            
            <div className="mb-12">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-4">
                ✓ Guide gratuit • ✓ Conseils experts • ✓ Optimisation ATS • ✓ Exemples concrets
              </p>
            </div>
          </div>
        </section>

        {/* Étapes pour créer un CV parfait */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Les 4 Étapes pour un CV Parfait
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-700 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <span className="text-purple-600 mr-2 mt-1">•</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Structure CV parfait */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Structure d'un CV Parfait
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sections.map((section, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-gray-900">{section.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      section.importance === 'Essentiel' ? 'bg-red-100 text-red-800' :
                      section.importance === 'Critique' ? 'bg-orange-100 text-orange-800' :
                      section.importance === 'Central' ? 'bg-yellow-100 text-yellow-800' :
                      section.importance === 'Important' ? 'bg-blue-100 text-blue-800' :
                      section.importance === 'Stratégique' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {section.importance}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">{section.content}</p>
                  <p className="text-xs text-gray-600 bg-gray-50 p-2 rounded italic">
                    💡 {section.tips}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Erreurs à éviter */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              6 Erreurs qui Tuent Votre CV
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {commonMistakes.map((item, index) => (
                <div key={index} className="bg-red-50 border border-red-200 rounded-xl p-6">
                  <div className="text-2xl mb-3">{item.impact}</div>
                  <h3 className="font-bold text-red-800 mb-2">{item.mistake}</h3>
                  <p className="text-sm text-gray-700 mb-3">
                    <strong>Solution :</strong> {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conseils ATS */}
        <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              🎯 Optimisation ATS : Passez les Filtres Automatiques
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">✅ À FAIRE</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3 mt-1">✓</span>
                    <span>Utiliser les mots-clés exacts de l'offre d'emploi</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3 mt-1">✓</span>
                    <span>Format PDF ou Word standard</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3 mt-1">✓</span>
                    <span>Polices classiques (Arial, Times, Calibri)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3 mt-1">✓</span>
                    <span>Sections clairement titrees</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-3 mt-1">✓</span>
                    <span>Dates au format MM/AAAA</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4">❌ À ÉVITER</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3 mt-1">✗</span>
                    <span>Images, graphiques, colonnes complexes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3 mt-1">✗</span>
                    <span>En-têtes et pieds de page</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3 mt-1">✗</span>
                    <span>Tableaux pour organiser le contenu</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3 mt-1">✗</span>
                    <span>Polices fantaisie ou trop petites</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3 mt-1">✗</span>
                    <span>Acronymes sans explication</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Questions Fréquentes sur le CV Parfait
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold mb-3">Quelle est la longueur idéale d'un CV en 2025 ?</h3>
                <p className="text-gray-700">1 page pour les débutants (0-3 ans d'expérience), 2 pages maximum pour les profils expérimentés. Au-delà, le recruteur perd l'attention. La concision est la clé du CV parfait.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold mb-3">Faut-il mettre une photo sur son CV ?</h3>
                <p className="text-gray-700">En France/Belgique, la photo n'est pas obligatoire. Si vous en mettez une, elle doit être professionnelle (costume/tailleur, fond neutre). Évitez les selfies ou photos décontractées.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold mb-3">Comment personnaliser son CV pour chaque offre ?</h3>
                <p className="text-gray-700">Adaptez le titre, le profil professionnel et les compétences clés. Utilisez les mots-clés exacts de l'offre. Mettez en avant les expériences les plus pertinentes pour le poste visé.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold mb-3">Que faire si on a des trous dans son parcours ?</h3>
                <p className="text-gray-700">Soyez transparent mais positif. Mettez en avant les formations, projets personnels, bénévolat ou voyages formateurs. L'honnêteté est préférable aux tentatives de camouflage.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold mb-3">CVBoost.be peut-il m'aider à créer un CV parfait ?</h3>
                <p className="text-gray-700">Oui ! CVBoost.be utilise l'IA GPT-4 pour créer automatiquement un CV parfait optimisé ATS. Il respecte toutes les bonnes pratiques 2025 et s'adapte à votre profil en 90 secondes.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Créez Votre CV Parfait Maintenant
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Utilisez CVBoost.be pour appliquer automatiquement tous ces conseils et créer un CV parfait en 90 secondes
            </p>
            <UploadButton />
            <p className="text-sm text-gray-500 mt-6">
              ✓ Optimisation ATS automatique • ✓ Conseils intégrés • ✓ Templates professionnels • ✓ 100% gratuit
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 