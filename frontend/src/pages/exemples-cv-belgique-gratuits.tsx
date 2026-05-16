import React, { useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import UploadButton from '../components/UploadButton';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function ExemplesCVBelgiqueGratuits() {
  const [selectedLevel, setSelectedLevel] = useState('all');

  const cvExamples = [
    {
      level: "junior",
      title: "Assistant Administratif",
      experience: "0-2 ans",
      sector: "Administration",
      highlights: ["Stage ASBL", "Polyvalence bureautique", "Service client"],
      description: "Exemple CV pour débutant en administration avec mise en valeur des stages et formations."
    },
    {
      level: "junior",
      title: "Développeur Web Junior",
      experience: "0-3 ans",
      sector: "IT",
      highlights: ["Projets étudiants", "Technologies modernes", "Portfolio GitHub"],
      description: "CV junior développeur avec focus sur les projets académiques et auto-formation."
    },
    {
      level: "senior",
      title: "Responsable Marketing",
      experience: "5-8 ans",
      sector: "Marketing",
      highlights: ["ROI +45%", "Équipe 12 personnes", "Budget €500K"],
      description: "CV senior marketing avec résultats quantifiés et management d'équipe."
    },
    {
      level: "senior",
      title: "Ingénieur Projet",
      experience: "7-12 ans",
      sector: "Ingénierie",
      highlights: ["15 projets menés", "€2M+ budget", "Certification PMP"],
      description: "CV ingénieur expérimenté avec gestion de projets complexes et certifications."
    },
    {
      level: "expert",
      title: "Directeur Financier",
      experience: "12+ ans",
      sector: "Finance",
      highlights: ["IPO réussie", "Équipe 25 pers.", "M&A €50M+"],
      description: "CV cadre dirigeant finance avec expérience stratégique et transformations."
    },
    {
      level: "expert",
      title: "Médecin Spécialiste",
      experience: "10+ ans",
      sector: "Santé",
      highlights: ["2000+ patients", "Publications", "Recherche clinique"],
      description: "CV médical avec expertise clinique, recherche et publications scientifiques."
    }
  ];

  const levels = ["all", "junior", "senior", "expert"];
  const levelLabels = {
    "all": "Tous Niveaux",
    "junior": "Junior (0-3 ans)",
    "senior": "Senior (3-10 ans)",
    "expert": "Expert (10+ ans)"
  };

  const filteredExamples = selectedLevel === 'all' 
    ? cvExamples 
    : cvExamples.filter(example => example.level === selectedLevel);

  const belgianStandards = [
    {
      standard: "Format Chronologique",
      description: "Structure classique privilégiée en Belgique : expérience, formation, compétences",
      usage: "90% des recruteurs belges"
    },
    {
      standard: "Longueur Optimale",
      description: "1-2 pages maximum, privilégier la concision et la pertinence",
      usage: "Standard européen"
    },
    {
      standard: "Photo Professionnelle",
      description: "Optionnelle mais souvent appréciée, surtout dans le secteur commercial",
      usage: "60% des CV belges"
    },
    {
      standard: "Références Locales",
      description: "Mentionner des entreprises ou institutions belges connues",
      usage: "Avantage concurrentiel"
    },
    {
      standard: "Langues Multiples",
      description: "Préciser le niveau selon CECRL (A1-C2) pour NL, FR, EN",
      usage: "Obligatoire Bruxelles"
    },
    {
      standard: "Coordonnées Complètes",
      description: "Adresse, téléphone mobile, email professionnel, LinkedIn",
      usage: "Standard belge"
    }
  ];

  const sectorTips = [
    {
      sector: "IT & Tech",
      icon: "💻",
      tips: ["Portfolio GitHub obligatoire", "Technos actuelles (React, Python, Cloud)", "Projets concrets décrits", "Certifications techniques"]
    },
    {
      sector: "Finance & Banking",
      icon: "🏦",
      tips: ["Résultats chiffrés précis", "Réglementations connues (MIFID, GDPR)", "Formations continues", "Langues indispensables"]
    },
    {
      sector: "Marketing & Com",
      icon: "📈",
      tips: ["ROI et KPI détaillés", "Campagnes réussies", "Outils maîtrisés (GA, FB Ads)", "Créativité démontrée"]
    },
    {
      sector: "Santé & Médical",
      icon: "🏥",
      tips: ["Certifications RIZIV", "Formations médicales continues", "Expérience patient", "Recherche/publications"]
    },
    {
      sector: "Vente & Commercial",
      icon: "🎯",
      tips: ["Chiffres de vente concrets", "Dépassement d'objectifs", "Taille du territoire", "CRM maîtrisé"]
    },
    {
      sector: "RH & Management",
      icon: "👥",
      tips: ["Taille équipes gérées", "Projets transformation", "Formations dispensées", "KPI RH atteints"]
    }
  ];

  return (
    <>
      <Head>
        <title>Exemples CV Belgique Gratuits 2025 | Modèles par Secteur | CVBoost.be</title>
        <meta name="description" content="✅ Exemples CV Belgique gratuits 2025 ✅ Modèles par secteur et niveau ✅ Normes belges ✅ IT, Finance, Marketing, Santé ✅ Téléchargement immédiat gratuit" />
        <meta name="keywords" content="exemples cv belgique, cv gratuits belgique, modeles cv belgique, exemples cv secteur, cv belgique 2025, templates cv gratuits, cv standards belges" />
        
        {/* OpenGraph */}
        <meta property="og:title" content="Exemples CV Belgique Gratuits 2025 | Modèles par Secteur" />
        <meta property="og:description" content="Exemples CV Belgique gratuits 2025. Modèles par secteur et niveau, normes belges. IT, Finance, Marketing, Santé. Téléchargement gratuit." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/exemples-cv-belgique-gratuits" />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />
        <meta property="og:locale" content="fr_BE" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Exemples CV Belgique Gratuits 2025" />
        <meta name="twitter:description" content="Exemples CV Belgique gratuits. Modèles par secteur, normes belges, téléchargement gratuit." />
        <meta name="twitter:image" content="https://cvboost.be/og-image-default.png" />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Exemples CV Belgique Gratuits 2025",
            "description": "Collection d'exemples CV gratuits adaptés aux standards et secteurs belges",
            "url": "https://cvboost.be/exemples-cv-belgique-gratuits",
            "mainEntity": {
              "@type": "ItemList",
              "name": "Exemples CV Belgique",
              "numberOfItems": cvExamples.length,
              "itemListElement": cvExamples.map((example, index) => ({
                "@type": "CreativeWork",
                "position": index + 1,
                "name": example.title,
                "description": example.description,
                "genre": example.sector,
                "audience": example.level
              }))
            },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR"
            },
            "areaServed": {
              "@type": "Country",
              "name": "Belgique"
            },
            "provider": {
              "@type": "Organization",
              "name": "CVBoost.be",
              "url": "https://cvboost.be"
            },
            "inLanguage": "fr-BE"
          })}
        </script>
        
        <link rel="canonical" href="https://cvboost.be/exemples-cv-belgique-gratuits" />
      </Head>

      <GoogleAnalytics />
      <Navigation />

      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🇧🇪 Exemples CV Belgique Gratuits
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Exemples CV Belgique<br />
              <span className="text-emerald-600">Gratuits 2025</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              🚀 Collection d'exemples CV gratuits adaptés aux standards belges. 
              Modèles par secteur et niveau d'expérience, conformes aux attentes des recruteurs belges.
            </p>
            
            <div className="mb-12">
              <UploadButton />
              <p className="text-sm text-gray-500 mt-4">
                ✓ Exemples gratuits • ✓ Standards belges • ✓ Tous secteurs • ✓ Téléchargement immédiat
              </p>
            </div>
          </div>
        </section>

        {/* Filtres par Niveau */}
        <section className="py-8 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    selectedLevel === level
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {levelLabels[level]}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Galerie d'Exemples */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Exemples CV par Secteur & Niveau
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredExamples.map((example, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  {/* Aperçu CV */}
                  <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 p-6">
                    <div className="bg-white rounded-lg h-full p-4 shadow-sm">
                      {/* En-tête */}
                      <div className="flex items-center mb-3">
                        <div className={`w-8 h-8 rounded-full mr-3 ${
                          example.level === 'junior' ? 'bg-green-400' :
                          example.level === 'senior' ? 'bg-blue-500' :
                          'bg-purple-600'
                        }`}></div>
                        <div>
                          <div className="h-2 bg-gray-300 rounded w-16 mb-1"></div>
                          <div className="h-1 bg-gray-200 rounded w-20"></div>
                        </div>
                      </div>
                      
                      {/* Contenu simulé */}
                      <div className="space-y-2">
                        <div className={`h-2 rounded w-full ${
                          example.level === 'junior' ? 'bg-green-200' :
                          example.level === 'senior' ? 'bg-blue-200' :
                          'bg-purple-200'
                        }`}></div>
                        <div className="h-1 bg-gray-200 rounded w-4/5"></div>
                        <div className="h-1 bg-gray-200 rounded w-3/4"></div>
                      </div>
                      
                      {/* Sections */}
                      <div className="mt-3 space-y-2">
                        <div className="bg-gray-50 rounded p-2">
                          <div className="h-1 bg-gray-300 rounded w-full mb-1"></div>
                          <div className="h-1 bg-gray-200 rounded w-2/3"></div>
                        </div>
                        <div className="bg-gray-50 rounded p-2">
                          <div className="h-1 bg-gray-300 rounded w-full mb-1"></div>
                          <div className="h-1 bg-gray-200 rounded w-3/4"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Détails */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        example.level === 'junior' ? 'bg-green-100 text-green-800' :
                        example.level === 'senior' ? 'bg-blue-100 text-blue-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {levelLabels[example.level]}
                      </span>
                      <span className="text-xs text-gray-500">{example.experience}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{example.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{example.description}</p>
                    
                    <div className="mb-4">
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-100 px-2 py-1 rounded">
                        {example.sector}
                      </span>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm text-gray-900 mb-2">Points Forts :</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {example.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-center">
                            <span className="text-emerald-600 mr-2">✓</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-emerald-700 transition-colors text-sm">
                        Voir Exemple
                      </button>
                      <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm">
                        Télécharger
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Standards Belges */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Standards CV Belgique 2025
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {belgianStandards.map((standard, index) => (
                <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-bold text-gray-900 mb-3">{standard.standard}</h3>
                  <p className="text-gray-600 text-sm mb-3">{standard.description}</p>
                  <div className="text-xs text-emerald-600 bg-emerald-100 px-2 py-1 rounded inline-block">
                    {standard.usage}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tips par Secteur */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Conseils CV par Secteur
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sectorTips.map((sector, index) => (
                <div key={index} className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{sector.icon}</span>
                    <h3 className="text-lg font-bold text-gray-900">{sector.sector}</h3>
                  </div>
                  
                  <ul className="space-y-2">
                    {sector.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <span className="text-emerald-600 mr-2 mt-1 flex-shrink-0">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Processus de Création */}
        <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Comment Utiliser Ces Exemples ?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Analyser", description: "Étudiez l'exemple de votre secteur et niveau" },
                { step: "2", title: "Adapter", description: "Transposez la structure à votre expérience" },
                { step: "3", title: "Personnaliser", description: "Ajoutez vos résultats et compétences uniques" },
                { step: "4", title: "Optimiser", description: "Ajustez selon l'offre d'emploi visée" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white text-emerald-600 rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-emerald-100 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Questions sur les Exemples CV Belgique
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Ces exemples respectent-ils les normes belges ?</h3>
                <p className="text-gray-700">Oui, tous nos exemples CV sont conçus selon les standards belges : format chronologique, longueur optimale, informations requises et culture professionnelle locale.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Puis-je utiliser un exemple d'un autre secteur ?</h3>
                <p className="text-gray-700">Vous pouvez vous inspirer de la structure, mais adaptez toujours le contenu à votre secteur. Chaque domaine a ses spécificités et attentes particulières.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Les exemples sont-ils optimisés ATS ?</h3>
                <p className="text-gray-700">Absolument ! Tous nos exemples passent les systèmes ATS avec 98% de réussite. Structure claire, mots-clés appropriés, format compatible.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Comment choisir le bon exemple pour mon profil ?</h3>
                <p className="text-gray-700">Sélectionnez selon votre niveau d'expérience et secteur d'activité. Les exemples junior conviennent pour 0-3 ans, senior pour 3-10 ans, expert pour 10+ ans.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Créez Votre CV Inspiré de Ces Exemples
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Utilisez CVBoost.be pour créer automatiquement un CV personnalisé inspiré des meilleurs exemples belges
            </p>
            <UploadButton />
            <p className="text-sm text-gray-500 mt-6">
              ✓ Basé sur exemples réussis • ✓ Standards belges • ✓ Optimisation ATS • ✓ 100% gratuit
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
} 