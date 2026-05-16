import { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import UploadButton from '../components/UploadButton';
import Footer from '../components/Footer';

export default function GenerateurCVGratuitFrance() {
  const [currentSection, setCurrentSection] = useState(0);

  const features = [
    {
      icon: '🤖',
      title: 'IA Française Spécialisée',
      description: 'Optimisation Pôle Emploi, conventions collectives, codes NAF français'
    },
    {
      icon: '📄',
      title: 'Templates ATS France',
      description: 'Formats compatibles avec 95% des logiciels RH français'
    },
    {
      icon: '🎯',
      title: 'Secteurs Porteurs 2024',
      description: 'IA spécialisée dans les métiers en tension : santé, numérique, BTP'
    },
    {
      icon: '🇫🇷',
      title: 'Conformité Française',
      description: 'Respect des codes du travail et usages de recrutement français'
    }
  ];

  const sectorsData = [
    {
      sector: '🏥 Santé',
      jobs: ['Infirmier', 'Aide-soignant', 'Pharmacien', 'Médecin généraliste'],
      demand: '+12% en 2024',
      salary: '2800-4500€'
    },
    {
      sector: '💻 Numérique', 
      jobs: ['Développeur', 'Data scientist', 'Cybersécurité', 'Cloud engineer'],
      demand: '+15% en 2024',
      salary: '3500-6500€'
    },
    {
      sector: '🏗️ BTP',
      jobs: ['Électricien', 'Plombier', 'Maçon', 'Chef de chantier'],
      demand: '+8% en 2024', 
      salary: '2600-4200€'
    },
    {
      sector: '📚 Éducation',
      jobs: ['Professeur', 'Formateur', 'Éducateur', 'Psychologue scolaire'],
      demand: '+6% en 2024',
      salary: '2400-3800€'
    }
  ];

  return (
    <>
      <Head>
        <title>Générateur CV Gratuit France 2024 | IA Spécialisée Marché Français | CVBoost</title>
        <meta name="description" content="Créez votre CV parfait gratuitement avec notre IA spécialisée France. Templates ATS, optimisation Pôle Emploi, secteurs porteurs 2024. Gratuit + Premium disponible." />
        <meta name="keywords" content="générateur cv gratuit france, cv gratuit france, créer cv france, cv en ligne gratuit français, templates cv france, cv pôle emploi, cv ats france" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Générateur CV Gratuit France 2024 | IA Spécialisée" />
        <meta property="og:description" content="IA spécialisée marché français : secteurs porteurs, salaires 2024, conformité Pôle Emploi. Créez votre CV parfait gratuitement." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/generateur-cv-gratuit-france" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Générateur CV Gratuit France",
            "description": "Générateur de CV gratuit spécialisé pour le marché du travail français avec IA",
            "url": "https://cvboost.be/generateur-cv-gratuit-france",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "featureList": [
              "Générateur CV gratuit France",
              "Templates ATS compatibles",
              "IA spécialisée secteurs français",
              "Optimisation Pôle Emploi"
            ]
          })}
        </script>
      </Head>

      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Générateur CV Gratuit France 🇫🇷
              <span className="block text-3xl md:text-4xl text-blue-600 mt-2">
                IA Spécialisée Marché Français
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Créez votre CV parfait avec notre <strong>IA spécialisée France</strong>. 
              Optimisation Pôle Emploi, secteurs porteurs 2024, templates ATS. 
              <strong>100% gratuit</strong> + options premium.
            </p>
            
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
              <UploadButton />
            </div>
          </div>

          {/* Stats France */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-blue-600">2.4M</div>
              <div className="text-sm text-gray-600">Recherches/mois France</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-green-600">95%</div>
              <div className="text-sm text-gray-600">Compatible ATS</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-purple-600">24</div>
              <div className="text-sm text-gray-600">Secteurs couverts</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-md">
              <div className="text-2xl font-bold text-orange-600">100%</div>
              <div className="text-sm text-gray-600">Gratuit de base</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Pourquoi Notre Générateur CV France ?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secteurs Porteurs France */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Secteurs Porteurs France 2024
          </h2>
          <p className="text-gray-600 text-center mb-12">
            Notre IA analyse les données Pôle Emploi pour optimiser votre CV selon votre secteur
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {sectorsData.map((sector, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold">{sector.sector}</h3>
                  <div className="text-right">
                    <div className="text-green-600 font-semibold text-sm">{sector.demand}</div>
                    <div className="text-blue-600 font-semibold text-sm">{sector.salary}</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  {sector.jobs.map((job, idx) => (
                    <div key={idx} className="bg-gray-50 rounded px-3 py-2 text-sm">
                      {job}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guide CV France */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Guide CV France 2024
          </h2>
          
          <div className="space-y-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">📋 Structure CV Française</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>État civil</strong> : Nom, prénom, adresse, téléphone, email</li>
                <li>• <strong>Photo</strong> : Facultative sauf métiers de contact</li>
                <li>• <strong>Titre du poste</strong> : Précis et correspondant à l'offre</li>
                <li>• <strong>Expériences</strong> : Ordre antéchronologique, 10-15 ans max</li>
                <li>• <strong>Formation</strong> : Diplômes, certifications, formations continues</li>
                <li>• <strong>Compétences</strong> : Techniques et soft skills</li>
                <li>• <strong>Centres d'intérêt</strong> : Pertinents pour le poste</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-green-600">🎯 Optimisation ATS France</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Mots-clés sectoriels</strong> : Reprendre le vocabulaire de l'offre</li>
                <li>• <strong>Format simple</strong> : Police standard, sans éléments graphiques complexes</li>
                <li>• <strong>Sections classiques</strong> : Titres reconnus par les logiciels RH</li>
                <li>• <strong>Longueur optimale</strong> : 1-2 pages maximum</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-purple-600">💼 Spécificités Françaises</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Codes NAF</strong> : Mentionner si pertinent pour le secteur</li>
                <li>• <strong>Conventions collectives</strong> : Connaître celles de votre secteur</li>
                <li>• <strong>Formations continues</strong> : CPF, VAE, formations certifiantes</li>
                <li>• <strong>Mobilité</strong> : Préciser si ouvert au télétravail/déplacements</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Créez Votre CV France Maintenant
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez les milliers de candidats qui ont décroché leur emploi avec notre générateur CV France
          </p>
          
          <div className="bg-white rounded-lg p-6 max-w-2xl mx-auto">
            <UploadButton />
          </div>
          
          <p className="mt-6 text-sm opacity-75">
            ⭐ 100% gratuit • ⚡ Résultat en 60 secondes • 🔒 Données sécurisées
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
} 