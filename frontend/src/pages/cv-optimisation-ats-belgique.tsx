import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function CVOptimisationATSBelgique() {
  return (
    <>
      <Head>
        <title>CV Optimisation ATS Belgique 2024 | Passez les Filtres Automatiques</title>
        <meta name="description" content="Optimisez votre CV pour les systèmes ATS belges. IA spécialisée pour passer les filtres automatiques des recruteurs. Taux de succès 95%." />
        <meta name="keywords" content="cv ats belgique, optimisation ats, filtre automatique cv, système de recrutement, mots-clés cv, parsing cv belgique" />
        <link rel="canonical" href="https://cvboost.be/cv-optimisation-ats-belgique" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold text-red-600">CVBoost</Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/cv-europass-belgique-gratuit" className="text-gray-600 hover:text-red-600">Europass</Link>
                <Link href="/cv-secteur-sante-belgique" className="text-gray-600 hover:text-red-600">Secteur Santé</Link>
                <Link href="/cv-informatique-it-belgique" className="text-gray-600 hover:text-red-600">Secteur IT</Link>
              </nav>
            </div>
          </div>
        </header>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              🎯 CV Optimisation ATS Belgique 2024
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Optimisez votre CV pour passer les filtres automatiques (ATS) des recruteurs belges. 
              Notre IA analyse et optimise votre CV pour un taux de succès de 95%.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                Optimiser mon CV ATS
              </Link>
              <Link href="/aide-candidature-emploi-belgique" className="border border-red-600 text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors">
                Guide Complet
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🤖 Qu'est-ce qu'un Système ATS ?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-red-50 rounded-lg p-6 border border-red-100">
                <h3 className="text-xl font-bold text-red-800 mb-3">📊 Filtrage Automatique</h3>
                <p className="text-gray-700 mb-4">
                  95% des grandes entreprises belges utilisent des ATS pour filtrer automatiquement les CV selon des mots-clés spécifiques.
                </p>
                <ul className="text-sm text-gray-600">
                  <li>• Scan des mots-clés</li>
                  <li>• Analyse de la structure</li>
                  <li>• Score de pertinence</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 rounded-lg p-6 border border-orange-100">
                <h3 className="text-xl font-bold text-orange-800 mb-3">⚡ Tri Rapide</h3>
                <p className="text-gray-700 mb-4">
                  Un ATS traite des centaines de CV en quelques secondes, ne gardant que les plus pertinents pour les recruteurs.
                </p>
                <ul className="text-sm text-gray-600">
                  <li>• Classement automatique</li>
                  <li>• Élimination des non-conformes</li>
                  <li>• Priorisation des candidats</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-100">
                <h3 className="text-xl font-bold text-yellow-800 mb-3">🎯 Optimisation Nécessaire</h3>
                <p className="text-gray-700 mb-4">
                  Sans optimisation ATS, votre CV risque d'être éliminé avant même d'être lu par un humain.
                </p>
                <ul className="text-sm text-gray-600">
                  <li>• Mots-clés stratégiques</li>
                  <li>• Format compatible</li>
                  <li>• Structure optimisée</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              ✅ Les 10 Règles d'Or ATS Belgique
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  regle: "Mots-clés de l'Offre",
                  description: "Intégrez EXACTEMENT les mots-clés de l'offre d'emploi dans votre CV",
                  exemple: "Si l'offre mentionne 'gestion de projet', utilisez ce terme exact"
                },
                {
                  regle: "Format .DOC ou .PDF",
                  description: "Utilisez uniquement ces formats, évitez les images ou designs complexes",
                  exemple: "PDF standard ou Word .docx, pas de CV créatif en image"
                },
                {
                  regle: "Structure Classique",
                  description: "Sections standards : Contact, Expérience, Formation, Compétences",
                  exemple: "Évitez les titres créatifs comme 'Mon parcours' → 'Expérience professionnelle'"
                },
                {
                  regle: "Polices Standards",
                  description: "Arial, Times New Roman, Calibri - pas de polices exotiques",
                  exemple: "Arial 11pt, pas de Comic Sans ou polices décoratives"
                },
                {
                  regle: "Pas de Tableaux",
                  description: "Les ATS ne lisent pas bien les tableaux, utilisez des listes",
                  exemple: "Compétences en liste à puces, pas en tableau"
                },
                {
                  regle: "Dates Cohérentes",
                  description: "Format MM/YYYY cohérent partout (01/2020 - 12/2023)",
                  exemple: "Janvier 2020 ❌ → 01/2020 ✅"
                },
                {
                  regle: "Évitez les Acronymes",
                  description: "Écrivez d'abord le terme complet, puis l'acronyme",
                  exemple: "Customer Relationship Management (CRM), pas juste CRM"
                },
                {
                  regle: "Compétences Techniques",
                  description: "Section dédiée avec tous les outils/technologies maîtrisés",
                  exemple: "Microsoft Excel, SAP, Salesforce, Python, etc."
                },
                {
                  regle: "Localisation Claire",
                  description: "Mentionnez votre ville et région pour les recherches géographiques",
                  exemple: "Bruxelles, Belgique - pas juste 'Bruxelles'"
                },
                {
                  regle: "Pas de Headers/Footers",
                  description: "Informations importantes dans le corps du document",
                  exemple: "Contact dans le CV, pas en en-tête de page"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-red-500">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{index + 1}. {item.regle}</h3>
                  <p className="text-gray-700 mb-3">{item.description}</p>
                  <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                    <strong>Exemple:</strong> {item.exemple}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              🔧 Comment CVBoost Optimise votre ATS
            </h2>
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-red-800 mb-4">🤖 Intelligence Artificielle Avancée</h3>
                <p className="text-gray-700 mb-4">
                  Notre IA analyse l'offre d'emploi et votre profil pour injecter automatiquement les mots-clés stratégiques 
                  dans votre CV, garantissant un passage réussi des filtres ATS.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-3 rounded text-center">
                    <div className="text-2xl font-bold text-red-600">95%</div>
                    <div className="text-sm text-gray-600">Taux de passage ATS</div>
                  </div>
                  <div className="bg-white p-3 rounded text-center">
                    <div className="text-2xl font-bold text-orange-600">200+</div>
                    <div className="text-sm text-gray-600">Mots-clés analysés</div>
                  </div>
                  <div className="bg-white p-3 rounded text-center">
                    <div className="text-2xl font-bold text-yellow-600">3x</div>
                    <div className="text-sm text-gray-600">Plus d'entretiens</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-red-600 to-orange-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              🚀 Optimisez votre CV ATS Maintenant
            </h2>
            <p className="text-xl mb-8">
              Rejoignez les 8,000+ candidats qui ont décroché leur emploi grâce à notre optimisation ATS
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Créer mon CV ATS
              </Link>
              <Link href="/metiers-en-tension-belgique-2024" className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors">
                Voir Métiers en Tension
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
} 