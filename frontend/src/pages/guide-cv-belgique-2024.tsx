import Head from 'next/head';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import Footer from '@/components/Footer';

export default function GuideCVBelgique2024() {
  return (
    <>
      <GoogleAnalytics />
      <Head>
        <title>Guide CV Belgique 2024 : Métiers en Tension + Conseils IA Experts</title>
        <meta name="description" content="Guide complet CV Belgique 2024 : 240,000 agents d'entretien recherchés, métiers critiques Bruxelles-Capitale 2025, conseils ATS, optimisation IA. Gratuit + Premium." />
        <meta name="keywords" content="cv belgique, métiers tension belgique, métiers critiques bruxelles, cv ats belgique, emploi belgique 2024, verpleegkundige, technicus, fonctions critiques" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://cvboost.be/guide-cv-belgique-2024" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://cvboost.be/guide-cv-belgique-2024" />
        <meta property="og:title" content="Guide CV Belgique 2024 : Métiers en Tension + Conseils IA Experts" />
        <meta property="og:description" content="240,000 agents d'entretien recherchés ! Découvrez les métiers en tension + liste officielle Bruxelles-Capitale 2025. Optimisez votre CV avec notre IA." />
        <meta property="og:image" content="https://cvboost.be/og-image-default.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://cvboost.be/guide-cv-belgique-2024" />
        <meta property="twitter:title" content="Guide CV Belgique 2024 : Métiers en Tension + Conseils IA Experts" />
        <meta property="twitter:description" content="240,000 agents d'entretien recherchés ! Découvrez les métiers en tension + liste officielle Bruxelles-Capitale 2025. Optimisez votre CV avec notre IA." />
        <meta property="twitter:image" content="https://cvboost.be/og-image-default.png" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": "Guide CV Belgique 2024 : Métiers en Tension + Conseils IA Experts",
              "description": "Guide complet pour optimiser votre CV en Belgique en 2024. Analyse des métiers en tension, conseils sectoriels, optimisation ATS.",
              "image": "https://cvboost.be/og-image-default.png",
              "author": {
                "@type": "Organization",
                "name": "Coden",
                "url": "https://coden.lu"
              },
              "publisher": {
                "@type": "Organization",
                "name": "CVBoost",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://cvboost.be/logo.png"
                }
              },
              "datePublished": "2024-01-01",
              "dateModified": "2024-01-01"
            }),
          }}
        />
      </Head>

      <Navigation />

      <div className="min-h-screen bg-gray-50">
        {/* Header avec breadcrumb */}
        <div className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <nav className="flex text-sm text-gray-600 mb-4">
              <Link href="/" className="hover:text-blue-600">CVBoost</Link>
              <span className="mx-2">›</span>
              <span className="text-gray-900">Guide CV Belgique 2024</span>
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Guide Complet CV Belgique 2024 : Aide Expert + IA
            </h1>
            <p className="text-lg text-gray-600 mb-4">
              Créez votre CV parfait avec notre analyse IA des <strong>240,000 postes disponibles</strong> en Belgique. 
              Optimisation ATS, métiers en tension, conseils sectoriels.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">✅ Données Statbel 2024</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">🤖 Optimisation IA</span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">🇧🇪 Spécialiste Belgique</span>
            </div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Table des matières */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-blue-900 mb-4">📋 Table des Matières</h2>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              <a href="#marche-emploi-2024" className="text-blue-700 hover:text-blue-900 block py-1">→ Marché de l'emploi belge 2024</a>
              <a href="#metiers-tension" className="text-blue-700 hover:text-blue-900 block py-1">→ Top 10 métiers en tension</a>
              <a href="#metiers-critiques-bruxelles" className="text-blue-700 hover:text-blue-900 block py-1">→ Métiers critiques Bruxelles 2025</a>
              <a href="#optimisation-cv" className="text-blue-700 hover:text-blue-900 block py-1">→ Optimisation CV par secteur</a>
              <a href="#barrieres-emploi" className="text-blue-700 hover:text-blue-900 block py-1">→ Barrières à l'emploi identifiées</a>
              <a href="#conseils-regions" className="text-blue-700 hover:text-blue-900 block py-1">→ Conseils par région</a>
              <a href="#outils-ia" className="text-blue-700 hover:text-blue-900 block py-1">→ Outils IA gratuits</a>
            </div>
          </div>

          {/* Section marché emploi */}
          <section id="marche-emploi-2024" className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">📊 Marché de l'Emploi Belge 2024</h2>
            
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-xl font-semibold mb-4">🔢 Chiffres Clés (Source: Statbel 2024)</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-3xl font-bold text-blue-600">240,000</p>
                  <p className="text-sm text-gray-600">Agents d'entretien recherchés</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-3xl font-bold text-green-600">72,6%</p>
                  <p className="text-sm text-gray-600">Taux d'emploi (20-64 ans)</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-3xl font-bold text-purple-600">6,2%</p>
                  <p className="text-sm text-gray-600">Taux de chômage BIT</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-yellow-800 mb-3">⚠️ Opportunité Unique en 2024</h3>
              <p className="text-yellow-700 mb-3">
                Avec <strong>+31% de vacances supplémentaires</strong> par rapport à 2019 et la pénurie critique dans certains secteurs, 
                c'est le moment idéal pour optimiser votre CV et saisir les opportunités.
              </p>
              <ul className="text-yellow-700 space-y-1">
                <li>• <strong>Employeurs moins exigeants</strong> sur l'expérience exacte</li>
                <li>• <strong>Formations accélérées</strong> disponibles pour reconversion</li>
                <li>• <strong>Salaires en hausse</strong> dans les métiers en tension</li>
              </ul>
            </div>
          </section>

          {/* Section métiers en tension */}
          <section id="metiers-tension" className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Top 10 Métiers en Tension (Données VDAB)</h2>
            
            <div className="space-y-4">
              {[
                { metier: "Verpleegkundige", secteur: "Santé", demande: "Critique", salaire: "3,200-4,500€", formation: "Bachelier 3 ans" },
                { metier: "Technicus industriële installaties", secteur: "Industrie", demande: "Très haute", salaire: "3,800-5,200€", formation: "Formation technique" },
                { metier: "Werfleider", secteur: "Construction", demande: "Très haute", salaire: "4,200-6,000€", formation: "Expérience + formation" },
                { metier: "Schoonmaker", secteur: "Services", demande: "Massive", salaire: "2,100-2,800€", formation: "Aucune requis" },
                { metier: "Bestuurder trekker-oplegger", secteur: "Transport", demande: "Haute", salaire: "2,800-3,800€", formation: "Permis CE" },
                { metier: "Onderhoudsmecanicien", secteur: "Industrie", demande: "Haute", salaire: "3,200-4,200€", formation: "Formation technique" },
                { metier: "Calculator bouw", secteur: "Construction", demande: "Haute", salaire: "3,500-4,800€", formation: "Formation spécialisée" },
                { metier: "Accountant-belastingadviseur", secteur: "Finance", demande: "Haute", salaire: "3,800-6,500€", formation: "Bachelier comptabilité" },
                { metier: "ICT Support", secteur: "IT", demande: "Haute", salaire: "3,000-4,500€", formation: "Formation IT" },
                { metier: "Elektricien", secteur: "Construction", demande: "Haute", salaire: "3,200-4,500€", formation: "Formation électricité" }
              ].map((job, index) => (
                <div key={index} className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{index + 1}. {job.metier}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{job.secteur}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          job.demande === 'Critique' ? 'bg-red-100 text-red-800' :
                          job.demande === 'Très haute' ? 'bg-orange-100 text-orange-800' :
                          job.demande === 'Massive' ? 'bg-purple-100 text-purple-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          Demande: {job.demande}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">{job.salaire}</p>
                      <p className="text-xs text-gray-500">{job.formation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section métiers critiques Bruxelles-Capitale */}
          <section id="metiers-critiques-bruxelles" className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Métiers Critiques Bruxelles-Capitale 2025 (Officiel)</h2>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">📋 Liste Officielle des Fonctions Critiques</h3>
              <p className="text-blue-700 mb-3">
                Source officielle : Région de Bruxelles-Capitale. Cette liste identifie les métiers en pénurie 
                selon 4 critères de détection : <strong>Statistique</strong>, <strong>Avis d'expert</strong>, <strong>Qualitatif</strong>, et <strong>Conditions de travail</strong>.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">📊 Détection Statistique</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">👨‍💼 Avis d'Expert</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">📝 Analyse Qualitative</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">⚠️ Conditions de Travail</span>
              </div>
            </div>

            <div className="grid gap-6">
              {[
                {
                  secteur: "🏥 Santé et Action Sociale",
                  metiers: [
                    "Aide familial - Aide familiale",
                    "Puériculteur - Puéricultrice", 
                    "Assistant social - Assistante sociale",
                    "Infirmier - Infirmière",
                    "Aide-soignant - Aide-soignante",
                    "Médecin",
                    "Pharmacien - Pharmacienne",
                    "Kinésithérapeute",
                    "Ergothérapeute",
                    "Logopède"
                  ],
                  couleur: "red"
                },
                {
                  secteur: "🏗️ Construction et Travaux Publics",
                  metiers: [
                    "Chef de chantier - Cheffe de chantier",
                    "Électricien installateur",
                    "Installateur sanitaire",
                    "Menuisier d'extérieur/intérieur",
                    "Maçon - Maçonne",
                    "Couvreur de toits inclinés",
                    "Conducteur de grue à tour",
                    "Technicien de maintenance chauffage"
                  ],
                  couleur: "orange"
                },
                {
                  secteur: "💻 Informatique et Télécommunications",
                  metiers: [
                    "Administrateur de base de données",
                    "Analyste-développeur TIC",
                    "Business Analyst TIC",
                    "Expert en intégration TIC",
                    "Gestionnaire de réseau",
                    "Responsable département informatique",
                    "Technicien PC et matériel de bureau"
                  ],
                  couleur: "blue"
                },
                {
                  secteur: "🍽️ HoReCa (Hôtellerie-Restauration)",
                  metiers: [
                    "Chef de cuisine - Cheffe de cuisine",
                    "Cuisinier - Cuisinière",
                    "Serveur restaurant/brasserie",
                    "Réceptionniste hôtelier",
                    "Maître d'hôtel",
                    "Assistant de direction hôtel-restaurant"
                  ],
                  couleur: "green"
                },
                {
                  secteur: "📚 Enseignement et Formation",
                  metiers: [
                    "Enseignant secondaire",
                    "Enseignant maternel/primaire",
                    "Éducateur établissement scolaire",
                    "Formateur pour adultes",
                    "Coordinateur pédagogique",
                    "Moniteur d'auto-école"
                  ],
                  couleur: "purple"
                },
                {
                  secteur: "⚙️ Métiers Techniques et Industrie",
                  metiers: [
                    "Électricien de maintenance",
                    "Mécanicien de maintenance",
                    "Technicien automatisation industrielle",
                    "Technicien froid et climatisation",
                    "Expert sécurité et environnement",
                    "Responsable contrôle qualité"
                  ],
                  couleur: "gray"
                },
                {
                  secteur: "🛍️ Commerce et Vente",
                  metiers: [
                    "Boucher - Bouchère",
                    "Boulanger - Boulangère",
                    "Vendeur appareils électriques",
                    "Conseiller technico-commercial",
                    "Responsable des ventes"
                  ],
                  couleur: "indigo"
                },
                {
                  secteur: "🚛 Transports et Logistique",
                  metiers: [
                    "Conducteur d'autobus",
                    "Conducteur de camion avec remorque",
                    "Chauffeur transport particuliers",
                    "Acheteur - Acheteuse"
                  ],
                  couleur: "teal"
                }
              ].map((secteur, index) => (
                <div key={index} className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{secteur.secteur}</h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {secteur.metiers.map((metier, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <span className={`w-2 h-2 rounded-full bg-${secteur.couleur}-500`}></span>
                        <span className="text-sm text-gray-700">{metier}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">
                      💡 <strong>Conseil CV :</strong> Mettez en avant vos compétences dans ce secteur en tension. 
                      Utilisez les mots-clés exacts de ces métiers dans votre CV pour optimiser votre visibilité.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-yellow-800 mb-3">🎯 Stratégie CV pour Bruxelles-Capitale</h3>
              <ul className="text-yellow-700 space-y-2">
                <li>• <strong>Bilinguisme FR+NL</strong> : Indispensable pour 80% des postes en région bruxelloise</li>
                <li>• <strong>Mobilité</strong> : Mentionnez votre capacité à vous déplacer (transports en commun, voiture)</li>
                <li>• <strong>Expérience multiculturelle</strong> : Valorisez votre adaptabilité dans un environnement international</li>
                <li>• <strong>Formations continues</strong> : Soulignez vos certifications et formations récentes</li>
              </ul>
            </div>
          </section>



          {/* CTA Section */}
          <section id="outils-ia" className="mb-12">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">🤖 Créez Votre CV Optimisé avec Notre IA</h2>
              <p className="text-blue-100 mb-6">
                Notre IA analyse automatiquement les métiers en tension et optimise votre CV pour maximiser vos chances.
                <strong> Gratuit</strong> + versions premium disponibles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  🚀 Commencer Gratuitement
                </Link>
                <Link href="/" className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                  🔄 Reconversion IA
                </Link>
              </div>
            </div>
          </section>

          {/* FAQ SEO */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">❓ Questions Fréquentes</h2>
            
            <div className="space-y-4">
              {[
                {
                  q: "Quels sont les métiers les plus demandés en Belgique en 2024 ?",
                  a: "Selon Statbel et VDAB, les métiers les plus demandés sont : Verpleegkundige (infirmier), Technicus industriële installaties, Werfleider (chef de chantier), avec 240,000 agents d'entretien recherchés."
                },
                {
                  q: "Comment optimiser mon CV pour le marché belge ?",
                  a: "Adaptez votre CV selon la région (FR/NL), incluez les mots-clés sectoriels, mentionnez vos langues avec niveau précis, et optimisez pour les systèmes ATS utilisés par les entreprises belges."
                },
                {
                  q: "Quelles sont les principales barrières à l'emploi en Belgique ?",
                  a: "19% des chômeurs citent la barrière linguistique, 2,9% ont des problèmes de reconnaissance de diplômes, et 2,1% rapportent des discriminations liées à l'origine."
                },
                {
                  q: "Faut-il un CV différent pour la Flandre et la Wallonie ?",
                  a: "Oui, privilégiez le néerlandais en Flandre (77,9% taux d'emploi) et le français en Wallonie (66,8%). Bruxelles (61,9%) valorise le bilinguisme FR+NL."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white border rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-700">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer navigation */}
          <nav className="border-t pt-8">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <Link href="/" className="block p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900">🔄 Reconversion IA</h3>
                <p className="text-sm text-gray-600 mt-2">Plans formation personnalisés</p>
              </Link>
              <Link href="/" className="block p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900">📄 Templates CV</h3>
                <p className="text-sm text-gray-600 mt-2">Modèles professionnels gratuits</p>
              </Link>
              <Link href="/" className="block p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900">💼 Entretien</h3>
                <p className="text-sm text-gray-600 mt-2">Préparation et conseils</p>
              </Link>
            </div>
          </nav>
        </div>
      </div>

      <Footer />
    </>
  );
} 