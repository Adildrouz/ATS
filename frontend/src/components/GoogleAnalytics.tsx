'use client';

import Script from 'next/script';

interface GoogleAnalyticsProps {
  trackingId?: string;
}

/**
 * Charge GA4 avec garde anti double-initialisation.
 * Si GA a déjà été initialisé (window.__ga4Loaded === true), le composant ne recharge rien.
 */
export default function GoogleAnalytics({ trackingId }: GoogleAnalyticsProps) {
  const effectiveId = trackingId || (typeof process !== 'undefined' ? (process as any).env?.NEXT_PUBLIC_GA_ID : undefined) || 'G-S2RWMCG54W';
  // Garde côté client pour éviter le rendu si déjà chargé
  if (typeof window !== 'undefined' && (window as any).__ga4Loaded) {
    return null;
  }

  return (
    <>
      <Script id="ga4-precheck" strategy="beforeInteractive">
        {`
          (function(){
            if (typeof window !== 'undefined') {
              if (window.__ga4Loaded) return;
              window.__ga4Loaded = true;
            }
          })();
        `}
      </Script>

      {/* Google tag (gtag.js) */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${effectiveId}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);} 
          // exposer gtag globalement
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${effectiveId}');

          // helper évènements
          window.ev = function(name, params){ try { window.gtag && window.gtag('event', name, params || {}); } catch (e) {} };
        `}
      </Script>
    </>
  );
}