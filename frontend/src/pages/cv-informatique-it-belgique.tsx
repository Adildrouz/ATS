import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function CVInformatiqueITBelgique() {
  return (
    <>
      <Head>
        {/* SEO optimisé secteur IT */}
        <title>CV Informatique IT Belgique 2024 | Développeur, DevOps, Data Scientist</title>
        <meta name="description" content="CV IT Belgique avec IA spécialisée tech. Modèles développeurs, DevOps, Data Scientists. Optimisé pour startups belges, scale-ups, multinationales." />
        <meta name="keywords" content="cv développeur belgique, cv informatique, cv it belgique, emploi tech belgique, développeur web, devops, data scientist, cybersécurité belgique" />
        
        {/* Schema.org IT */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "CV Informatique IT Belgique 2024",
            "description": "Générateur CV IT avec IA spécialisée secteur tech belge. Modèles développeurs, DevOps, Data Scientists optimisés ATS.",
            "url": "https://cvboost.be/cv-informatique-it-belgique",
            "mainEntity": {
              "@type": "Service",
              "name": "CVBoost IT & Tech",
              "description": "Service CV pour professionnels IT en Belgique",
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
                "audienceType": "IT Professionals"
              }
            },
            "specialty": [
              "Développeur Web",
              "DevOps Engineer",
              "Data Scientist",
              "Cybersécurité",
              "Cloud Architect"
            ]
          })}
        </script>
        
        {/* Liens alternatifs */}
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/cv-informatique-it-belgique" />
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/cv-informatica-it-belgie" />
        <link rel="alternate" hrefLang="en-US" href="https://cvboost.be/cv-computer-science-it-belgium" />
        <link rel="canonical" href="https://cvboost.be/cv-informatique-it-belgique" />
        
        {/* Open Graph */}
        <meta property="og:title" content="CV Informatique IT Belgique 2024 | Développeur, DevOps, Data Scientist" />
        <meta property="og:description" content="CV IT Belgique avec IA spécialisée tech. Modèles développeurs, DevOps, Data Scientists. Optimisé pour startups belges, scale-ups, multinationales." />
        <meta property="og:url" content="https://cvboost.be/cv-informatique-it-belgique" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_BE" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold text-purple-600">
                CVBoost
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/cv-europass-belgique-gratuit" className="text-gray-600 hover:text-purple-600">
                  Europass
                </Link>
                <Link href="/cv-secteur-sante-belgique" className="text-gray-600 hover:text-purple-600">
                  Secteur Santé
                </Link>
                <Link href="/metiers-en-tension-belgique-2024" className="text-gray-600 hover:text-purple-600">
                  Métiers en Tension
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              💻 CV Informatique IT Belgique 2024
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Créez votre CV IT parfait avec notre IA spécialisée secteur tech belge. 
              Modèles optimisés pour startups, scale-ups et multinationales IT.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/" 
                className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                Créer mon CV IT
              </Link>
              <Link 
                href="/cv-europass-belgique-gratuit" 
                className="border border-purple-600 text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
              >
                Format Europass
              </Link>
            </div>
          </div>
        </section>

        {/* Métiers IT en Tension */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🔥 Métiers IT en Forte Tension Belgique
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  metier: "Développeur Full Stack",
                  description: "JavaScript, Python, React, Node.js, bases de données",
                  salaire: "45-75K€/an",
                  demande: "🔥 Très forte",
                  techs: ["React", "Vue.js", "Node.js", "Python", "PostgreSQL"]
                },
                {
                  metier: "DevOps Engineer",
                  description: "CI/CD, containerisation, cloud, automatisation",
                  salaire: "50-85K€/an",
                  demande: "🔥 Très forte",
                  techs: ["Docker", "Kubernetes", "AWS", "Azure", "Terraform"]
                },
                {
                  metier: "Data Scientist",
                  description: "Machine Learning, IA, analyse de données",
                  salaire: "55-90K€/an",
                  demande: "🔥 Très forte",
                  techs: ["Python", "R", "TensorFlow", "PyTorch", "SQL"]
                },
                {
                  metier: "Cybersécurité",
                  description: "Sécurité réseau, pentesting, conformité",
                  salaire: "50-85K€/an",
                  demande: "🔥 Très forte",
                  techs: ["CISSP", "CEH", "CISA", "ISO 27001", "GDPR"]
                },
                {
                  metier: "Cloud Architect",
                  description: "Architecture cloud, migration, optimisation",
                  salaire: "60-100K€/an",
                  demande: "🔥 Forte",
                  techs: ["AWS", "Azure", "GCP", "Microservices", "Serverless"]
                },
                {
                  metier: "Product Manager",
                  description: "Stratégie produit, roadmap, analyse utilisateurs",
                  salaire: "50-80K€/an",
                  demande: "🔥 Forte",
                  techs: ["Agile", "Scrum", "Analytics", "Design Thinking", "SQL"]
                }
              ].map((metier, index) => (
                <div key={index} className="bg-purple-50 rounded-lg p-6 border border-purple-100">
                  <h3 className="text-xl font-bold text-purple-800 mb-3">{metier.metier}</h3>
                  <p className="text-gray-700 mb-4">{metier.description}</p>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-semibold text-green-600">{metier.salaire}</span>
                      <span className="text-red-600">{metier.demande}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {metier.techs.map((tech, i) => (
                        <span key={i} className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Écosystème Tech Belge */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🇧🇪 Écosystème Tech Belgique
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🚀 Startups & Scale-ups</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Collibra (Data Intelligence)</li>
                  <li>• Silverfin (Fintech)</li>
                  <li>• Teamleader (CRM/ERP)</li>
                  <li>• Aikido (Cybersécurité)</li>
                  <li>• Twinkly (IoT)</li>
                  <li>• Odoo (ERP Open Source)</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🏢 Multinationales</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Microsoft Belgium</li>
                  <li>• IBM Belgium</li>
                  <li>• Accenture</li>
                  <li>• Deloitte Digital</li>
                  <li>• Capgemini</li>
                  <li>• Proximus (Telco)</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">💰 Salaires Tech Belgique</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Junior (0-2 ans): 35-45K€</li>
                  <li>• Medior (2-5 ans): 45-65K€</li>
                  <li>• Senior (5-10 ans): 65-85K€</li>
                  <li>• Lead/Architect: 85-120K€</li>
                  <li>• + Voiture de société</li>
                  <li>• + Assurance groupe</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🎓 Formation & Certifications</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• AWS/Azure/GCP Cloud</li>
                  <li>• Certifications Scrum/Agile</li>
                  <li>• CISSP/CEH Cybersécurité</li>
                  <li>• Coursera/Udemy/Pluralsight</li>
                  <li>• Bootcamps (BeCode, Le Wagon)</li>
                  <li>• Universités (ULB, KU Leuven)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Stack Techniques Recherchées */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              ⚡ Technologies les Plus Recherchées
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4">🌐 Frontend</h3>
                <div className="space-y-2">
                  {[
                    { tech: "React", demande: "95%" },
                    { tech: "Vue.js", demande: "85%" },
                    { tech: "Angular", demande: "75%" },
                    { tech: "TypeScript", demande: "90%" },
                    { tech: "Next.js", demande: "80%" }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-gray-700">{item.tech}</span>
                      <div className="flex items-center">
                        <div className="w-16 bg-blue-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: item.demande }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{item.demande}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
                <h3 className="text-xl font-bold text-green-800 mb-4">⚙️ Backend</h3>
                <div className="space-y-2">
                  {[
                    { tech: "Node.js", demande: "90%" },
                    { tech: "Python", demande: "85%" },
                    { tech: "Java", demande: "80%" },
                    { tech: ".NET", demande: "75%" },
                    { tech: "Go", demande: "70%" }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-gray-700">{item.tech}</span>
                      <div className="flex items-center">
                        <div className="w-16 bg-green-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: item.demande }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{item.demande}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
                <h3 className="text-xl font-bold text-purple-800 mb-4">☁️ Cloud & DevOps</h3>
                <div className="space-y-2">
                  {[
                    { tech: "AWS", demande: "85%" },
                    { tech: "Docker", demande: "80%" },
                    { tech: "Kubernetes", demande: "75%" },
                    { tech: "Azure", demande: "70%" },
                    { tech: "Terraform", demande: "65%" }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-gray-700">{item.tech}</span>
                      <div className="flex items-center">
                        <div className="w-16 bg-purple-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-purple-600 h-2 rounded-full" 
                            style={{ width: item.demande }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{item.demande}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ IT */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              ❓ FAQ CV IT Belgique
            </h2>
            <div className="space-y-8">
              {[
                {
                  question: "Comment structurer un CV IT pour le marché belge ?",
                  answer: "Mettez en avant vos compétences techniques en haut, mentionnez vos certifications cloud/agile, détaillez vos projets avec impact business, et adaptez selon le type d'entreprise (startup vs corporate)."
                },
                {
                  question: "Faut-il mentionner tous les langages de programmation ?",
                  answer: "Non, concentrez-vous sur les langages maîtrisés et demandés pour le poste. Séparez par niveau : Expert, Avancé, Notions. Privilégiez la qualité à la quantité."
                },
                {
                  question: "Comment valoriser mes projets open source ?",
                  answer: "Créez une section dédiée avec liens GitHub, décrivez l'impact (nombre d'étoiles, contributions), technologies utilisées, et compétences développées. C'est très valorisé en Belgique."
                },
                {
                  question: "Quelle longueur pour un CV IT ?",
                  answer: "2 pages maximum. Page 1 : résumé, compétences, expérience récente. Page 2 : projets, formation, certifications. Les recruteurs tech scannent rapidement."
                },
                {
                  question: "Comment se démarquer face aux nombreux candidats IT ?",
                  answer: "Quantifiez vos réalisations (performance améliorée de X%, coûts réduits de Y€), montrez votre veille technologique, et adaptez votre CV aux mots-clés de l'offre pour passer les ATS."
                }
              ].map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 bg-white">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              🚀 Décrochez votre Job IT de Rêve
            </h2>
            <p className="text-xl mb-8">
              Rejoignez les 2,500+ développeurs qui ont trouvé leur emploi IT grâce à CVBoost
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/" 
                className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Créer mon CV IT
              </Link>
              <Link 
                href="/metiers-en-tension-belgique-2024" 
                className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors"
              >
                Voir Métiers en Tension
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
} 