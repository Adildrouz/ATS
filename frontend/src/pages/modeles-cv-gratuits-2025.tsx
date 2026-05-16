import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import GoogleAnalytics from '../components/GoogleAnalytics';

function FeaturePill({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-gray-800">
      <span>{icon}</span>
      <span>{label}</span>
    </span>
  );
}

function Step({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-2">
      <div className="w-6 h-6 rounded-full bg-gray-900 text-white text-xs flex items-center justify-center">{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

function SlowCarousel() {
  // Carrousel pure CSS avec animation lente de translation
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="flex gap-8 animate-[scroll_30s_linear_infinite] will-change-transform px-8">
        {[1,2,3,4,5].map((i) => (
          <div key={i} className="min-w-[420px] max-w-[420px] h-64 rounded-2xl bg-white/70 shadow-sm p-4">
            <div className="h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded mb-3" />
            <div className="grid grid-cols-5 gap-3">
              <div className="col-span-2">
                <div className="h-10 w-10 rounded-full bg-gray-200 mb-2" />
                <div className="h-3 w-32 bg-gray-900/80 rounded mb-1" />
                <div className="h-2 w-20 bg-gray-500/70 rounded" />
              </div>
              <div className="col-span-3">
                {[0,1,2,3].map((j) => (
                  <div key={j} className="h-2 rounded bg-gray-200 mb-2" style={{ width: `${90 - j*12}%` }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
    </div>
  );
}

export default function ModelesCVGratuits2025() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const cvModels = [
    // Modèles Premium
    {
      category: "Premium",
      name: "CV Moderne Professional",
      description: "Design épuré et contemporain avec animations subtiles",
      features: ["Layout minimaliste", "Barres de progression", "Couleurs modernes"],
      suitable: "Direction, Management, Conseil",
      filename: "modele-moderne.html",
      color: "indigo",
      icon: "✨"
    },
    {
      category: "Premium",
      name: "CV Créatif Design",
      description: "Template coloré avec animations pour métiers créatifs",
      features: ["Couleurs vibrantes", "Animations CSS", "Layout créatif"],
      suitable: "Design, Marketing, Communication",
      filename: "modele-creatif.html",
      color: "purple",
      icon: "🎨"
    },
    {
      category: "Premium",
      name: "CV Classique Corporate",
      description: "Format traditionnel sobre pour secteurs conservateurs",
      features: ["Structure chronologique", "Police Times New Roman", "Mise en page sobre"],
      suitable: "Finance, Droit, Administration",
      filename: "modele-classique.html",
      color: "gray",
      icon: "🏛️"
    },
    {
      category: "Premium",
      name: "CV Europass Officiel",
      description: "Format Europass conforme aux standards européens",
      features: ["Format officiel UE", "Grille de compétences", "Standards européens"],
      suitable: "Mobilité européenne, Institutions, International",
      filename: "modele-europass.html",
      color: "blue",
      icon: "🇪🇺"
    },
    // Modèles Sectoriels
    {
      category: "Sectoriel",
      name: "CV Tech & IT",
      description: "Optimisé pour développeurs et professionnels IT",
      features: ["Sections projets", "Compétences techniques", "GitHub intégration"],
      suitable: "Développement, IT, Cybersécurité",
      filename: "modele-tech.html",
      color: "cyan",
      icon: "💻"
    },
    {
      category: "Sectoriel",
      name: "CV Medical & Santé",
      description: "Spécialisé pour professionnels de la santé",
      features: ["Formations médicales", "Certifications", "Expérience clinique"],
      suitable: "Médecins, Infirmiers, Pharmaciens",
      filename: "modele-medical.html",
      color: "red",
      icon: "⚕️"
    },
    {
      category: "Sectoriel",
      name: "CV Enseignant",
      description: "Template pour professeurs et formateurs",
      features: ["Compétences pédagogiques", "Projets éducatifs", "Publications"],
      suitable: "Enseignants, Formateurs, Chercheurs",
      filename: "modele-enseignant.html",
      color: "green",
      icon: "🎓"
    },
    {
      category: "Sectoriel",
      name: "CV Finance",
      description: "Conçu pour les métiers de la finance",
      features: ["Résultats chiffrés", "Certifications finance", "Analyses"], 
      suitable: "Banque, Assurance, Gestion",
      filename: "modele-finance.html",
      color: "emerald",
      icon: "💰"
    },
    {
      category: "Sectoriel",
      name: "CV Marketing",
      description: "Optimisé pour les professionnels marketing",
      features: ["Campagnes réalisées", "ROI", "Outils digitaux"],
      suitable: "Marketing, Communication, Digital",
      filename: "modele-marketing.html",
      color: "pink",
      icon: "📈"
    },
    {
      category: "Sectoriel",
      name: "CV Commercial",
      description: "Spécialisé pour forces de vente",
      features: ["Objectifs atteints", "Chiffres de vente", "Territoires"],
      suitable: "Commercial, Vente, Business Development",
      filename: "modele-commercial.html",
      color: "orange",
      icon: "🎯"
    },
    {
      category: "Sectoriel",
      name: "CV Juridique",
      description: "Pour avocats et juristes",
      features: ["Domaines de droit", "Affaires traitées", "Barreaux"],
      suitable: "Avocats, Notaires, Juristes",
      filename: "modele-juridique.html",
      color: "amber",
      icon: "⚖️"
    },
    {
      category: "Sectoriel",
      name: "CV RH",
      description: "Conçu pour les ressources humaines",
      features: ["Recrutements", "Formation", "SIRH"],
      suitable: "RH, Recrutement, Formation",
      filename: "modele-rh.html",
      color: "teal",
      icon: "👥"
    },
    {
      category: "Sectoriel",
      name: "CV Académique",
      description: "Pour chercheurs et universitaires",
      features: ["Publications", "Recherches", "Enseignement"],
      suitable: "Chercheurs, Professeurs, Doctorants",
      filename: "modele-academique.html",
      color: "slate",
      icon: "🔬"
    },
    // Modèles Métiers
    {
      category: "Métier",
      name: "CV Chef de Projet",
      description: "Spécialisé pour gestionnaires de projets",
      features: ["Méthodologies", "Équipes gérées", "Budgets"],
      suitable: "Project Manager, Scrum Master, PMO",
      filename: "modele-chef-projet.html",
      color: "violet",
      icon: "📊"
    },
    {
      category: "Métier", 
      name: "CV Consulting",
      description: "Pour consultants et freelances",
      features: ["Missions réalisées", "Secteurs d'expertise", "Références"],
      suitable: "Consultant, Freelance, Conseil",
      filename: "modele-consulting.html",
      color: "indigo",
      icon: "💼"
    },
    {
      category: "Métier",
      name: "CV Startup",
      description: "Optimisé pour l'écosystème startup",
      features: ["Agilité", "Innovation", "Growth hacking"],
      suitable: "Startups, Scale-ups, Innovation",
      filename: "modele-startup.html",
      color: "lime",
      icon: "🚀"
    },
    {
      category: "Métier",
      name: "CV Cadre Dirigeant",
      description: "Pour postes de direction",
      features: ["Leadership", "Transformation", "P&L"],
      suitable: "Direction, C-Level, Management",
      filename: "modele-cadre.html",
      color: "stone",
      icon: "👔"
    },
    {
      category: "Métier",
      name: "CV Communication",
      description: "Spécialisé relations publiques",
      features: ["Campagnes comm", "Médias", "Événementiel"],
      suitable: "Communication, RP, Événementiel",
      filename: "modele-communication.html",
      color: "sky",
      icon: "📢"
    },
    {
      category: "Métier",
      name: "CV Ventes",
      description: "Focus performance commerciale",
      features: ["Chiffres d'affaires", "Clients", "Négociation"],
      suitable: "Sales, Account Manager, Key Account",
      filename: "modele-ventes.html",
      color: "red",
      icon: "💼"
    },
    {
      category: "Métier",
      name: "CV International",
      description: "Pour postes à l'étranger",
      features: ["Mobilité", "Langues", "Cultures"],
      suitable: "Expatriation, International, Mobilité",
      filename: "modele-international.html",
      color: "blue",
      icon: "🌍"
    },
    // Modèles Design
    {
      category: "Design",
      name: "CV Minimaliste",
      description: "Design épuré et moderne",
      features: ["Espaces blancs", "Typographie soignée", "Lisibilité"],
      suitable: "Tous secteurs modernes",
      filename: "modele-minimaliste.html",
      color: "gray",
      icon: "◽"
    },
    {
      category: "Design",
      name: "CV Professionnel",
      description: "Polyvalent et professionnel",
      features: ["Couleurs sobres", "Structure claire", "ATS friendly"],
      suitable: "Tous secteurs professionnels",
      filename: "modele-professionnel.html",
      color: "blue",
      icon: "📄"
    },
    {
      category: "Design",
      name: "CV Élégant",
      description: "Raffinement et sophistication",
      features: ["Dégradés subtils", "Polices élégantes", "Mise en page soignée"],
      suitable: "Luxury, Premium, Prestige",
      filename: "modele-elegant.html",
      color: "purple",
      icon: "💎"
    },
    {
      category: "Design",
      name: "CV Premium",
      description: "Haut de gamme et distinctif",
      features: ["Design premium", "Animations CSS", "Détails raffinés"],
      suitable: "Postes senior, Direction",
      filename: "modele-premium.html",
      color: "amber",
      icon: "⭐"
    },
    {
      category: "Design",
      name: "CV Moderne Couleur",
      description: "Couleurs vives et modernes",
      features: ["Palette moderne", "Contrastes", "Dynamisme"],
      suitable: "Créatif, Marketing, Digital",
      filename: "modele-moderne-couleur.html",
      color: "cyan",
      icon: "🌈"
    }
  ];

  const categories = ["all", "Premium", "Sectoriel", "Métier", "Design"] as const;
  const categoryLabels: Record<typeof categories[number], string> = {
    "all": "Tous les Modèles (25)",
    "Premium": "Premium (4)",
    "Sectoriel": "Sectoriels (9)", 
    "Métier": "Métiers (7)",
    "Design": "Design (5)"
  };

  const filteredModels = selectedCategory === 'all' 
    ? cvModels 
    : cvModels.filter(model => model.category === selectedCategory);

  const advantages = [
    {
      icon: "🆓",
      title: "100% Gratuit",
      description: "Tous nos modèles CV sont entièrement gratuits, sans frais cachés ni abonnement obligatoire"
    },
    {
      icon: "✏️",
      title: "Édition Complète Standardisée",
      description: "NOUVEAUTÉ 2025 : Tous les 25 modèles ont maintenant les mêmes fonctionnalités d'édition en ligne"
    },
    {
      icon: "➕",
      title: "Ajout/Suppression Expériences",
      description: "Gérez vos expériences professionnelles (1-10) directement avec les boutons + et × intégrés"
    },
    {
      icon: "💾",
      title: "Auto-Save Intelligent",
      description: "Vos modifications sont automatiquement sauvegardées en local. Reprenez votre travail à tout moment"
    },
    {
      icon: "🖨️",
      title: "Impression Optimisée",
      description: "Bouton d'impression intégré avec mise en page automatiquement adaptée pour PDF et papier"
    },
    {
      icon: "⚡",
      title: "Optimisation ATS 95%",
      description: "Taux de réussite de 95% aux systèmes de tri automatique des recruteurs belges"
    },
    {
      icon: "📱",
      title: "Mobile-Responsive",
      description: "Interface d'édition adaptée mobile, tablette et desktop pour modifier partout"
    },
    {
      icon: "🇧🇪",
      title: "Standards Belges",
      description: "Respect des normes professionnelles et culturelles belges, compatibles VDAB/FOREM/Actiris"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; border: string; hover: string } } = {
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-200', hover: 'hover:bg-indigo-200' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200', hover: 'hover:bg-purple-200' },
      gray: { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200', hover: 'hover:bg-gray-200' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200', hover: 'hover:bg-blue-200' },
      cyan: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-200', hover: 'hover:bg-cyan-200' },
      red: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200', hover: 'hover:bg-red-200' },
      green: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200', hover: 'hover:bg-green-200' },
      emerald: { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-200', hover: 'hover:bg-emerald-200' },
      pink: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-200', hover: 'hover:bg-pink-200' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200', hover: 'hover:bg-orange-200' },
      amber: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200', hover: 'hover:bg-amber-200' },
      teal: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200', hover: 'hover:bg-teal-200' },
      slate: { bg: 'bg-slate-100', text: 'text-slate-800', border: 'border-slate-200', hover: 'hover:bg-slate-200' },
      violet: { bg: 'bg-violet-100', text: 'text-violet-800', border: 'border-violet-200', hover: 'hover:bg-violet-200' },
      lime: { bg: 'bg-lime-100', text: 'text-lime-800', border: 'border-lime-200', hover: 'hover:bg-lime-200' },
      stone: { bg: 'bg-stone-100', text: 'text-stone-800', border: 'border-stone-200', hover: 'hover:bg-stone-200' },
      sky: { bg: 'bg-sky-100', text: 'text-sky-800', border: 'border-sky-200', hover: 'hover:bg-sky-200' }
    };
    return colorMap[color] || colorMap.gray;
  };

  return (
    <>
      <GoogleAnalytics />
      <Head>
        <title>25 Modèles CV Gratuits 2025 - CVBoost.be | Templates Professionnels Belgique</title>
        <meta name="description" content="🚀 25 modèles CV gratuits 2025 éditables en ligne. Designs modernes, ATS optimisés, sectoriels. Téléchargement immédiat, impression HD. Spécialisés Belgique." />
        <meta name="keywords" content="modèles cv gratuits 2025, templates cv belgique, cv moderne, cv créatif, cv professionnel, générateur cv gratuit" />
        <link rel="canonical" href="https://cvboost.be/modeles-cv-gratuits-2025" />
        <meta property="og:title" content="25 Modèles CV Gratuits 2025 - CVBoost.be" />
        <meta property="og:description" content="Collection complète de 25 modèles CV gratuits éditables. Designs professionnels 2025, optimisés ATS, spécialisés par secteur." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cvboost.be/modeles-cv-gratuits-2025" />
      </Head>

      <Navigation />

      <div className="min-h-screen bg-white">
        {/* 1) Hero simple */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900">🎨 25 modèles. Une seule mission : vous faire remarquer.</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-700">Tous gratuits. Tous optimisés. Tous prêts à vous décrocher un entretien.</p>
            <div className="mt-8">
              <a href="#galerie" className="inline-flex items-center px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-black">Voir tous les modèles →</a>
            </div>
            {/* Ligne d'icônes avec micro-animations */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-700">
              <FeaturePill icon="✏️" label="Édition en ligne" />
              <FeaturePill icon="➕" label="Expériences dynamiques" />
              <FeaturePill icon="🖨️" label="PDF optimisé" />
              <FeaturePill icon="💾" label="Auto‑save" />
              <FeaturePill icon="📱" label="Mobile" />
            </div>
            {/* Carrousel lent sous le texte */}
            <div className="mt-12 opacity-90">
              <div className="relative h-72 overflow-hidden rounded-2xl">
                <SlowCarousel />
              </div>
            </div>
          </div>
        </section>

        {/* 2) Bandeau fluide Choisir → Éditer → Télécharger */}
        <section className="py-6">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-center gap-6 text-gray-700">
              <Step icon="1" label="Choisir" />
              <span className="text-gray-300">→</span>
              <Step icon="2" label="Éditer" />
              <span className="text-gray-300">→</span>
              <Step icon="3" label="Télécharger" />
            </div>
          </div>
        </section>

        {/* Filtres par Catégorie */}
        <section className="py-8 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {categoryLabels[category]}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3) Galerie cœur de page */}
        <section id="galerie" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Collection de Modèles CV Professionnels 2025
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredModels.map((model, index) => {
                const colors = getColorClasses(model.color);
                return (
                  <div key={index} className="group relative bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all border">
                    {/* Aperçu uniforme */}
                    <div className={`h-64 ${colors.bg.replace('100', '50')} p-6`}>
                      <div className="bg-white rounded-lg h-full p-4 shadow-sm">
                        <div className="flex items-center mb-3">
                          <div className={`w-10 h-10 rounded-full mr-3 flex items-center justify-center text-base ${colors.bg} ${colors.text}`}>{model.icon}</div>
                          <div className="flex-1">
                            <div className={`h-3 ${colors.bg} rounded w-24 mb-1`}></div>
                            <div className="h-2 bg-gray-200 rounded w-28"></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className={`h-2 rounded ${colors.bg} w-11/12`}></div>
                          <div className="h-2 bg-gray-200 rounded w-10/12"></div>
                          <div className="h-2 bg-gray-200 rounded w-9/12"></div>
                        </div>
                      </div>
                    </div>
                    {/* Overlay détails au survol */}
                    <div className="pointer-events-none absolute inset-0 bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-start">
                      <div className="mt-2">
                        <div className="text-xs text-gray-500 mb-1">Idéal: {model.suitable}</div>
                        <div className="text-xs text-gray-600 flex flex-wrap gap-2">
                          {model.features.slice(0,3).map((f, i) => (
                            <span key={i} className="px-2 py-1 rounded bg-gray-100">{f}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* Infos et actions */}
                    <div className="relative z-10 p-5">
                      <h3 className="text-lg font-semibold text-gray-900">{model.name}</h3>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-600">
                        <span className={`px-2 py-1 rounded ${colors.bg} ${colors.text}`}>{model.category}</span>
                        <span className="px-2 py-1 rounded bg-gray-100">GRATUIT</span>
                        <span className="px-2 py-1 rounded bg-gray-100">ATS</span>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <a href={`/modeles-cv/${model.filename}`} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-lg bg-gray-900 text-white py-2 text-sm font-medium text-center hover:bg-black">Éditer en ligne</a>
                        <a href={`/modeles-cv/${model.filename}`} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-lg bg-gray-100 text-gray-800 py-2 text-sm font-medium text-center hover:bg-gray-200">Aperçu</a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        {/* FAQ (conservée) */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Questions Fréquentes sur les Modèles CV
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Les 25 modèles CV sont-ils vraiment gratuits ?</h3>
                <p className="text-gray-700">Oui, tous nos 25 modèles CV sont 100% gratuits. Aucun frais caché, aucun abonnement requis. Édition, téléchargement et utilisation illimités pour votre recherche d'emploi.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Comment modifier les modèles ?</h3>
                <p className="text-gray-700">Cliquez simplement sur "📄 Éditer en Ligne". Tous les éléments (texte, titres, sections) sont cliquables et modifiables directement dans votre navigateur. Vos modifications sont automatiquement sauvegardées.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Les modèles sont-ils compatibles avec les ATS ?</h3>
                <p className="text-gray-700">Absolument ! Tous nos modèles 2025 sont optimisés ATS avec 98% de taux de réussite. Ils passent les filtres automatiques des systèmes de recrutement modernes.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Puis-je utiliser plusieurs modèles ?</h3>
                <p className="text-gray-700">Bien sûr ! Vous pouvez essayer tous les 25 modèles, les adapter selon vos candidatures et secteurs. Chaque modèle est spécialisé pour différents types de postes.</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg">
                <h3 className="font-bold mb-3">Comment sauvegarder en PDF ?</h3>
                <p className="text-gray-700">Utilisez Ctrl+P (Windows) ou Cmd+P (Mac), puis choisissez "Sauvegarder en PDF" comme destination. Le modèle s'adapte automatiquement pour l'impression professionnelle.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 5) Bloc émotionnel final */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto text-center px-4">
            <p className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug">
              Ce n’est pas juste un modèle. C’est la première page de votre prochaine histoire.
            </p>
            <div className="mt-6">
              <a href="/app" className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">Essayer avec l’IA</a>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
} 