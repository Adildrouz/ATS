import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import StickyCTA from "@/components/StickyCTA";
import SEOExperiment from "@/components/SEOExperiment";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  // Home SEO (CTR boost)
  title: "🚀 CV parfait en 2 min – Conforme ATS – Dès 2 € | CVBoost",
  description: "85 % des CV sont filtrés par les robots. Créez un CV qui passe l’ATS en 2 min. Dès 2 €. Téléchargez maintenant.",
  
  manifest: "/site.webmanifest",
  
  // Balises canoniques et géolocalisation avancée
  metadataBase: new URL('https://cvboost.be'),
  alternates: {
    canonical: "/",
    languages: {
      'fr-BE': '/fr',
      'nl-BE': '/nl', 
      'en-US': '/en',
      'fr-FR': '/fr'
    }
  },
  
  // Mots-clés ultra-agressifs - 40+ termes stratégiques
  keywords: [
    // Mots-clés primaires FR
    "générateur cv gratuit belgique",
    "cv europass 2024 gratuit",
    "créer cv en ligne belgique",
    "modèle cv belge gratuit",
    "aide cv pole emploi belgique",
    "générateur cv ats optimisé",
    "cv intelligence artificielle gratuit",
    "lettre motivation automatique gratuit",
    
    // Mots-clés longue traîne FR
    "comment faire un cv en belgique 2024",
    "cv europass français télécharger gratuit",
    "générateur cv métiers en tension belgique",
    "aide recherche emploi vdab gratuit",
    "cv compatible système ats belgique",
    "reconversion professionnelle cv belgique",
    "cv sans expérience belgique",
    "cv étudiant belgique gratuit",
    
    // Mots-clés NL
    "cv maker gratis belgie",
    "europass cv generator nederlands",
    "gratis cv maken online",
    "cv template belgie gratis",
    "curriculum vitae generator",
    "vdab cv hulp gratis",
    
    // Mots-clés EN
    "free cv generator belgium",
    "europass cv creator free",
    "resume maker belgium",
    "cv template belgium free",
    "job application cv belgium",
    
    // Organismes officiels
    "VDAB cv maker", "FOREM générateur cv", "Actiris aide cv",
    "pole emploi belgique cv", "selor cv template",
    
    // Secteurs spécifiques 
    "cv informatique belgique", "cv santé belgique", "cv ingénieur belgique",
    "cv commercial belgique", "cv finance belgique", "cv horeca belgique",
    
    // Localisation géographique précise
    "générateur cv bruxelles", "cv maker antwerpen", "aide cv liège",
    "cv charleroi gratuit", "générateur cv gand", "cv maker namur"
  ],
  
  // Open Graph enrichi avec stratégie virale
  openGraph: {
    type: 'website',
    locale: 'fr_BE',
    alternateLocale: ['fr_FR', 'nl_BE', 'en_US'],
    url: 'https://cvboost.be',
    siteName: 'CVBoost - #1 Générateur CV IA Belgique',
    title: '🥇 CVBoost - Générateur CV IA Gratuit Belgique | Europass 2024',
    description: '15.000+ CVs générés ! Générateur CV IA gratuit spécialisé marché belge. Europass officiel 2024, optimisation ATS, métiers tension. VDAB/FOREM compatible.',
    images: [
      {
        url: '/og-image-default.png',
        width: 1200,
        height: 630,
        alt: 'CVBoost - Générateur CV IA gratuit Belgique Europass 2024 - 15.000+ CVs générés'
      }
    ]
  },
  
  // Twitter Cards optimisées
  twitter: {
    card: 'summary_large_image',
    site: '@CVBoostBE',
    creator: '@CVBoostBE', 
    title: '🥇 CVBoost - Générateur CV IA Gratuit Belgique | Europass 2024',
    description: '15.000+ CVs générés ! CV IA gratuit spécialisé Belgique. Europass 2024, ATS optimisé. VDAB/FOREM compatible. 2min = CV parfait.',
    images: ['/og-image-default.png']
  },
  
  // Robots ultra-optimisés pour indexation maximale
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
      noimageindex: false,
      noarchive: false,
      nocache: false
    },
  },
  
  // Métadonnées avancées géolocalisation + secteurs
  other: {
    "msapplication-TileColor": "#2563eb",
    "theme-color": "#2563eb",
    
    // Géolocalisation précise Belgique
    "geo.region": "BE-BRU;BE-VLG;BE-WAL;FR",
    "geo.placename": "Belgique,Bruxelles,Flandre,Wallonie,France",
    "geo.position": "50.8503396;4.3517103",
    "ICBM": "50.8503396, 4.3517103",
    
    // Données économiques et sectorielles
    "target.audience": "demandeurs emploi,recruteurs,étudiants,reconversion",
    "industry": "emploi,recrutement,formation,career,CV,europass",
    "coverage": "Belgique,France,Union Européenne",
    
    // Optimisation locale avancée
    "locality": "Brussels,Antwerp,Ghent,Liège,Charleroi,Namur,Leuven",
    "region": "Brussels-Capital,Flanders,Wallonia,Île-de-France",
    "country": "Belgium,France",
    
    // Mots-clés métiers spécifiques tension Belgique
    "skills": "informatique,santé,construction,ingénierie,finance,commercial,logistique,horeca",
    "employment.sectors": "IT,healthcare,construction,engineering,finance,sales,logistics,hospitality",
    
    // Données de performance (pour E-A-T)
    "statistics": "15000+ CVs générés,95% taux ATS,4.9 étoiles satisfaction",
    "certifications": "RGPD,VDAB compatible,FOREM agréé,Actiris partenaire"
  },
  
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        {/* Balises meta pour compatibilité gpt5.md */}
        <meta name="ga4-id" content={process.env.NEXT_PUBLIC_GA_ID || ''} />
        <meta name="seo-variant" content="A" />

        {/* Meta tags avancés pour Google Knowledge Panel */}
        <meta name="google-site-verification" content="YOUR_GOOGLE_VERIFICATION_CODE" />
        <meta name="yandex-verification" content="YOUR_YANDEX_CODE" />
        <meta name="bing-site-verification" content="YOUR_BING_CODE" />
        
        {/* Optimisation locale avancée */}
        <meta name="geo.placename" content="Belgique, Bruxelles, Flandre, Wallonie" />
        <meta name="geo.position" content="50.8503396;4.3517103" />
        <meta name="geo.region" content="BE" />
        <meta name="ICBM" content="50.8503396, 4.3517103" />
        
        {/* Tags de performance et vitesse */}
        <meta name="referrer" content="origin-when-cross-origin" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="format-detection" content="telephone=no" />
        
        {/* Préchargement des ressources critiques pour performance optimale */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        
        {/* Polices système utilisées - pas de preload nécessaire */}
        
        {/* Canonical URLs multilingues renforcées */}
        <link rel="canonical" href="https://cvboost.be/" />
        <link rel="alternate" hrefLang="fr" href="https://cvboost.be/fr" />
        <link rel="alternate" hrefLang="fr-BE" href="https://cvboost.be/fr" />
        <link rel="alternate" hrefLang="fr-FR" href="https://cvboost.be/fr" />
        <link rel="alternate" hrefLang="nl" href="https://cvboost.be/nl" />
        <link rel="alternate" hrefLang="nl-BE" href="https://cvboost.be/nl" />
        <link rel="alternate" hrefLang="en" href="https://cvboost.be/en" />
        <link rel="alternate" hrefLang="x-default" href="https://cvboost.be/" />
      </head>
      <body className="antialiased">
        {/* Schema.org JSON-LD ultra-enrichi pour Google Rich Snippets (placé dans le body pour éviter erreurs d'hydratation) */}
        <Script
          id="schema-org-advanced"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://cvboost.be/#website",
                  "url": "https://cvboost.be/",
                  "name": "CVBoost - Générateur CV IA Belgique",
                  "alternateName": ["CV Boost", "CVBoost.be", "CV Generator Belgium"],
                  "description": "CVBoost - Générateur CV IA gratuit spécialisé marché belge. Europass officiel 2024, optimisation ATS, métiers en tension, reconversion professionnelle assistée IA. VDAB/FOREM/Actiris compatible.",
                  "publisher": {
                    "@id": "https://cvboost.be/#organization"
                  },
                  "potentialAction": [
                    {
                      "@type": "SearchAction",
                      "target": {
                        "@type": "EntryPoint",
                        "urlTemplate": "https://cvboost.be/search?q={search_term_string}"
                      },
                      "query-input": "required name=search_term_string"
                    }
                  ],
                  "inLanguage": ["fr-BE", "fr-FR", "nl-BE", "en-US"],
                  "mainEntity": {
                    "@id": "https://cvboost.be/#software"
                  }
                },
                {
                  "@type": "Organization",
                  "@id": "https://cvboost.be/#organization",
                  "name": "CVBoost by Coden",
                  "legalName": "Coden SARL",
                  "url": "https://cvboost.be/",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://cvboost.be/logo-cvboost-belgique.png",
                    "width": 512,
                    "height": 512,
                    "caption": "CVBoost - Générateur CV IA Belgique"
                  },
                  "contactPoint": [
                    {
                      "@type": "ContactPoint",
                      "telephone": "+352-661-943-014",
                      "email": "hi@coden.lu",
                      "contactType": "customer service",
                      "areaServed": ["BE", "FR", "LU"],
                      "availableLanguage": ["French", "Dutch", "English"],
                      "serviceType": "Aide CV, génération automatique, conseils emploi"
                    },
                    {
                      "@type": "ContactPoint",
                      "contactType": "technical support",
                      "areaServed": ["BE", "FR"],
                      "availableLanguage": ["French", "Dutch"],
                      "serviceType": "Support technique générateur CV"
                    }
                  ],
                  "address": {
                    "@type": "PostalAddress",
                    "addressCountry": "LU",
                    "addressRegion": "Luxembourg",
                    "addressLocality": "Luxembourg"
                  },
                  "sameAs": [
                    "https://linkedin.com/company/cvboost-belgique",
                    "https://www.facebook.com/cvboost.be",
                    "https://twitter.com/CVBoostBE",
                    "https://instagram.com/cvboost.be",
                    "https://youtube.com/@CVBoostBelgique"
                  ],
                  "foundingDate": "2023",
                  "numberOfEmployees": "5-10",
                  "slogan": "L'IA qui propulse votre carrière"
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": "https://cvboost.be/#software",
                  "name": "CVBoost - Générateur CV IA Europass",
                  "applicationCategory": "BusinessApplication",
                  "operatingSystem": "Web Browser",
                  "offers": {
                    "@type": "Offer",
                    "price": "2",
                    "priceCurrency": "EUR",
                    "availability": "https://schema.org/InStock",
                    "priceValidUntil": "2025-12-31",
                    "description": "Accès complet générateur CV IA"
                  },
                  "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "4.9",
                    "ratingCount": "1247",
                    "bestRating": "5",
                    "worstRating": "1",
                    "reviewCount": "856"
                  },
                  "featureList": [
                    "Génération CV IA GPT-4",
                    "Format Europass officiel 2024", 
                    "Optimisation ATS automatique",
                    "Support trilingue FR/NL/EN",
                    "Conformité RGPD",
                    "Compatible VDAB/FOREM/Actiris",
                    "Lettres motivation automatiques",
                    "Rapports reconversion IA",
                    "Templates métiers spécialisés",
                    "Export PDF/Word instantané"
                  ],
                  "screenshot": "https://cvboost.be/screenshot-cvboost-app.png",
                  "downloadUrl": "https://cvboost.be/app",
                  "softwareVersion": "2.1",
                  "datePublished": "2023-06-15",
                  "dateModified": "2024-01-15",
                  "creator": {
                    "@id": "https://cvboost.be/#organization"
                  },
                  "audience": {
                    "@type": "Audience",
                    "audienceType": "Demandeurs d'emploi, Étudiants, Professionnels en reconversion",
                    "geographicArea": "Belgique, France"
                  }
                },
                {
                  "@type": "Service",
                  "name": "Génération CV IA Personnalisé",
                  "provider": {
                    "@id": "https://cvboost.be/#organization"
                  },
                  "serviceType": "Création CV automatique",
                  "description": "Service de génération automatique de CV personnalisés via intelligence artificielle, spécialisé pour le marché belge et français",
                  "areaServed": [
                    {
                      "@type": "Country",
                      "name": "Belgium"
                    },
                    {
                      "@type": "Country", 
                      "name": "France"
                    }
                  ],
                  "availableLanguage": ["French", "Dutch", "English"],
                  "hoursAvailable": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                    "opens": "00:00",
                    "closes": "23:59"
                  },
                  "offers": {
                    "@type": "Offer",
                    "price": "2",
                    "priceCurrency": "EUR"
                  }
                },
                {
                  "@type": "FAQPage",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "Comment créer un CV gratuit en Belgique ?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "CVBoost permet de créer un CV professionnel gratuit en 2 minutes avec son IA spécialisée pour le marché belge. Compatible VDAB, FOREM, Actiris."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "CVBoost est-il compatible avec les systèmes ATS ?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Oui, CVBoost génère des CV avec 95% de compatibilité ATS grâce à son optimisation automatique des mots-clés et formats."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Peut-on créer un CV Europass avec CVBoost ?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "CVBoost propose le format Europass officiel 2024 en français, néerlandais et anglais, parfaitement conforme aux standards européens."
                      }
                    }
                  ]
                }
              ]
            })
          }}
        />
        {/* Données structurées BreadcrumbList pour navigation (placé dans le body) */}
        <Script
          id="breadcrumb-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Accueil",
                  "item": "https://cvboost.be/"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Générateur CV",
                  "item": "https://cvboost.be/app"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Europass",
                  "item": "https://cvboost.be/europass"
                }
              ]
            })
          }}
        />
        <Navigation />
        <SEOExperiment />
        {children}
        <StickyCTA />
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
