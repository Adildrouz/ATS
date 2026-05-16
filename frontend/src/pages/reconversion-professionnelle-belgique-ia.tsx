import { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import UploadButton from '../components/UploadButton';
import Footer from '../components/Footer';

export default function ReconversionProfessionnelleBelgiqueIA() {
  const [selectedPath, setSelectedPath] = useState(0);

  const reconversionPaths = [
    {
      from: 'Secteur Privé',
      to: 'Santé & Soins',
      duration: '6-18 mois',
      investment: '2000-8000€',
      roi: 'Très élevé',
      demand: 'Pénurie critique'
    },
    {
      from: 'Commerce/Vente',
      to: 'IT & Tech',
      duration: '3-12 mois',
      investment: '1500-6000€',
      roi: 'Excellent',
      demand: '+18% en 2024'
    },
    {
      from: 'Administration',
      to: 'Éducation/Formation',
      duration: '6-24 mois',
      investment: '3000-12000€',
      roi: 'Bon',
      demand: '+6% en 2024'
    }
  ];

  const formations = [
    {
      organisme: 'VDAB (Flandre)',
      programmes: ['Reconversion digitale', 'Santé & soins', 'Construction'],
      durée: '3-18 mois',
      coût: 'Gratuit + allocations',
      contact: 'vdab.be'
    },
    {
      organisme: 'FOREM (Wallonie)',
      programmes: ['Formation qualifiante', 'Stages en entreprise', 'Accompagnement'],
      durée: '6-24 mois',
      coût: 'Gratuit + indemnités',
      contact: 'forem.be'
    },
    {
      organisme: 'Actiris (Bruxelles)',
      programmes: ['Formation dual', 'Apprentissage', 'Insertion'],
      durée: '4-12 mois',
      coût: 'Gratuit + aide',
      contact: 'actiris.brussels'
    },
    {
      organisme: 'IFAPME',
      programmes: ['Apprentissage adulte', 'Chef d\'entreprise', 'Perfectionnement'],
      durée: '1-3 ans',
      coût: 'Minerval réduit',
      contact: 'ifapme.be'
    }
  ];

  const sectorsGrowth = [
    {
      sector: '🏥 Santé & Soins',
      growth: '+15%',
      jobs: ['Verpleegkundige', 'Aide-soignant', 'Kinésithérapeute'],
      training: '6-18 mois',
      salary: '2800-4200€'
    },
    {
      sector: '💻 Numérique',
      growth: '+18%',
      jobs: ['Développeur', 'Data analyst', 'IT support'],
      training: '3-12 mois',
      salary: '3200-5800€'
    },
    {
      sector: '🔧 Technique',
      growth: '+12%',
      jobs: ['Électricien', 'Technicien', 'Mécanicien'],
      training: '6-24 mois',
      salary: '2600-4000€'
    },
    {
      sector: '📚 Éducation',
      growth: '+6%',
      jobs: ['Professeur', 'Formateur', 'Éducateur'],
      training: '12-36 mois',
      salary: '2400-3800€'
    }
  ];

  return (
    <>
      <Head>
        <title>Reconversion Professionnelle Belgique IA 2024 | Formation & Transition Carrière | CVBoost</title>
        <meta name="description" content="Votre reconversion professionnelle en Belgique avec IA. Analyse personnalisée, formations VDAB/FOREM, secteurs porteurs, plan transition sur mesure. Gratuit." />
        <meta name="keywords" content="reconversion professionnelle belgique, changement carrière belgique, formation adulte belgique, vdab forem reconversion, métiers avenir belgique" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Reconversion Professionnelle Belgique IA | Formation & Transition" />
        <meta property="og:description" content="IA spécialisée reconversion Belgique : analyse personnalisée, formations VDAB/FOREM, secteurs porteurs, plan transition sur mesure." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/reconversion-professionnelle-belgique-ia" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Reconversion Professionnelle Belgique IA",
            "description": "Plateforme IA pour la reconversion professionnelle en Belgique",
            "url": "https://cvboost.be/reconversion-professionnelle-belgique-ia",
            "applicationCategory": "EducationalApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "featureList": [
              "Analyse IA personnalisée",
              "Formations VDAB/FOREM",
              "Secteurs porteurs Belgique",
              "Plan transition sur mesure"
            ]
          })}
        </script>
      </Head>

      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Reconversion Professionnelle
              <span className="block text-green-600">Belgique IA 🚀</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Notre <strong>IA spécialisée Belgique</strong> analyse votre profil et crée votre 
              <strong className="text-green-600"> plan de reconversion personnalisé</strong>. 
              Formations VDAB/FOREM, secteurs porteurs, transition optimisée.
            </p>
            
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-3">
                📄 Analysez votre profil → 🤖 IA calcule vos options → 🎯 Plan personnalisé
              </p>
            </div>
          </div>

          {/* Stats Belgium Reconversion */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-green-600">760</div>
              <div className="text-sm text-gray-600">Recherches/mois</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-blue-600">40+</div>
              <div className="text-sm text-gray-600">Parcours analysés</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-purple-600">4</div>
              <div className="text-sm text-gray-600">Organismes partenaires</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-orange-600">85%</div>
              <div className="text-sm text-gray-600">Taux de réussite</div>
            </div>
          </div>
        </div>
      </section>

      {/* Parcours Reconversion */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Parcours de Reconversion Populaires
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {reconversionPaths.map((path, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-lg p-6 shadow-lg border-2 cursor-pointer transition-all ${
                  selectedPath === index ? 'border-green-500 shadow-xl' : 'border-gray-200'
                }`}
                onClick={() => setSelectedPath(index)}
              >
                <div className="text-center mb-4">
                  <div className="text-gray-600 text-sm">DE</div>
                  <div className="text-lg font-bold">{path.from}</div>
                  <div className="text-2xl my-2">⬇️</div>
                  <div className="text-gray-600 text-sm">VERS</div>
                  <div className="text-lg font-bold text-green-600">{path.to}</div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Durée :</span>
                    <span className="font-semibold">{path.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Investissement :</span>
                    <span className="font-semibold">{path.investment}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">ROI :</span>
                    <span className="font-semibold text-green-600">{path.roi}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Demande :</span>
                    <span className="font-semibold text-blue-600">{path.demand}</span>
                  </div>
                </div>
                
                {selectedPath === index && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <p className="text-green-700 text-sm font-semibold">
                      ✨ Parcours recommandé par l'IA
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secteurs Porteurs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Secteurs Porteurs pour Reconversion
          </h2>
          <p className="text-gray-600 text-center mb-12">
            L'IA analyse la demande du marché belge pour identifier vos meilleures opportunités
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectorsGrowth.map((sector, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg border-l-4 border-green-500">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-bold mb-2">{sector.sector}</h3>
                  <div className="text-2xl font-bold text-green-600">{sector.growth}</div>
                  <div className="text-xs text-gray-500">Croissance prévue</div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-700 mb-1">Métiers clés :</div>
                    {sector.jobs.map((job, idx) => (
                      <div key={idx} className="text-xs bg-gray-100 rounded px-2 py-1 inline-block mr-1 mb-1">
                        {job}
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-sm">
                    <div className="text-gray-600">Formation : <span className="font-semibold">{sector.training}</span></div>
                    <div className="text-gray-600">Salaire : <span className="font-semibold text-blue-600">{sector.salary}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formations Belgique */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Organismes de Formation Belgique
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {formations.map((formation, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{formation.organisme}</h3>
                  <span className="text-blue-600 text-sm font-semibold">{formation.contact}</span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-700 mb-2">Programmes disponibles :</div>
                    <div className="space-y-1">
                      {formation.programmes.map((prog, idx) => (
                        <div key={idx} className="text-sm bg-green-100 rounded px-3 py-1">
                          • {prog}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Durée :</span>
                      <div className="font-semibold">{formation.durée}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Coût :</span>
                      <div className="font-semibold text-green-600">{formation.coût}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processus IA */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Comment l'IA Planifie Votre Reconversion
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-green-600 font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold">Analyse Profil Actuel</h3>
                  <p className="text-gray-600 text-sm">Extraction compétences, expériences, formations de votre CV</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-green-600 font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold">Évaluation Transférabilité</h3>
                  <p className="text-gray-600 text-sm">Calcul des compétences transférables vers nouveaux métiers</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-green-600 font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold">Matching Secteurs Porteurs</h3>
                  <p className="text-gray-600 text-sm">Correspondance avec secteurs en croissance en Belgique</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-blue-600 font-bold">4</span>
                </div>
                <div>
                  <h3 className="font-semibold">Plan Formation Personnalisé</h3>
                  <p className="text-gray-600 text-sm">Sélection formations optimales VDAB/FOREM selon votre profil</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-blue-600 font-bold">5</span>
                </div>
                <div>
                  <h3 className="font-semibold">Timeline & Budget</h3>
                  <p className="text-gray-600 text-sm">Planification détaillée avec coûts et durées réalistes</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-blue-600 font-bold">6</span>
                </div>
                <div>
                  <h3 className="font-semibold">Documents Transition</h3>
                  <p className="text-gray-600 text-sm">CV optimisé nouveau secteur + lettre motivation adaptée</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages Belgique */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Avantages Reconversion en Belgique
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-green-600">💰 Financements Publics</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>VDAB/FOREM</strong> : Formations gratuites + allocations</li>
                <li>• <strong>Congé-éducation</strong> : 130h/an payées par employeur</li>
                <li>• <strong>Chèques formation</strong> : Réduction 50% coût formation</li>
                <li>• <strong>Crédit temps</strong> : Temps partiel pour étudier</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">🎯 Marché Favorable</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>Métiers en pénurie</strong> : Accès facilité</li>
                <li>• <strong>Multilinguisme</strong> : Avantage compétitif FR/NL/EN</li>
                <li>• <strong>Proximité UE</strong> : Mobilité européenne</li>
                <li>• <strong>Secteurs innovants</strong> : Tech, santé, green</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-purple-600">🤝 Accompagnement</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>Conseiller dédié</strong> : Suivi personnalisé</li>
                <li>• <strong>Bilan compétences</strong> : Évaluation gratuite</li>
                <li>• <strong>Stages entreprise</strong> : Expérience pratique</li>
                <li>• <strong>Réseau professionnel</strong> : Mise en relation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Commencez Votre Reconversion Maintenant
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez les milliers de belges qui ont réussi leur transition professionnelle avec notre IA
          </p>
          
          <div className="bg-white rounded-lg p-6 max-w-2xl mx-auto">
            <UploadButton />
          </div>
          
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">🇧🇪</div>
              <div className="text-sm opacity-75">Spécialisé Belgique</div>
            </div>
            <div>
              <div className="text-2xl font-bold">85%</div>
              <div className="text-sm opacity-75">Taux de réussite</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0€</div>
              <div className="text-sm opacity-75">Analyse gratuite</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
} 