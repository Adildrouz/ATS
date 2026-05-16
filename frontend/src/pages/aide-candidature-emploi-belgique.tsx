import { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import UploadButton from '../components/UploadButton';
import Footer from '../components/Footer';

export default function AideCandidatureEmploiBelgique() {
  const [selectedService, setSelectedService] = useState(0);

  const services = [
    {
      name: 'Pack CV Complet',
      description: 'CV + Lettre + Profil LinkedIn',
      features: ['Analyse IA', 'Templates ATS', 'Optimisation mots-clés', 'Multi-formats'],
      price: 'Gratuit',
      premium: '29€'
    },
    {
      name: 'Coaching Entretien',
      description: 'Préparation entretiens personnalisée',
      features: ['Simulation IA', 'Questions sectorielles', 'Tips Belgique', 'Feedback détaillé'],
      price: '19€',
      premium: '49€'
    },
    {
      name: 'Stratégie Recherche',
      description: 'Plan action recherche emploi',
      features: ['Mapping marché', 'Ciblage entreprises', 'Timeline optimisée', 'Suivi KPIs'],
      price: '39€',
      premium: '79€'
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Analyse Profil',
      description: 'IA analyse vos compétences, expériences et objectifs',
      icon: '🔍',
      duration: '5 min'
    },
    {
      step: 2,
      title: 'Optimisation Documents',
      description: 'Création CV + lettre motivation adaptés au marché belge',
      icon: '📝',
      duration: '30 min'
    },
    {
      step: 3,
      title: 'Stratégie Recherche',
      description: 'Plan personnalisé : entreprises cibles, canaux, timing',
      icon: '🎯',
      duration: '45 min'
    },
    {
      step: 4,
      title: 'Préparation Entretiens',
      description: 'Coaching spécifique culture entreprise belge',
      icon: '🗣️',
      duration: '60 min'
    },
    {
      step: 5,
      title: 'Suivi & Ajustements',
      description: 'Accompagnement jusqu\'à l\'obtention du poste',
      icon: '📊',
      duration: 'Continu'
    }
  ];

  const belgiumSpecifics = [
    {
      aspect: 'Langues',
      importance: 'CRITIQUE',
      details: [
        'FR/NL selon région obligatoire',
        'Anglais avantage pour multinationales',
        'Certification langue valorisée',
        'Niveau précis dans CV'
      ]
    },
    {
      aspect: 'Culture Entreprise',
      importance: 'ÉLEVÉE',
      details: [
        'Hiérarchie moins marquée qu\'en France',
        'Consensus et discussion valorisés',
        'Ponctualité absolument critique',
        'Équilibre vie privée/pro respecté'
      ]
    },
    {
      aspect: 'Négociation Salaire',
      importance: 'IMPORTANTE',
      details: [
        'Salaire brut + avantages extralégaux',
        'Voiture société courante',
        'Tickets restaurant, assurance groupe',
        'Congés négociables selon expérience'
      ]
    },
    {
      aspect: 'Réseau Professionnel',
      importance: 'ÉLEVÉE',
      details: [
        'LinkedIn très utilisé en Belgique',
        'Événements networking sectoriels',
        'Recommandations internes valorisées',
        'Alumni networks actifs'
      ]
    }
  ];

  const successMetrics = [
    { metric: '92%', description: 'Taux de réponse positive', color: 'text-green-600' },
    { metric: '3.5x', description: 'Plus d\'entretiens obtenus', color: 'text-blue-600' },
    { metric: '67%', description: 'Augmentation salaire', color: 'text-purple-600' },
    { metric: '2.1 mois', description: 'Durée moyenne recherche', color: 'text-orange-600' }
  ];

  return (
    <>
      <Head>
        <title>Aide Candidature Emploi Belgique 2024 | Coach IA + Experts RH | CVBoost</title>
        <meta name="description" content="Aide complète candidature emploi Belgique. Coach IA + experts RH : CV, lettre, entretiens, stratégie. Culture belge, langues, négociation. 92% taux réussite." />
        <meta name="keywords" content="aide candidature emploi belgique, coach emploi belgique, recherche emploi belgique, entretien embauche belgique, cv lettre motivation belgique" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Aide Candidature Emploi Belgique | Coach IA + Experts RH" />
        <meta property="og:description" content="Aide complète pour candidature emploi en Belgique : IA + experts RH, culture belge, stratégie personnalisée. 92% taux réussite." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/aide-candidature-emploi-belgique" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Aide Candidature Emploi Belgique",
            "description": "Plateforme d'aide complète pour candidature emploi en Belgique",
            "url": "https://cvboost.be/aide-candidature-emploi-belgique",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "featureList": [
              "Coach IA personnalisé",
              "Experts RH Belgique",
              "Culture entreprise belge",
              "Stratégie recherche"
            ]
          })}
        </script>
      </Head>

      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Aide Candidature Emploi
              <span className="block text-indigo-600">Belgique 🇧🇪</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              <strong>Coach IA + Experts RH belges</strong> pour optimiser votre candidature. 
              CV, lettres, entretiens, culture d'entreprise, négociation. 
              <strong className="text-indigo-600">92% taux de réussite</strong>.
            </p>
            
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-3">
                📄 Uploadez votre CV → 🤖 IA + expert analysent → 🎯 Plan candidature sur mesure
              </p>
            </div>
          </div>

          {/* Success Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {successMetrics.map((metric, index) => (
              <div key={index} className="bg-white rounded-lg p-4 text-center shadow-md">
                <div className={`text-2xl font-bold ${metric.color}`}>{metric.metric}</div>
                <div className="text-sm text-gray-600">{metric.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Services d'Aide Candidature
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-lg p-6 shadow-lg border-2 cursor-pointer transition-all ${
                  selectedService === index ? 'border-indigo-500 shadow-xl' : 'border-gray-200'
                }`}
                onClick={() => setSelectedService(index)}
              >
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-lg font-bold text-green-600">{service.price}</div>
                    <div className="text-sm text-gray-500">Premium: {service.premium}</div>
                  </div>
                  
                  {selectedService === index && (
                    <div className="bg-indigo-100 rounded-full p-2">
                      <span className="text-indigo-600 text-sm font-semibold">Sélectionné</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Processus d'Accompagnement
          </h2>
          
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-indigo-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <div className="bg-indigo-600 text-white rounded-full w-8 h-8 mx-auto mb-2 flex items-center justify-center">
                  <span className="font-bold">{step.step}</span>
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                <div className="text-xs text-indigo-600 font-semibold">{step.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Belgium Specifics */}
      <section className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Spécificités Marché Belge
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {belgiumSpecifics.map((specific, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold">{specific.aspect}</h3>
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                    specific.importance === 'CRITIQUE' ? 'bg-red-100 text-red-800' :
                    specific.importance === 'ÉLEVÉE' ? 'bg-orange-100 text-orange-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {specific.importance}
                  </span>
                </div>
                
                <ul className="space-y-2">
                  {specific.details.map((detail, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-indigo-500 mr-2 mt-1">•</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Features */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Coaching Personnalisé Belgique
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-indigo-600">🤖 Coach IA Avancé</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Analyse sectorielle</strong> : Tendances marché belge</li>
                  <li>• <strong>Matching intelligent</strong> : Profil vs opportunités</li>
                  <li>• <strong>Optimisation continue</strong> : Ajustements temps réel</li>
                  <li>• <strong>Prédictions</strong> : Succès candidature par IA</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-green-600">👥 Experts RH Belgique</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Recruteurs actifs</strong> : Insights marché caché</li>
                  <li>• <strong>Culture d'entreprise</strong> : Codes belges spécifiques</li>
                  <li>• <strong>Négociation package</strong> : Salaire + avantages</li>
                  <li>• <strong>Réseau professionnel</strong> : Introductions ciblées</li>
                </ul>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">📊 Stratégie Données</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>KPIs candidature</strong> : Taux réponse, entretiens</li>
                  <li>• <strong>Benchmark sectoriel</strong> : Performance vs marché</li>
                  <li>• <strong>A/B testing</strong> : Versions CV/lettres optimales</li>
                  <li>• <strong>ROI formation</strong> : Impact certifications</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-purple-600">🎯 Suivi Personnalisé</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Dashboard temps réel</strong> : Progression candidature</li>
                  <li>• <strong>Feedback entretiens</strong> : Analyse post-entretien</li>
                  <li>• <strong>Ajustements tactiques</strong> : Pivot stratégie si besoin</li>
                  <li>• <strong>Support continu</strong> : Jusqu'à signature contrat</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Témoignages de Réussite
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="text-center mb-4">
                <h3 className="font-bold">Sophie, 32 ans</h3>
                <p className="text-sm text-gray-600">Marketing Manager</p>
              </div>
              <div className="text-sm mb-4">
                <div className="text-green-600 font-semibold">+45% salaire</div>
                <div className="text-blue-600">6 entretiens / 8 candidatures</div>
              </div>
              <p className="text-sm text-gray-700 italic">
                "Coach IA + expert RH m'ont aidée à négocier package complet. 
                Voiture société + 13ème mois bonus."
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="text-center mb-4">
                <h3 className="font-bold">Ahmed, 28 ans</h3>
                <p className="text-sm text-gray-600">Développeur Full-Stack</p>
              </div>
              <div className="text-sm mb-4">
                <div className="text-green-600 font-semibold">CDI en 3 semaines</div>
                <div className="text-blue-600">4 offres simultanées</div>
              </div>
              <p className="text-sm text-gray-700 italic">
                "Stratégie LinkedIn + CV technique optimisé. 
                Choix entre 4 offres startup belges."
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="text-center mb-4">
                <h3 className="font-bold">Marie, 45 ans</h3>
                <p className="text-sm text-gray-600">Reconversion RH</p>
              </div>
              <div className="text-sm mb-4">
                <div className="text-green-600 font-semibold">Reconversion réussie</div>
                <div className="text-blue-600">Formation + emploi 8 mois</div>
              </div>
              <p className="text-sm text-gray-700 italic">
                "Accompagnement formation FOREM + coaching entretiens. 
                RH Business Partner dans multinationale."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Commencez Votre Accompagnement Maintenant
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez les milliers de candidats accompagnés vers le succès en Belgique
          </p>
          
          <div className="bg-white rounded-lg p-6 max-w-2xl mx-auto">
            <UploadButton />
          </div>
          
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">🇧🇪</div>
              <div className="text-sm opacity-75">Experts locaux</div>
            </div>
            <div>
              <div className="text-2xl font-bold">92%</div>
              <div className="text-sm opacity-75">Taux de réussite</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0€</div>
              <div className="text-sm opacity-75">Évaluation gratuite</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
} 