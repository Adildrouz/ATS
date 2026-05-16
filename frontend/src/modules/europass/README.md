# Module Europass CV Generator

## 📋 Description

Module autonome pour convertir des CV vers le format européen **Europass** officiel. Compatible avec les standards CEDEFOP et reconnu par les institutions belges (VDAB, FOREM, Actiris).

## 🚀 Installation & Intégration

### Intégration Simple

```tsx
import { EuropassToggle } from '@/modules/europass';

function VotreComposant({ cvData }) {
  return (
    <div>
      {/* Votre contenu existant */}
      
      {/* Ajout du module Europass */}
      <EuropassToggle cvData={cvData} />
    </div>
  );
}
```

### Intégration Conditionnelle

```tsx
import { EuropassToggle, isEuropassEnabled } from '@/modules/europass';

function VotreComposant({ cvData }) {
  return (
    <div>
      {isEuropassEnabled() && (
        <EuropassToggle 
          cvData={cvData} 
          className="mt-4"
        />
      )}
    </div>
  );
}
```

## 🛠️ Composants Disponibles

### 1. `EuropassToggle`
**Composant principal d'intégration**
- Bouton stylé avec drapeau UE
- Lance le générateur Europass
- Aucune modification du code existant

**Props:**
- `cvData`: Données du CV à convertir
- `className`: Classes CSS additionnelles

### 2. `EuropassGenerator`
**Interface complète de conversion**
- Conversion IA automatique
- Aperçu formaté
- Export multi-formats (HTML, JSON, XML)

### 3. `EuropassTemplate`
**Template d'affichage officiel**
- Mise en page conforme Europass
- Sections standardisées
- Style européen authentique

## 📁 Structure du Module

```
modules/europass/
├── components/
│   ├── EuropassGenerator.tsx    # Interface principale
│   ├── EuropassToggle.tsx       # Bouton d'activation
│   └── EuropassTemplate.tsx     # Template d'affichage
├── services/
│   └── europass.service.ts      # Logique conversion & export
├── types/
│   └── europass.types.ts        # Types TypeScript officiels
├── index.ts                     # Exports publics
└── README.md                    # Cette documentation
```

## ⚙️ Configuration

### Activer/Désactiver le Module

```tsx
// Dans index.ts
export const EUROPASS_MODULE_CONFIG = {
  enabled: true,  // ← Changer à false pour désactiver
  // ...
};
```

### Personnalisation

```tsx
// Utilisation avancée
import { EuropassGenerator } from '@/modules/europass';

<EuropassGenerator 
  initialData={cvData}
  onClose={() => setShowEuropass(false)}
/>
```

## 🎯 Fonctionnalités

- ✅ **Conversion IA**: Transformation automatique CV → Europass
- ✅ **Standards UE**: Conforme CEDEFOP/Europass v4.6
- ✅ **Multi-export**: HTML, JSON, XML
- ✅ **CECRL**: Niveaux linguistiques A1-C2
- ✅ **Compétences numériques**: Standards européens
- ✅ **Marché belge**: Optimisé VDAB/FOREM/Actiris
- ✅ **Mobile-first**: Interface responsive
- ✅ **Autonome**: Aucune dépendance externe

## 🗑️ Suppression Facile

### Suppression Complète

```bash
# Supprimer le dossier complet
rm -rf src/modules/europass/
```

### Suppression des Imports

```tsx
// Supprimer ces lignes de vos composants :
import { EuropassToggle } from '@/modules/europass';
// et
<EuropassToggle cvData={cvData} />
```

### Désactivation Temporaire

```tsx
// Dans europass/index.ts
export const EUROPASS_MODULE_CONFIG = {
  enabled: false,  // ← Désactive le module
  // ...
};
```

## 📊 Formats de Sortie

### HTML (Recommandé)
- Format web responsive
- Impression PDF native
- Compatible navigateurs

### JSON (Machine)
- Intégration APIs
- Traitement automatisé
- Interopérabilité

### XML (Officiel EU)
- Standard Europass officiel
- Validation CEDEFOP
- Portabilité maximale

## 🔧 API du Service

```tsx
import { EuropassService } from '@/modules/europass';

// Conversion CV → Europass
const europassData = await EuropassService.convertCVToEuropass(cvData);

// Export en format spécifique
const exportResult = await EuropassService.exportEuropass(europassData, 'html');
```

## 🌍 Standards Européens

### Niveaux CECRL (Langues)
- **A1/A2**: Élémentaire
- **B1/B2**: Indépendant  
- **C1/C2**: Expérimenté

### Classifications ISCED (Éducation)
- **ISCED-1** à **ISCED-8**: Primaire → Doctorat

### Compétences Numériques
- **Basic** → **Highly specialised**
- 5 catégories européennes standard

## 🚨 Notes Importantes

1. **Aucune pollution**: Le module n'impacte pas le code existant
2. **Suppression sûre**: Aucune dépendance croisée
3. **Données réelles**: Pas de mock, utilise vos vraies données CV
4. **Performance**: Chargement à la demande uniquement
5. **RGPD**: Traitement local, pas de stockage externe

## 🆘 Support

- **Bug**: Supprimer et recréer le dossier `europass/`
- **Intégration**: Suivre les exemples ci-dessus
- **Personnalisation**: Modifier les types et services selon besoins

---

**Made with ❤️ for European Job Market by Coden** 