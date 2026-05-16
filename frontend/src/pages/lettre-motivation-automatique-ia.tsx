import { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import UploadButton from '../components/UploadButton';
import Footer from '../components/Footer';

export default function LettreMotivationAutomatiqueIA() {
  const [selectedTemplate, setSelectedTemplate] = useState(0);

  const templates = [
    {
      name: 'Template Moderne',
      description: 'Design épuré, parfait pour startups et tech',
      preview: '📱 Modern'
    },
    {
      name: 'Template Classique',
      description: 'Style traditionnel pour grandes entreprises',
      preview: '🏢 Classic'
    },
    {
      name: 'Template Créatif',
      description: 'Original pour métiers créatifs et marketing',
      preview: '🎨 Creative'
    }
  ];

  const automationSteps = [
    {
      step: 1,
      title: 'Upload CV',
      description: 'Notre IA analyse automatiquement votre expérience',
      icon: '📄'
    },
    {
      step: 2,
      title: 'IA Analyse',
      description: 'Extraction des compétences et expériences clés',
      icon: '🤖'
    },
    {
      step: 3,
      title: 'Personnalisation',
      description: 'Adaptation automatique au poste et entreprise',
      icon: '🎯'
    },
    {
      step: 4,
      title: 'Génération',
      description: 'Lettre de motivation parfaite en 30 secondes',
      icon: '⚡'
    }
  ];

  const benefits = [
    {
      icon: '⚡',
      title: 'Génération Instantanée',
      description: 'Lettre de motivation en 30 secondes avec IA avancée'
    },
    {
      icon: '🎯',
      title: 'Personnalisation Automatique',
      description: 'Adaptation précise au poste et à l\'entreprise cible'
    },
    {
      icon: '💼',
      title: 'Templates Professionnels',
      description: '15+ modèles validés par des RH experts'
    },
    {
      icon: '🔄',
      title: 'Versions Multiples',
      description: 'Générez plusieurs versions pour optimiser vos chances'
    }
  ];

  return (
    <>
      <Head>
        <title>Lettre de Motivation Automatique IA 2024 | Génération Instantanée | CVBoost</title>
        <meta name="description" content="Créez votre lettre de motivation parfaite automatiquement avec notre IA. Génération en 30 secondes, personnalisation auto, templates pro. Gratuit + Premium." />
        <meta name="keywords" content="lettre motivation automatique, générateur lettre motivation ia, lettre motivation automatique gratuit, créer lettre motivation ia, lettre motivation personnalisée" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Lettre de Motivation Automatique IA | Génération Instantanée" />
        <meta property="og:description" content="IA révolutionnaire : créez votre lettre de motivation parfaite en 30 secondes. Personnalisation automatique, templates pro." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/lettre-motivation-automatique-ia" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Lettre de Motivation Automatique IA",
            "description": "Générateur automatique de lettres de motivation avec intelligence artificielle",
            "url": "https://cvboost.be/lettre-motivation-automatique-ia",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "featureList": [
              "Génération automatique IA",
              "Personnalisation intelligente",
              "Templates professionnels",
              "Export multiple formats"
            ]
          })}
        </script>
      </Head>

      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Lettre de Motivation 
              <span className="block text-purple-600">Automatique IA ⚡</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Notre <strong>IA révolutionnaire</strong> crée votre lettre de motivation parfaite en 
              <strong className="text-purple-600"> 30 secondes</strong>. Personnalisation automatique, 
              adaptation au poste, templates professionnels.
            </p>
            
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-3">
                📄 Uploadez votre CV → 🤖 IA analyse → ⚡ Lettre générée automatiquement
              </p>
            </div>
          </div>

          {/* Process Preview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {automationSteps.map((step, index) => (
              <div key={index} className="bg-white rounded-lg p-4 text-center shadow-md">
                <div className="text-3xl mb-2">{step.icon}</div>
                <div className="text-lg font-bold text-purple-600">Étape {step.step}</div>
                <div className="text-sm font-semibold">{step.title}</div>
                <div className="text-xs text-gray-600 mt-1">{step.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Pourquoi L'IA Automatique ?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Templates Automatiques Disponibles
          </h2>
          <p className="text-gray-600 text-center mb-12">
            L'IA sélectionne automatiquement le template optimal selon votre profil et le poste visé
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {templates.map((template, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-lg p-6 shadow-lg border-2 cursor-pointer transition-all ${
                  selectedTemplate === index ? 'border-purple-500 shadow-xl' : 'border-gray-200'
                }`}
                onClick={() => setSelectedTemplate(index)}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">{template.preview}</div>
                  <h3 className="text-xl font-bold mb-2">{template.name}</h3>
                  <p className="text-gray-600 text-sm">{template.description}</p>
                  
                  {selectedTemplate === index && (
                    <div className="mt-4 p-3 bg-purple-50 rounded-lg">
                      <p className="text-purple-700 text-sm font-semibold">
                        ✨ Template sélectionné par l'IA
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Comment Fonctionne L'IA Automatique ?
          </h2>
          
          <div className="space-y-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-purple-600">🧠 Analyse Intelligente</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Parsing CV</strong> : Extraction automatique expériences, compétences, formations</li>
                <li>• <strong>Analyse sectorielle</strong> : Identification du domaine et des mots-clés pertinents</li>
                <li>• <strong>Matching intelligent</strong> : Correspondance automatique avec le poste visé</li>
                <li>• <strong>Personnalisation</strong> : Adaptation du ton et du style selon l'entreprise</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">⚡ Génération Automatique</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Structure optimale</strong> : Introduction, développement, conclusion adaptés</li>
                <li>• <strong>Vocabulaire ciblé</strong> : Utilisation des termes spécifiques au secteur</li>
                <li>• <strong>Personnalisation entreprise</strong> : Recherche automatique d'infos sur l'entreprise</li>
                <li>• <strong>Call-to-action</strong> : Conclusion incitative adaptée au contexte</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-green-600">🎯 Optimisation Continue</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>A/B Testing</strong> : L'IA teste différentes approches automatiquement</li>
                <li>• <strong>Machine Learning</strong> : Amélioration continue basée sur les retours</li>
                <li>• <strong>Versions multiples</strong> : Génération de plusieurs variants pour tests</li>
                <li>• <strong>Feedback intégré</strong> : Prise en compte des réussites précédentes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Fonctionnalités IA Automatique
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 rounded-full p-3">
                  <span className="text-purple-600 font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold">Upload & Analyse Automatique</h3>
                  <p className="text-gray-600 text-sm">L'IA parse votre CV et extrait automatiquement toutes les informations pertinentes</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 rounded-full p-3">
                  <span className="text-purple-600 font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold">Personnalisation Intelligente</h3>
                  <p className="text-gray-600 text-sm">Adaptation automatique au secteur, poste et entreprise cible</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 rounded-full p-3">
                  <span className="text-purple-600 font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold">Génération Multi-Format</h3>
                  <p className="text-gray-600 text-sm">PDF, Word, texte brut - tous formats disponibles automatiquement</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3">
                  <span className="text-blue-600 font-bold">4</span>
                </div>
                <div>
                  <h3 className="font-semibold">Optimisation ATS</h3>
                  <p className="text-gray-600 text-sm">Format et mots-clés optimisés pour passer les filtres automatiques</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3">
                  <span className="text-blue-600 font-bold">5</span>
                </div>
                <div>
                  <h3 className="font-semibold">Versions Multiples</h3>
                  <p className="text-gray-600 text-sm">L'IA génère automatiquement plusieurs versions pour maximiser vos chances</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3">
                  <span className="text-blue-600 font-bold">6</span>
                </div>
                <div>
                  <h3 className="font-semibold">Amélioration Continue</h3>
                  <p className="text-gray-600 text-sm">L'IA apprend et s'améliore à chaque utilisation pour de meilleurs résultats</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Générez Votre Lettre Automatiquement
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez les milliers de candidats qui utilisent notre IA pour décrocher leur emploi
          </p>
          
          <div className="bg-white rounded-lg p-6 max-w-2xl mx-auto">
            <UploadButton />
          </div>
          
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">30s</div>
              <div className="text-sm opacity-75">Génération automatique</div>
            </div>
            <div>
              <div className="text-2xl font-bold">95%</div>
              <div className="text-sm opacity-75">Taux de satisfaction</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0€</div>
              <div className="text-sm opacity-75">Version de base gratuite</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
} 