import { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import UploadButton from '../components/UploadButton';
import Footer from '../components/Footer';

export default function MetiersEnTensionBelgique2024() {
  const [selectedRegion, setSelectedRegion] = useState(0);

  const regions = [
    {
      name: 'Flandre',
      flag: '🦁',
      jobs: [
        { title: 'Verpleegkundige', french: 'Infirmier', salary: '3200-4200€', demand: 'Critique', sector: 'Santé' },
        { title: 'Elektricien', french: 'Électricien', salary: '2800-4000€', demand: 'Très élevée', sector: 'Construction' },
        { title: 'Software ontwikkelaar', french: 'Développeur', salary: '3500-5500€', demand: 'Élevée', sector: 'IT' },
        { title: 'Schoonmaker', french: 'Agent d\'entretien', salary: '2300-2800€', demand: 'Critique', sector: 'Services' }
      ]
    },
    {
      name: 'Wallonie',
      flag: '🐓',
      jobs: [
        { title: 'Infirmier', french: 'Infirmier', salary: '3000-4000€', demand: 'Critique', sector: 'Santé' },
        { title: 'Mécanicien industriel', french: 'Mécanicien industriel', salary: '2800-3800€', demand: 'Élevée', sector: 'Industrie' },
        { title: 'Professeur secondaire', french: 'Professeur', salary: '2600-3600€', demand: 'Élevée', sector: 'Éducation' },
        { title: 'Chauffeur PL', french: 'Chauffeur poids lourd', salary: '2600-3200€', demand: 'Très élevée', sector: 'Transport' }
      ]
    },
    {
      name: 'Bruxelles',
      flag: '🏢',
      jobs: [
        { title: 'IT Support', french: 'Support informatique', salary: '3000-4000€', demand: 'Élevée', sector: 'IT' },
        { title: 'Aide-soignant', french: 'Aide-soignant', salary: '2400-3000€', demand: 'Critique', sector: 'Santé' },
        { title: 'Consultant', french: 'Consultant', salary: '3800-6000€', demand: 'Élevée', sector: 'Conseil' },
        { title: 'Agent sécurité', french: 'Agent de sécurité', salary: '2200-2800€', demand: 'Élevée', sector: 'Sécurité' }
      ]
    }
  ];

  const sectorsData = [
    {
      sector: '🏥 Santé & Soins',
      tension: 'CRITIQUE',
      jobs: ['Verpleegkundige/Infirmier', 'Aide-soignant', 'Kinésithérapeute', 'Pharmacien'],
      stats: { vacant: '15,000+', growth: '+15%', shortage: '85%' },
      requirements: 'Diplôme reconnu, langue région',
      salary: '2800-4500€'
    },
    {
      sector: '🔧 Construction & Technique',
      tension: 'TRÈS ÉLEVÉE',
      jobs: ['Électricien', 'Plombier', 'Technicien HVAC', 'Chef de chantier'],
      stats: { vacant: '12,000+', growth: '+12%', shortage: '78%' },
      requirements: 'Formation technique, permis',
      salary: '2600-4200€'
    },
    {
      sector: '💻 IT & Numérique',
      tension: 'ÉLEVÉE',
      jobs: ['Développeur', 'Data Analyst', 'IT Support', 'Cybersécurité'],
      stats: { vacant: '8,000+', growth: '+18%', shortage: '65%' },
      requirements: 'Compétences tech, certifications',
      salary: '3200-6000€'
    },
    {
      sector: '🚚 Transport & Logistique',
      tension: 'ÉLEVÉE',
      jobs: ['Chauffeur PL', 'Magasinier', 'Opérateur logistique'],
      stats: { vacant: '10,000+', growth: '+8%', shortage: '70%' },
      requirements: 'Permis C/CE, expérience',
      salary: '2400-3400€'
    }
  ];

  const pathways = [
    {
      job: 'Verpleegkundige/Infirmier',
      pathway: 'Diplôme infirmier (3 ans) OU Formation passerelle (18 mois)',
      organisme: 'Hautes Écoles / VDAB-FOREM',
      timeline: '18-36 mois',
      investment: '0-8000€',
      guarantee: '99% emploi'
    },
    {
      job: 'Développeur Web',
      pathway: 'Bootcamp coding (7 mois) OU Formation continue (12 mois)',
      organisme: 'BeCode / VDAB / Privé',
      timeline: '7-12 mois',
      investment: '0-6000€',
      guarantee: '92% emploi'
    },
    {
      job: 'Électricien',
      pathway: 'Apprentissage adulte (18 mois) OU Formation qualifiante',
      organisme: 'IFAPME / VDAB / FOREM',
      timeline: '12-24 mois',
      investment: '0-3000€',
      guarantee: '95% emploi'
    },
    {
      job: 'Agent d\'entretien',
      pathway: 'Formation courte (1-3 mois) + Certification',
      organisme: 'VDAB / FOREM / Actiris',
      timeline: '1-3 mois',
      investment: '0-500€',
      guarantee: '88% emploi'
    }
  ];

  return (
    <>
      <Head>
        <title>Métiers en Tension Belgique 2024 | Pénurie Emploi + Formations | CVBoost</title>
        <meta name="description" content="Liste complète métiers en tension Belgique 2024. Pénurie critique : santé, IT, construction. Formations, salaires, organismes. Emploi garanti secteurs porteurs." />
        <meta name="keywords" content="métiers en tension belgique 2024, métiers pénurie belgique, emploi garanti belgique, métiers demandés belgique, secteurs porteurs belgique" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Métiers en Tension Belgique 2024 | Pénurie Emploi + Formations" />
        <meta property="og:description" content="Découvrez les métiers en pénurie critique en Belgique : santé, IT, construction. Formations, salaires, emploi garanti." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/metiers-en-tension-belgique-2024" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Métiers en Tension Belgique 2024",
            "description": "Guide complet des métiers en pénurie en Belgique avec formations et opportunités",
            "url": "https://cvboost.be/metiers-en-tension-belgique-2024",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "featureList": [
              "Métiers en pénurie 2024",
              "Données par région",
              "Formations disponibles",
              "Salaires et perspectives"
            ]
          })}
        </script>
      </Head>

      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 via-white to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Métiers en Tension
              <span className="block text-red-600">Belgique 2024 🚨</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              <strong>Pénurie critique</strong> dans 4 secteurs clés : Santé, IT, Construction, Transport. 
              <strong className="text-red-600"> 45,000+ postes vacants</strong>, formations disponibles, 
              emploi garanti.
            </p>
            
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-3">
                📄 Analysez votre potentiel → 🎯 Métiers recommandés → 💼 Formation + emploi
              </p>
            </div>
          </div>

          {/* Stats Tension */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-white rounded-lg p-4 text-center shadow-md border-l-4 border-red-500">
              <div className="text-2xl font-bold text-red-600">45K+</div>
              <div className="text-sm text-gray-600">Postes vacants</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md border-l-4 border-orange-500">
              <div className="text-2xl font-bold text-orange-600">85%</div>
              <div className="text-sm text-gray-600">Pénurie santé</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md border-l-4 border-green-500">
              <div className="text-2xl font-bold text-green-600">95%</div>
              <div className="text-sm text-gray-600">Taux embauche</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md border-l-4 border-blue-500">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="text-sm text-gray-600">Régions impactées</div>
            </div>
          </div>
        </div>
      </section>

      {/* Secteurs en Tension */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Secteurs en Pénurie Critique
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {sectorsData.map((sector, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold">{sector.sector}</h3>
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                    sector.tension === 'CRITIQUE' ? 'bg-red-100 text-red-800' :
                    sector.tension === 'TRÈS ÉLEVÉE' ? 'bg-orange-100 text-orange-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {sector.tension}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                  <div className="text-center p-2 bg-red-50 rounded">
                    <div className="font-bold text-red-600">{sector.stats.vacant}</div>
                    <div className="text-gray-600">Postes vacants</div>
                  </div>
                  <div className="text-center p-2 bg-green-50 rounded">
                    <div className="font-bold text-green-600">{sector.stats.growth}</div>
                    <div className="text-gray-600">Croissance</div>
                  </div>
                  <div className="text-center p-2 bg-orange-50 rounded">
                    <div className="font-bold text-orange-600">{sector.stats.shortage}</div>
                    <div className="text-gray-600">Pénurie</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-700 mb-1">Métiers demandés :</div>
                    <div className="flex flex-wrap gap-1">
                      {sector.jobs.map((job, idx) => (
                        <span key={idx} className="text-xs bg-blue-100 text-blue-800 rounded px-2 py-1">
                          {job}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-sm">
                    <div className="text-gray-600">Prérequis : <span className="font-semibold">{sector.requirements}</span></div>
                    <div className="text-gray-600">Salaire : <span className="font-semibold text-green-600">{sector.salary}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Par Région */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Métiers en Tension par Région
          </h2>
          
          {/* Region Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg p-1 shadow-lg">
              {regions.map((region, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedRegion(index)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    selectedRegion === index
                      ? 'bg-red-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-red-600'
                  }`}
                >
                  {region.flag} {region.name}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Region Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regions[selectedRegion].jobs.map((job, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg border-l-4 border-red-500">
                <h3 className="text-lg font-bold mb-2">{job.title}</h3>
                {job.title !== job.french && (
                  <p className="text-sm text-gray-600 mb-3">({job.french})</p>
                )}
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Secteur :</span>
                    <span className="font-semibold">{job.sector}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Demande :</span>
                    <span className={`font-bold ${
                      job.demand === 'Critique' ? 'text-red-600' :
                      job.demand === 'Très élevée' ? 'text-orange-600' :
                      'text-yellow-600'
                    }`}>
                      {job.demand}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Salaire :</span>
                    <span className="font-bold text-green-600">{job.salary}</span>
                  </div>
                </div>
                
                <div className="mt-4 p-2 bg-red-50 rounded">
                  <div className="text-xs text-red-700 font-semibold">
                    {regions[selectedRegion].flag} Spécifique {regions[selectedRegion].name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parcours Formation */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Parcours Formation → Emploi Garanti
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {pathways.map((pathway, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-red-600">{pathway.job}</h3>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-700 mb-1">Parcours formation :</div>
                    <p className="text-sm text-gray-600">{pathway.pathway}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Organisme :</span>
                      <div className="font-semibold">{pathway.organisme}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Durée :</span>
                      <div className="font-semibold">{pathway.timeline}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Investissement :</span>
                      <div className="font-semibold text-green-600">{pathway.investment}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Garantie :</span>
                      <div className="font-semibold text-red-600">{pathway.guarantee}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Données Officielles */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Sources Officielles 2024
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">📊 Statbel</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>240,000 agents d'entretien</strong> recherchés</li>
                <li>• <strong>15,000 infirmiers</strong> manquants</li>
                <li>• <strong>12,000 électriciens</strong> en pénurie</li>
                <li>• <strong>Données trimestrielles</strong> actualisées</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-green-600">🏛️ VDAB/FOREM</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>Listes métiers en pénurie</strong> officielles</li>
                <li>• <strong>Formations prioritaires</strong> subventionnées</li>
                <li>• <strong>Taux insertion</strong> par formation</li>
                <li>• <strong>Projections 2024-2026</strong> emploi</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-orange-600">💼 Secteurs</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>Fédérations patronales</strong> : besoins RH</li>
                <li>• <strong>Syndicats</strong> : conditions sectorielles</li>
                <li>• <strong>Observatoires emploi</strong> : analyses</li>
                <li>• <strong>Entreprises</strong> : témoignages directs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Action Steps */}
      <section className="py-16 bg-yellow-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">
            Comment Profiter de Ces Opportunités ?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-4xl mb-4">1️⃣</div>
              <h3 className="font-bold mb-2">Identifiez Votre Match</h3>
              <p className="text-sm text-gray-600">Analysez vos compétences vs métiers en tension</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-4xl mb-4">2️⃣</div>
              <h3 className="font-bold mb-2">Planifiez la Formation</h3>
              <p className="text-sm text-gray-600">Sélectionnez parcours optimal VDAB/FOREM</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-4xl mb-4">3️⃣</div>
              <h3 className="font-bold mb-2">Garantissez l'Emploi</h3>
              <p className="text-sm text-gray-600">CV optimisé + candidature secteur en tension</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Profitez de la Pénurie Maintenant
          </h2>
          <p className="text-xl mb-8 opacity-90">
            45,000+ postes à pourvoir, formations gratuites, emploi garanti. Votre opportunité est ICI !
          </p>
          
          <div className="bg-white rounded-lg p-6 max-w-2xl mx-auto">
            <UploadButton />
          </div>
          
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">🚨</div>
              <div className="text-sm opacity-75">Pénurie critique</div>
            </div>
            <div>
              <div className="text-2xl font-bold">95%</div>
              <div className="text-sm opacity-75">Taux embauche</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0€</div>
              <div className="text-sm opacity-75">Formations gratuites</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
} 