'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function StickyCTA() {
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const check = () => setIsMobile(typeof window !== 'undefined' && window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!isMobile) return null;

  const visibleOn = ['/', '/generateur', '/exemples', '/generateur-cv-gratuit-belgique', '/exemples-cv-belgique-gratuits'];
  const show = visibleOn.includes(pathname || '/');
  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3">
      <div className="mx-auto max-w-xl">
        <Link
          href="/app"
          className="block text-center w-full px-5 py-3 rounded-2xl text-white font-semibold shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          onClick={() => {
            if (typeof window !== 'undefined' && (window as any).ev) {
              (window as any).ev('start_generator', { source: 'sticky_cta' });
            }
          }}
        >
          🚀 Obtenir mon CV en 2 min
        </Link>
      </div>
    </div>
  );
}


