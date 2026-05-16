import { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import UploadButton from '../components/UploadButton';
import Footer from '../components/Footer';

export default function FormationRapideEmploiBelgique() {
  const [selectedDuration, setSelectedDuration] = useState(0);

  const quickTrainings = [
    {
      duration: '1-3 mois',
      category: 'Express',
      trainings: [
        { name: 'IT Support', employer: '95%', salary: '2800-3500€', organisme: 'VDAB/Actiris' },
        { name: 'Aide-soignant', employer: '98%', salary: '2400-3000€', organisme: 'FOREM/VDAB' },
        { name: 'Chauffeur poids lourd', employer: '90%', salary: '2600-3200€', organisme: 'IFAPME' },
        { name: 'Agent sécurité', employer: '85%', salary: '2200-2800€', organisme: 'Privé/VDAB' }
      ]
    },
    {
      duration: '3-6 mois',
      category: 'Accéléré',
      trainings: [
        { name: 'Développeur web', employer: '92%', salary: '3200-4500€', organisme: 'BeCode/VDAB' },
        { name: 'Électricien', employer: '94%', salary: '2800-4000€', organisme: 'IFAPME/FOREM' },
        { name: 'Comptable assistant', employer: '88%', salary: '2600-3400€', organisme: 'VDAB/FOREM' },
        { name: 'Technicien HVAC', employer: '96%', salary: '3000-4200€', organisme: 'IFAPME' }
      ]
    },
    {
      duration: '6-12 mois',
      category: 'Intensif',
      trainings: [
        { name: 'Infirmier breveté', employer: '99%', salary: '3200-4200€', organisme: 'Hautes Écoles' },
        { name: 'Data Analyst', employer: '90%', salary: '3500-5000€', organisme: 'VDAB/Privé' },
        { name: 'Technicien médical', employer: '95%', salary: '3000-4000€', organisme: 'FOREM' },
        { name: 'Gestionnaire paie', employer: '87%', salary: '2800-3800€', organisme: 'VDAB/FOREM' }
      ]
    }
  ];

  const organismes = [
    {
      name: 'VDAB (Flandre)',
      specialite: 'Formation technique & numérique',
      avantages: ['Gratuit', 'Allocations', 'Stages entreprise', 'Suivi 6 mois'],
      formations: '200+ programmes',
      contact: 'vdab.be',
      durée: '1-18 mois'
    },
    {
      name: 'FOREM (Wallonie)',
      specialite: 'Reconversion & qualification',
      avantages: ['Gratuit', 'Indemnités', 'Accompagnement', 'Certification'],
      formations: '150+ programmes',
      contact: 'forem.be',
      durée: '2-24 mois'
    },
    {
      name: 'IFAPME',
      specialite: 'Apprentissage adulte',
      avantages: ['Dual training', 'Rémunération', 'Alternance', 'Diplôme'],
      formations: '180+ métiers',
      contact: 'ifapme.be',
      durée: '1-3 ans'
    },
    {
      name: 'BeCode (Tech)',
      specialite: 'Coding bootcamp',
      avantages: ['Intensif', 'Job guarantee', 'Projets réels', 'Réseau'],
      formations: 'Web, Data, Cyber',
      contact: 'becode.org',
      durée: '7 mois'
    }
  ];

  const successStories = [
    {
      name: 'Sarah, 34 ans',
      from: 'Vendeuse',
      to: 'Développeuse web',
      formation: 'BeCode - 7 mois',
      salary: '+60% salaire',
      testimonial: 'Formation intensive mais très efficace. Emploi trouvé avant la fin !'
    },
    {
      name: 'Marc, 28 ans',
      from: 'Chômeur',
      to: 'Électricien',
      formation: 'IFAPME - 18 mois',
      salary: '3400€/mois',
      testimonial: 'Alternance parfaite. Embauché dans l\'entreprise de stage.'
    },
    {
      name: 'Fatima, 41 ans',
      from: 'Administration',
      to: 'Aide-soignante',
      formation: 'VDAB - 12 mois',
      salary: 'CDI direct',
      testimonial: 'Métier gratifiant avec sécurité d\'emploi garantie.'
    }
  ];

  return (
    <>
      <Head>
        <title>Formation Rapide Emploi Belgique 2024 | Métiers Garantis 3-12 mois | CVBoost</title>
        <meta name="description" content="Formations rapides qui mènent à l'emploi en Belgique. VDAB, FOREM, IFAPME. Métiers en tension, taux insertion 90%+, salaires 2800-5000€. Gratuit + allocations." />
        <meta name="keywords" content="formation rapide emploi belgique, formation courte belgique, vdab formation, forem formation, métier rapide belgique, reconversion express" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Formation Rapide Emploi Belgique | Métiers Garantis 3-12 mois" />
        <meta property="og:description" content="Formations express qui mènent directement à l'emploi : IT, santé, technique. Taux insertion 90%+, salaires attractifs, organismes publics." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/formation-rapide-emploi-belgique" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Formation Rapide Emploi Belgique",
            "description": "Plateforme de formations rapides menant à l'emploi en Belgique",
            "url": "https://cvboost.be/formation-rapide-emploi-belgique",
            "applicationCategory": "EducationalApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "featureList": [
              "Formations 1-12 mois",
              "Taux insertion 90%+",
              "Organismes publics",
              "Métiers en tension"
            ]
          })}
        </script>
      </Head>

      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Formation Rapide Emploi
              <span className="block text-orange-600">Belgique ⚡</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              <strong>Formations express 1-12 mois</strong> qui mènent directement à l'emploi. 
              Métiers en tension, <strong className="text-orange-600">taux insertion 90%+</strong>, 
              organismes publics gratuits + allocations.
            </p>
            
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-3">
                📄 Analysez votre profil → 🎯 Formations recommandées → 💼 Emploi garanti
              </p>
            </div>
          </div>

          {/* Stats Formation Rapide */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-orange-600">440</div>
              <div className="text-sm text-gray-600">Recherches/mois</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-green-600">90%+</div>
              <div className="text-sm text-gray-600">Taux insertion</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-blue-600">30+</div>
              <div className="text-sm text-gray-600">Formations disponibles</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-purple-600">3-12</div>
              <div className="text-sm text-gray-600">Mois formation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Formations par Durée */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Formations par Durée & Garantie Emploi
          </h2>
          
          {/* Duration Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg p-1 shadow-lg">
              {quickTrainings.map((training, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDuration(index)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    selectedDuration === index
                      ? 'bg-orange-600 text-white shadow-md'
                      : 'text-gray-600 hover:text-orange-600'
                  }`}
                >
                  {training.duration}
                  <div className="text-xs">{training.category}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Duration Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickTrainings[selectedDuration].trainings.map((training, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg border-l-4 border-orange-500">
                <h3 className="text-lg font-bold mb-3">{training.name}</h3>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Insertion :</span>
                    <span className="font-bold text-green-600">{training.employer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Salaire :</span>
                    <span className="font-bold text-blue-600">{training.salary}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Organisme :</span>
                    <span className="font-semibold">{training.organisme}</span>
                  </div>
                </div>
                
                <div className="mt-4 p-2 bg-orange-50 rounded">
                  <div className="text-xs text-orange-700 font-semibold">
                    ⚡ Formation {quickTrainings[selectedDuration].duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organismes Formation */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Organismes de Formation Belgique
          </h2>
          <p className="text-gray-600 text-center mb-12">
            Formations gratuites avec allocations et garantie insertion professionnelle
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {organismes.map((organisme, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{organisme.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{organisme.specialite}</p>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-700 mb-1">Avantages :</div>
                    {organisme.avantages.map((avantage, idx) => (
                      <div key={idx} className="text-xs bg-green-100 text-green-800 rounded px-2 py-1 inline-block mr-1 mb-1">
                        {avantage}
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-sm">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">Formations :</span>
                      <span className="font-semibold">{organisme.formations}</span>
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">Durée :</span>
                      <span className="font-semibold">{organisme.durée}</span>
                    </div>
                    <div className="text-blue-600 font-semibold text-center mt-2">
                      {organisme.contact}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Témoignages de Réussite
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-bold">{story.name}</h3>
                  <div className="text-sm text-gray-600 mt-1">
                    {story.from} → <span className="text-orange-600 font-semibold">{story.to}</span>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Formation :</span>
                    <span className="font-semibold">{story.formation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Résultat :</span>
                    <span className="font-semibold text-green-600">{story.salary}</span>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded p-3">
                  <p className="text-sm text-gray-700 italic">
                    "{story.testimonial}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processus Formation */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Processus Formation Rapide Emploi
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-orange-600 font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold">Évaluation Profil</h3>
                  <p className="text-gray-600 text-sm">Analyse compétences actuelles et potentiel reconversion</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-orange-600 font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold">Sélection Formation</h3>
                  <p className="text-gray-600 text-sm">Matching avec formations courtes à fort taux insertion</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-orange-600 font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold">Inscription Organisme</h3>
                  <p className="text-gray-600 text-sm">Aide aux démarches VDAB/FOREM/IFAPME</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-blue-600 font-bold">4</span>
                </div>
                <div>
                  <h3 className="font-semibold">Formation Intensive</h3>
                  <p className="text-gray-600 text-sm">Apprentissage accéléré avec stages en entreprise</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-blue-600 font-bold">5</span>
                </div>
                <div>
                  <h3 className="font-semibold">Recherche Emploi</h3>
                  <p className="text-gray-600 text-sm">CV optimisé + accompagnement placement</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 rounded-full p-3 flex-shrink-0">
                  <span className="text-blue-600 font-bold">6</span>
                </div>
                <div>
                  <h3 className="font-semibold">Insertion Professionnelle</h3>
                  <p className="text-gray-600 text-sm">Suivi 6 mois post-formation pour sécuriser emploi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages Belgique */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Pourquoi Former en Belgique ?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-orange-600">💰 Financements Avantageux</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>Formation gratuite</strong> : VDAB/FOREM/Actiris</li>
                <li>• <strong>Allocations</strong> : Revenus pendant formation</li>
                <li>• <strong>Frais transport</strong> : Remboursement déplacements</li>
                <li>• <strong>Congé-éducation</strong> : 130h payées/an</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-green-600">🎯 Marché Favorable</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>Métiers en pénurie</strong> : Garantie embauche</li>
                <li>• <strong>Salaires attractifs</strong> : 2800-5000€ start</li>
                <li>• <strong>CDI majoritaires</strong> : Sécurité emploi</li>
                <li>• <strong>Évolution rapide</strong> : Promotion interne</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">🏆 Qualité Formation</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>Certifications reconnues</strong> : Valeur européenne</li>
                <li>• <strong>Formateurs experts</strong> : Professionnels actifs</li>
                <li>• <strong>Équipements modernes</strong> : Technologie actuelle</li>
                <li>• <strong>Stages entreprise</strong> : Expérience réelle</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Trouvez Votre Formation Rapide Maintenant
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez les milliers de belges qui ont accéléré leur carrière avec nos formations express
          </p>
          
          <div className="bg-white rounded-lg p-6 max-w-2xl mx-auto">
            <UploadButton />
          </div>
          
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">⚡</div>
              <div className="text-sm opacity-75">Formation express</div>
            </div>
            <div>
              <div className="text-2xl font-bold">90%+</div>
              <div className="text-sm opacity-75">Taux insertion</div>
            </div>
            <div>
              <div className="text-2xl font-bold">0€</div>
              <div className="text-sm opacity-75">Gratuit + allocations</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
} 