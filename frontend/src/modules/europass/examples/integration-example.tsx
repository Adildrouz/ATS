// Exemple d'intégration du Module Europass
// Copier/coller cet exemple dans votre composant principal

import { EuropassToggle, isEuropassEnabled } from '@/modules/europass';

// Exemple 1: Intégration simple dans un composant existant
export function ExempleIntegrationSimple({ cvData }: { cvData: any }) {
  return (
    <div className="cv-analysis-results">
      {/* Votre contenu existant */}
      <div className="analysis-content">
        <h2>Analyse de votre CV</h2>
        <p>Résultats d'analyse...</p>
      </div>

      {/* AJOUT DU MODULE EUROPASS - Une seule ligne ! */}
      <div className="mt-8">
        <EuropassToggle cvData={cvData} />
      </div>
    </div>
  );
}

// Exemple 2: Intégration conditionnelle
export function ExempleIntegrationConditionnelle({ cvData }: { cvData: any }) {
  return (
    <div className="dashboard">
      <h1>Dashboard CV</h1>
      
      {/* Actions principales */}
      <div className="actions-grid grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Action 1: Télécharger CV */}
        <button className="btn-primary">
          📄 Télécharger CV
        </button>
        
        {/* Action 2: Générer lettre motivation */}
        <button className="btn-secondary">
          ✉️ Lettre de motivation
        </button>
        
        {/* Action 3: EUROPASS (conditionnel) */}
        {isEuropassEnabled() && (
          <EuropassToggle 
            cvData={cvData} 
            className="w-full"
          />
        )}
      </div>
    </div>
  );
}

// Exemple 3: Intégration avec données complètes
export function ExempleAvecDonnees() {
  // Exemple de structure de données CV attendue
  const exempleCV = {
    personalInfo: {
      firstName: "Jean",
      lastName: "Dupont",
      email: "jean.dupont@email.com",
      phone: "+32 491 00 00 00",
      location: "Bruxelles, Belgique"
    },
    experiences: [
      {
        position: "Développeur Full-Stack",
        employer: "TechCorp SPRL",
        startDate: "01/2020",
        endDate: null, // Poste actuel
        location: "Bruxelles",
        description: "Développement d'applications web avec React et Node.js"
      }
    ],
    education: [
      {
        title: "Master en Informatique",
        institution: "UCLouvain",
        startDate: "09/2018",
        endDate: "06/2020",
        location: "Louvain-la-Neuve"
      }
    ],
    skills: ["JavaScript", "React", "Node.js", "PostgreSQL"]
  };

  return (
    <div className="page-container">
      <h1>Générateur CV + Europass</h1>
      
      <div className="content-sections">
        {/* Section principale */}
        <section className="cv-generator">
          <h2>Votre CV Standard</h2>
          <p>CV généré avec succès !</p>
        </section>

        {/* Section Europass */}
        <section className="europass-section bg-blue-50 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4 text-blue-900">
            🇪🇺 Format Européen
          </h2>
          <p className="text-gray-700 mb-4">
            Convertissez votre CV au format Europass officiel pour maximiser 
            vos chances sur le marché européen.
          </p>
          
          <EuropassToggle cvData={exempleCV} />
        </section>
      </div>
    </div>
  );
}

// Exemple 4: Gestion d'état avancée
import { useState } from 'react';

export function ExempleAvecEtat({ cvData }: { cvData: any }) {
  const [showEuropass, setShowEuropass] = useState(false);

  if (showEuropass) {
    // Mode plein écran Europass
    return (
      <div className="fixed inset-0 bg-white z-50">
        <EuropassToggle 
          cvData={cvData}
        />
      </div>
    );
  }

  return (
    <div className="cv-page">
      {/* Interface normale */}
      <div className="cv-controls">
        <button 
          onClick={() => setShowEuropass(true)}
          className="btn-europass"
        >
          🇪🇺 Passer en mode Europass
        </button>
      </div>
    </div>
  );
}

// Instructions de suppression du module
/*
SUPPRESSION DU MODULE EUROPASS:

1. Supprimer le dossier complet:
   rm -rf src/modules/europass/

2. Supprimer les imports de vos composants:
   - import { EuropassToggle } from '@/modules/europass';
   - <EuropassToggle cvData={cvData} />

3. Supprimer les exemples (ce fichier):
   rm -rf src/modules/europass/examples/

4. C'est tout ! Aucune autre dépendance à nettoyer.

DÉSACTIVATION TEMPORAIRE:
Dans src/modules/europass/index.ts, changer:
enabled: false
*/ 