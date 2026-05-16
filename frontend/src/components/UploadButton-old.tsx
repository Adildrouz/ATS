"use client";

import React, { useState, useEffect } from "react";
import { openaiClient } from "@/services/openai-client";
import { performanceOptimizer } from "@/services/performance-optimizer";
import DocumentGenerator from "./DocumentGenerator";
import DataValidation from "./DataValidation";
import LoadingModal from "./LoadingModal";

// Définition des langues supportées (français uniquement maintenant)
type Language = 'fr';

// Traductions (français uniquement)
const translations = {
  fr: {
    title: "Générateur de Lettres de Motivation IA",
    subtitle: "Décrivez votre parcours et nous créerons vos documents professionnels",
    tellUsAboutYou: "Parlez-nous de vous",
    optionsTitle: "Plusieurs options s'offrent à vous :",
    option1: "Vous avez un CV ?",
    option1Desc: "Copiez-collez tout le contenu (ouvrez votre PDF → Ctrl+A → Ctrl+C → Ctrl+V ici)",
    option2: "Pas de CV ?",
    option2Desc: "Écrivez librement vos expériences, formations, compétences dans le désordre",
    noWorries: "Ne vous inquiétez pas :",
    noWorriesDesc: "Fautes d'orthographe, ordre, format → nous nous occupons de tout !",
    placeholder: `Exemple : 
Jean Dupont, 30 ans, Paris
Email: jean@email.com, Tel: 06.12.34.56.78

Expériences:
- Commercial chez ABC Company (2020-2024): vente B2B, prospection, suivi clients
- Stage marketing chez XYZ (2019): réseaux sociaux, événementiel

Formation:
- Master Commerce International, Université Paris 1 (2020)
- Bac ES (2018)

Compétences: négociation, anglais courant, Excel, CRM Salesforce

Ou collez directement le texte de votre CV...`,
    minChars: "caractères minimum",
    analyzing: "🔍 Analyse en cours...",
    analyzeProfile: "🚀 Analyser mon profil",
    aiAnalysis: "🎯 Notre IA va analyser votre profil et vous proposer 10 métiers pertinents",
    autoGeneration: "Puis nous créerons automatiquement CV, lettre de motivation et email de candidature",
    dataSecure: "🔒 Vos données sont sécurisées et supprimées automatiquement après génération",
    languageDetected: "Langue détectée automatiquement",
    chooseLanguage: "Vous pouvez changer si vous le souhaitez",
    writeMinimum: "Veuillez écrire votre parcours professionnel (au moins 50 caractères)",
    errorOccurred: "Une erreur est survenue lors de l'analyse",
    recommendedJobs: "Métiers recommandés pour votre profil",
    selectJob: "Sélectionnez le métier qui vous intéresse le plus",
    multipleSelection: "Sélection Multiple À La Carte",
    selectMultiple: "Sélectionnez plusieurs métiers pour générer des documents personnalisés",
    selectedJobs: "métiers sélectionnés",
    continueWithSelection: "Continuer avec la sélection",
    selectAtLeastOne: "Sélectionnez au moins un métier",
    restart: "← Recommencer",
    validation: "Validation pour :",
    step2: "Étape 2/3",
    dataVerification: "Vérification des données",
    changeJob: "← Changer de métier",
    documentGeneration: "Génération de documents",
    step3: "Étape 3/3",
    documentCreation: "Création de vos documents personnalisés",
    modifyData: "← Modifier les données",
    specificOffer: "Vous avez une offre d'emploi spécifique ?",
    pasteOffer: "Collez l'annonce ici pour une analyse personnalisée",
    offerPlaceholder: "Collez ici le contenu de l'offre d'emploi (titre, description, compétences requises, etc.)...",
    analyzeWithOffer: "🎯 Analyser avec cette offre",
    analyzingOffer: "🔍 Analyse de l'offre en cours...",
    matchAnalysis: "Analyse de compatibilité",
    customOffer: "Offre personnalisée",
    compatibilityHigh: "Excellente compatibilité",
    compatibilityMedium: "Bonne compatibilité",
    compatibilityLow: "Compatibilité à développer",
    sortByScore: "Trier par score",
    allSuggestions: "Toutes les suggestions",
    highCompatibility: "Compatibilité élevée (80%+)",
    mediumCompatibility: "Compatibilité moyenne (60-79%)",
    lowCompatibility: "Compatibilité faible (<60%)",
    strengthsLabel: "Points forts",
    improvementLabel: "À développer",
    reconversionTitle: "💡 Jobs de Reconversion Possibles",
    reconversionDesc: "Métiers accessibles avec formations/certifications adaptées à votre profil",
    requiredTraining: "Formations recommandées",
    estimatedDuration: "Durée estimée",
    months: "mois",
    salaryRange: "Fourchette salariale",
    demandRegions: "Régions de demande",
    selectForGeneration: "Sélectionner pour génération"
  }
};

interface Job {
  title: string;
  titleNL?: string; // Nom néerlandais pour Belgique
  sector?: string;
  explanation?: string;
  compatibilityScore?: number;
  strengths?: string[];
  improvementAreas?: string[];
  requiredTraining?: string[];
  estimatedDuration?: number; // en mois
  salaryRange?: string; // Fourchette salariale
  demandRegions?: string[]; // Régions où le métier est demandé
  isReconversion?: boolean;
}

interface CVData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
  };
  experiences: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    isCurrentJob: boolean;
  }>;
  education: Array<{
    institution: string;
    degree: string;
    field: string;
    year: string;
  }>;
  skills: string[];
  languages: Array<{
    language: string;
    level: string;
  }>;
}

type WorkflowStep = "upload" | "processing" | "suggestions" | "validation" | "generation";

export default function UploadButton() {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>("upload");
  const [analyzing, setAnalyzing] = useState(false);
  const [cvText, setCvText] = useState("");
  const [suggesting, setSuggesting] = useState(false);
  const [showLoadingModal, setShowLoadingModal] = useState(false);
  const [suggestions, setSuggestions] = useState<Job[]>([]);
  const [reconversionSuggestions, setReconversionSuggestions] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedJobs, setSelectedJobs] = useState<Job[]>([]); // Nouvelle state pour sélection multiple
  const [validatedData, setValidatedData] = useState<CVData | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [customJobOffer, setCustomJobOffer] = useState('');
  const [isAnalyzingOffer, setIsAnalyzingOffer] = useState(false);
  const [scoreFilter, setScoreFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [encouragementText, setEncouragementText] = useState('');
  const [encouragementIndex, setEncouragementIndex] = useState(0);
  const [lastCvTextHash, setLastCvTextHash] = useState('');
  const [lastAnalysisTime, setLastAnalysisTime] = useState(0);
  const [userLocation, setUserLocation] = useState<string>('Belgique');
  
  // 🚀 États pour optimisations performance
  const [useOptimizations, setUseOptimizations] = useState(true);
  const [analysisTime, setAnalysisTime] = useState<number | null>(null);
  const [cacheHit, setCacheHit] = useState(false);

  // Détection automatique de la langue du navigateur
  useEffect(() => {
    const detectLanguage = () => {
      const browserLang = navigator.language.toLowerCase();
      let detectedLang: Language = 'fr'; // Par défaut
      
      if (browserLang.startsWith('en')) {
        detectedLang = 'en';
      } else if (browserLang.startsWith('nl')) {
        detectedLang = 'nl';
      } else if (browserLang.startsWith('fr')) {
        detectedLang = 'fr';
      }
      
      // setCurrentLanguage(detectedLang); // Removed as per edit hint
      // setShowNotification(true); // Removed as per edit hint
      
      // Masquer la notification après 4 secondes
      // setTimeout(() => { // Removed as per edit hint
      //   setShowNotification(false); // Removed as per edit hint
      // }, 4000); // Removed as per edit hint
    };

    detectLanguage();
  }, []);

  // 🚀 Version optimisée avec cache et parallélisation
  const analyzeProfile = async () => {
    if (cvText.length < 50) {
      alert(translations.fr.writeMinimum);
      return;
    }

    // Debounce - éviter trop de requêtes rapides (délai minimum 3 secondes)
    const now = Date.now();
    if (now - lastAnalysisTime < 3000) {
      alert('Veuillez patienter 3 secondes avant une nouvelle analyse.');
      return;
    }
    setLastAnalysisTime(now);

    // Reset des états
    setSuggestions([]);
    setSelectedJob(null);
    setValidatedData(null);
    setCacheHit(false);
    setAnalysisTime(null);
    
    setAnalyzing(true);
    
    // Générer les encouragements personnalisés
    const encouragements = generateEncouragements(cvText);
    setEncouragementText(encouragements[0]);
    setEncouragementIndex(0);
    
    // Démarrer l'animation des encouragements
    const encouragementInterval = setInterval(() => {
      setEncouragementIndex(prev => {
        const nextIndex = (prev + 1) % encouragements.length;
        setEncouragementText(encouragements[nextIndex]);
        return nextIndex;
      });
    }, 2500);

    const startTime = Date.now();

    try {
      setSuggesting(true);
      setShowLoadingModal(true); // Afficher le modal de loading
      
      if (useOptimizations) {
        console.log('🚀 Utilisation du système optimisé avec cache et parallélisation...');
        
        // Mode parallèle optimisé avec cache
        const result = await performanceOptimizer.analyzeCV(cvText);
        
        // Vérifier si les données viennent du cache
        const cacheStats = performanceOptimizer.getCacheStats();
        const isCached = cacheStats.entries.some(entry => entry.includes(cvText.substring(0, 20)));
        setCacheHit(isCached);
        
        setSuggestions(result.suggestions);
        setReconversionSuggestions(result.reconversionSuggestions);
        
      } else {
        console.log('🔄 Utilisation du système classique (séquentiel)...');
        
        // Mode classique séquentiel
        const suggestions = await openaiClient.suggestJobs(cvText);
        setSuggestions(suggestions);
        
        const reconversionJobs = await openaiClient.suggestReconversionJobs(cvText, userLocation || 'Belgique');
        setReconversionSuggestions(reconversionJobs);
      }
      
      const endTime = Date.now();
      const duration = endTime - startTime;
      setAnalysisTime(duration);
      
      console.log(`⚡ Analyse terminée en ${duration}ms ${cacheHit ? '(cache)' : ''}`);
      setCurrentStep("suggestions");
      
    } catch (error) {
      console.error("Erreur analyse:", error);
      
      // Fallback vers le système classique si l'optimisé échoue
      if (useOptimizations) {
        console.log('⚠️ Fallback vers système classique...');
        try {
          const suggestions = await openaiClient.suggestJobs(cvText);
          setSuggestions(suggestions);
          
          const reconversionJobs = await openaiClient.suggestReconversionJobs(cvText, userLocation || 'Belgique');
          setReconversionSuggestions(reconversionJobs);
          
          setCurrentStep("suggestions");
        } catch (fallbackError) {
          console.error("Erreur fallback:", fallbackError);
          alert("Erreur lors de l'analyse. Veuillez réessayer.");
        }
      } else {
        alert("Erreur lors de l'analyse. Veuillez réessayer.");
      }
    } finally {
      clearInterval(encouragementInterval);
      setSuggesting(false);
      setAnalyzing(false);
      setShowLoadingModal(false); // Fermer le modal de loading
    }
  };

  const selectJob = (job: Job) => {
    setSelectedJob(job);
    setCurrentStep("validation");
  };

  // Nouvelle fonction pour la sélection multiple
  const toggleJobSelection = (job: Job) => {
    setSelectedJobs(prev => {
      const isSelected = prev.some(j => j.title === job.title);
      if (isSelected) {
        return prev.filter(j => j.title !== job.title);
      } else {
        return [...prev, job];
      }
    });
  };

  const continueWithMultipleSelection = () => {
    if (selectedJobs.length === 0) {
      alert(translations.fr.selectAtLeastOne);
      return;
    }
    // Pour la sélection multiple, on passe directement à la génération
    // On utilisera le premier métier sélectionné pour la validation des données
    setSelectedJob(selectedJobs[0]);
    setCurrentStep("validation");
  };

  const analyzeWithOffer = async () => {
    if (!customJobOffer.trim() || customJobOffer.length < 50) {
      alert(translations.fr.writeMinimum);
      return;
    }

    setIsAnalyzingOffer(true);

    try {
      // Utiliser le service client pour l'analyse avec offre
      const suggestions = await openaiClient.suggestJobs(cvText, true, customJobOffer);
      if (suggestions.length > 0) {
        setSelectedJob(suggestions[0]);
        setSuggestions(suggestions); // Stocker les suggestions pour affichage
        setCurrentStep("suggestions"); // Passer par l'étape suggestions pour montrer le résultat
      }
    } catch (error) {
      console.error("Erreur:", error);
      alert(translations.fr.errorOccurred);
    } finally {
      setIsAnalyzingOffer(false);
    }
  };

  const handleValidationComplete = (data: CVData) => {
    setValidatedData(data);
    setCurrentStep("generation");
  };

  const restart = () => {
    setCurrentStep("upload");
    setCvText("");
    setSuggestions([]);
    setSelectedJob(null);
    setSelectedJobs([]); // Réinitialiser la sélection multiple
    setValidatedData(null);
    setAnalyzing(false);
    setSuggesting(false);
    setCustomJobOffer("");
    setIsAnalyzingOffer(false);
    setScoreFilter('all');
  };

  // Fonction pour trier et filtrer les suggestions
  const getFilteredSuggestions = () => {
    let filtered = [...suggestions];
    
    // Trier par score (du plus haut au plus bas)
    filtered.sort((a, b) => (b.compatibilityScore || 0) - (a.compatibilityScore || 0));
    
    // Appliquer le filtre
    switch (scoreFilter) {
      case 'high':
        filtered = filtered.filter(job => (job.compatibilityScore || 0) >= 80);
        break;
      case 'medium':
        filtered = filtered.filter(job => (job.compatibilityScore || 0) >= 60 && (job.compatibilityScore || 0) < 80);
        break;
      case 'low':
        filtered = filtered.filter(job => (job.compatibilityScore || 0) < 60);
        break;
    }
    
    return filtered;
  };

  // Messages d'encouragement basés sur l'analyse du profil
  const generateEncouragements = (text: string) => {
    const encouragements = [];
    const lowerText = text.toLowerCase();

    // Analyse du profil
    if (lowerText.includes('manager') || lowerText.includes('chef') || lowerText.includes('responsable') || lowerText.includes('directeur')) {
      encouragements.push("🎯 Votre profil de manager transparaît ! Nous valorisons votre leadership...");
    }
    
    if (lowerText.includes('vente') || lowerText.includes('commercial') || lowerText.includes('client')) {
      encouragements.push("🤝 Excellent ! Votre expérience client/vente est un atout majeur sur le marché...");
    }
    
    if (lowerText.includes('développeur') || lowerText.includes('programmer') || lowerText.includes('code') || lowerText.includes('tech')) {
      encouragements.push("💻 Profil tech détecté ! Le secteur numérique vous ouvre de nombreuses portes...");
    }
    
    if (lowerText.includes('marketing') || lowerText.includes('communication') || lowerText.includes('digital')) {
      encouragements.push("📢 Votre background marketing/communication est très recherché actuellement...");
    }
    
    if (lowerText.includes('formation') || lowerText.includes('enseignant') || lowerText.includes('éducation')) {
      encouragements.push("📚 Votre expérience en formation/éducation ouvre vers de nombreux secteurs...");
    }

    // Messages génériques encourageants
    encouragements.push("✨ Analyse de vos compétences transférables en cours...");
    encouragements.push("🔍 Identification de secteurs porteurs pour votre profil...");
    encouragements.push("💡 Votre parcours révèle des opportunités insoupçonnées...");
    encouragements.push("🚀 Préparation de suggestions personnalisées...");
    encouragements.push("🎨 Adaptation des recommandations à votre unicité...");
    encouragements.push("⭐ Votre expérience, même courte, a de la valeur ! Nous la mettons en avant...");
    
    return encouragements;
  };

  // Étape 1: Upload
  if (currentStep === "upload") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {translations.fr.title}
            </h1>
            <p className="text-gray-600 text-lg">
              {translations.fr.subtitle}
            </p>
          </div>

          {/* Zone de texte principale */}
          <div className="space-y-6">
            <div className="border-2 border-blue-300 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                {translations.fr.tellUsAboutYou}
              </h3>
              
              <div className="mb-4 text-sm text-gray-700 bg-blue-50 p-4 rounded-lg">
                <p className="font-medium mb-3">{translations.fr.optionsTitle}</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <span className="text-blue-600 font-bold mr-2">📄</span>
                    <span><strong>{translations.fr.option1}</strong> {translations.fr.option1Desc}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 font-bold mr-2">✏️</span>
                    <span><strong>{translations.fr.option2}</strong> {translations.fr.option2Desc}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 font-bold mr-2">🔧</span>
                    <span><strong>{translations.fr.noWorries}</strong> {translations.fr.noWorriesDesc}</span>
                  </li>
                </ul>
              </div>

              <textarea
                value={cvText}
                onChange={(e) => {
                  const newText = e.target.value;
                  setCvText(newText);
                  
                  // Si le texte change significativement, nettoyer les anciens résultats
                  const newHash = newText.slice(0, 100); // Premier hash simple
                  if (newHash !== lastCvTextHash && suggestions.length > 0) {
                    setSuggestions([]);
                    setSelectedJob(null);
                    setValidatedData(null);
                    setCurrentStep("upload");
                  }
                  setLastCvTextHash(newHash);
                }}
                placeholder={translations.fr.placeholder}
                className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-y focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              
              <div className="mt-4 text-xs text-gray-500 text-center">
                {cvText.length}/50 {translations.fr.minChars}
              </div>

              {/* Sélection de localisation */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="text-sm font-semibold text-blue-800 mb-3 flex items-center">
                  <span className="mr-2">📍</span>
                  Où recherchez-vous un emploi ?
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { code: 'Belgique', label: '🇧🇪 Belgique', flag: '🇧🇪' },
                    { code: 'France', label: '🇫🇷 France', flag: '🇫🇷' },
                    { code: 'Luxembourg', label: '🇱🇺 Luxembourg', flag: '🇱🇺' }
                  ].map((location) => (
                    <button
                      key={location.code}
                      onClick={() => setUserLocation(location.code)}
                      className={`p-3 rounded-lg text-sm font-medium transition-colors border ${
                        userLocation === location.code
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-blue-700 border-blue-300 hover:bg-blue-100'
                      }`}
                    >
                      {location.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-blue-600 mt-2">
                  Cette sélection permet d'adapter les suggestions de métiers et formations à votre région 🎯
                </p>
              </div>

              {cvText.length > 50 && (
                <div className="mt-4 space-y-3">
                  <button
                    onClick={analyzeProfile}
                    disabled={analyzing}
                    className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg"
                  >
                    {analyzing ? translations.fr.analyzing : translations.fr.analyzeProfile}
                  </button>
                  
                  {/* 🚀 Indicateur de performance */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setUseOptimizations(!useOptimizations)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                          useOptimizations 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {useOptimizations ? '⚡ Mode optimisé' : '🔄 Mode classique'}
                      </button>
                      
                      {analysisTime && (
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          analysisTime < 5000 ? 'bg-green-100 text-green-700' : 
                          analysisTime < 10000 ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-red-100 text-red-700'
                        }`}>
                          ⏱️ {(analysisTime / 1000).toFixed(1)}s {cacheHit ? '(cache)' : ''}
                        </span>
                      )}
                    </div>
                    
                    {performanceOptimizer && (
                      <span className="text-gray-500">
                        📦 Cache: {performanceOptimizer.getCacheStats().size} entrées
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Informations supplémentaires */}
          <div className="mt-8 text-center">
            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-green-800 font-medium">
                {translations.fr.aiAnalysis}
              </p>
              <p className="text-xs text-green-700 mt-1">
                {translations.fr.autoGeneration}
              </p>
            </div>
            <p className="text-sm text-gray-500">
              {translations.fr.dataSecure}
            </p>
          </div>

          {/* Message d'encouragement pendant l'analyse */}
          {(analyzing || suggesting) && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 text-center animate-pulse">
                {encouragementText}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal de loading pendant l'analyse IA */}
      <LoadingModal 
        isOpen={showLoadingModal}
        message="🤖 IA en cours d'analyse de votre CV"
        details={[
          "🔍 Lecture et extraction des données...",
          "🧠 Analyse des compétences et expériences...",
          "💼 Recherche des métiers compatibles...",
          "🎯 Génération des suggestions personnalisées...",
          "✨ Finalisation et optimisation..."
        ]}
      />
    </div>
  );
} 