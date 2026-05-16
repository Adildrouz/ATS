'use client';

import { useEffect } from 'react';

function getVariantFromLocation(): 'A' | 'B' | null {
  if (typeof window === 'undefined') return null;
  const url = new URL(window.location.href);
  const qp = url.searchParams.get('variant');
  if (qp && (qp.toUpperCase() === 'A' || qp.toUpperCase() === 'B')) return qp.toUpperCase() as 'A' | 'B';
  return null;
}

export default function SEOExperiment() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let variant: 'A' | 'B' | '' = '';
    const fromParam = getVariantFromLocation();
    if (fromParam) {
      variant = fromParam;
      try { document.cookie = `seo_variant=${variant}; path=/; max-age=${60 * 60 * 24 * 30}`; } catch {}
    } else {
      // read cookie
      const m = (document.cookie || '').match(/(?:^|; )seo_variant=([^;]+)/);
      if (m) variant = (m[1] as 'A' | 'B');
    }

    (window as any).seo_variant = variant || 'A';
    try {
      const meta = document.querySelector('meta[name="seo-variant"]') as HTMLMetaElement | null;
      if (meta) meta.content = (window as any).seo_variant;
      else {
        const mEl = document.createElement('meta');
        mEl.name = 'seo-variant';
        mEl.content = (window as any).seo_variant;
        document.head.appendChild(mEl);
      }
    } catch {}

    try {
      if ((window as any).gtag) {
        (window as any).gtag('event', 'page_view', { seo_variant: (window as any).seo_variant });
      }
    } catch {}
  }, []);

  return null;
}


