import { AppProps } from 'next/app';
import Head from 'next/head';
import '../globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        {/* Meta tags essentiels SEO */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        
        {/* Meta tags par défaut (surchargés par pages) */}
        <title>CVBoost - L'IA qui Propulse votre Carrière | CV + Europass Belgique</title>
        <meta name="description" content="CVBoost : Générateur CV IA + Format Europass officiel. Spécialisé Belgique/France. Analyse métiers en tension, reconversion professionnelle, optimisé VDAB/FOREM/Actiris." />
        
        {/* Mots-clés stratégiques */}
        <meta name="keywords" content="cvboost belgique, cv europass belgique, générateur cv europass gratuit, aide cv belgique, générateur cv gratuit, lettre motivation automatique, reconversion professionnelle, métiers tension belgique, cv maker france, aide candidature emploi" />
        
        {/* Géolocalisation */}
        <meta name="geo.region" content="BE" />
        <meta name="geo.placename" content="Belgique, France" />
        <meta name="geo.position" content="50.8503396;4.3517103" />
        <meta name="ICBM" content="50.8503396, 4.3517103" />
        
        {/* Open Graph */}
        <meta property="og:site_name" content="CVBoost" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_BE" />
        <meta property="og:locale:alternate" content="fr_FR" />
        <meta property="og:locale:alternate" content="nl_BE" />
        <meta property="og:locale:alternate" content="en_US" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@CVBoost" />
        <meta name="twitter:creator" content="@CVBoost" />
        
        {/* Favicon et icons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Preconnect pour performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Robots et crawling */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        
        {/* Schema.org LD+JSON */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://cvboost.be/#website",
                  "url": "https://cvboost.be/",
                  "name": "CVBoost",
                  "description": "CVBoost - Générateur CV IA + Format Europass officiel. Spécialisé Belgique & France. Analyse métiers en tension, reconversion professionnelle assistée IA.",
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
                  "inLanguage": ["fr-BE", "fr-FR", "nl-BE", "en-US"]
                },
                {
                  "@type": "Organization",
                  "@id": "https://cvboost.be/#organization",
                  "name": "CVBoost by Coden",
                  "url": "https://cvboost.be/",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://cvboost.be/logo.png",
                    "width": 512,
                    "height": 512
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+352-691-123-456",
                    "contactType": "customer service",
                    "areaServed": ["BE", "FR", "LU"],
                    "availableLanguage": ["French", "Dutch", "English"]
                  },
                  "sameAs": [
                    "https://linkedin.com/company/coden-lu",
                    "https://twitter.com/CVCoden"
                  ]
                },
                {
                  "@type": "SoftwareApplication",
                  "name": "CVBoost - Générateur CV IA",
                  "operatingSystem": "Web",
                  "applicationCategory": "BusinessApplication",
                  "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "4.8",
                    "ratingCount": "247",
                    "bestRating": "5"
                  },
                  "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "EUR",
                    "availability": "https://schema.org/InStock"
                  },
                  "featureList": [
                    "Analyse IA des métiers en tension Belgique",
                    "Génération CV optimisé ATS",
                    "Lettres de motivation personnalisées", 
                    "Rapports de reconversion professionnelle",
                    "Support trilingue FR/NL/EN"
                  ]
                },
                {
                  "@type": "WebPage",
                  "@id": "https://cvboost.be/#webpage",
                  "url": "https://cvboost.be/",
                  "name": "Générateur CV IA Belgique & France - CVBoost",
                  "isPartOf": {
                    "@id": "https://cvboost.be/#website"
                  },
                  "about": {
                    "@id": "https://cvboost.be/#organization"
                  },
                  "description": "Créez votre CV parfait avec notre IA spécialisée dans l'analyse des métiers en tension en Belgique et France. Optimisation ATS, reconversion assistée.",
                  "breadcrumb": {
                    "@id": "https://cvboost.be/#breadcrumb"
                  },
                  "inLanguage": "fr-BE",
                  "potentialAction": [
                    {
                      "@type": "ReadAction",
                      "target": ["https://cvboost.be/"]
                    }
                  ]
                },
                {
                  "@type": "Service",
                  "name": "Aide CV Belgique",
                  "description": "Service d'aide à la création de CV optimisé pour le marché belge avec analyse IA des métiers en tension",
                  "provider": {
                    "@id": "https://cvboost.be/#organization"
                  },
                  "areaServed": {
                    "@type": "Country",
                    "name": "Belgium"
                  },
                  "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Services CV Belgique",
                    "itemListElement": [
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "CV Optimisé ATS"
                        }
                      },
                      {
                        "@type": "Offer", 
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Lettre de Motivation IA"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service", 
                          "name": "Rapport Reconversion Professionnelle"
                        }
                      }
                    ]
                  }
                }
              ]
            })
          }}
        />
        
        {/* Hreflang pour multi-pays */}
        <link rel="alternate" href="https://cvboost.be/" hrefLang="fr-BE" />
        <link rel="alternate" href="https://cvboost.be/fr/" hrefLang="fr-FR" />
        <link rel="alternate" href="https://cvboost.be/nl/" hrefLang="nl-BE" />
        <link rel="alternate" href="https://cvboost.be/en/" hrefLang="en-US" />
        <link rel="alternate" href="https://cvboost.be/" hrefLang="x-default" />
        
        {/* Canonical */}
        <link rel="canonical" href="https://cvboost.be/" />
        
        {/* DNS Prefetch pour performance */}
        <link rel="dns-prefetch" href="//cvboost-serverless-fqp05877x-hi-codenlus-projects.vercel.app" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//www.paypal.com" />
        
        {/* Author et copyright */}
        <meta name="author" content="Coden Luxembourg" />
        <meta name="copyright" content="© 2024 Coden. Tous droits réservés." />
        
        {/* Thematic tags pour SEO local */}
        <meta name="subject" content="Aide CV et emploi Belgique France" />
        <meta name="topic" content="Générateur CV, Reconversion professionnelle, Métiers en tension" />
        <meta name="summary" content="Service IA de création CV optimisé pour marchés belge et français avec analyse des métiers en demande" />
        <meta name="Classification" content="Business, Employment, Career Development" />
        <meta name="designer" content="Coden Design Team" />
        <meta name="reply-to" content="hi@coden.lu" />
        <meta name="owner" content="Coden Luxembourg" />
        <meta name="url" content="https://cvboost.be" />
        <meta name="identifier-URL" content="https://cvboost.be" />
        <meta name="category" content="Career Services, AI Tools, Employment" />
        <meta name="coverage" content="Belgium, France, Luxembourg" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="General" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;