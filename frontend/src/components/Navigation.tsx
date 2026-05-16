'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

function Navigation() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    setMounted(true);
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY.current && y - lastY.current > 4;
      const goingUp = y < lastY.current && lastY.current - y > 4;
      if (goingDown && y > 24) setHidden(true);
      else if (goingUp) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '/', label: 'Accueil' },
    { href: '/app', label: 'Générateur CV' },
    { href: '/modeles-cv-gratuits-2025', label: 'Modèles (25)' },
    { href: '/cv-video', label: 'CV Vidéo' },
    { href: '/conseils-candidature', label: 'Conseils' },
    { href: '/contact', label: 'Contact' }
  ];

  if (!mounted) return null;

  return (
    <header suppressHydrationWarning className={`sticky top-0 z-40 transition-transform duration-200 ease-out ${hidden ? '-translate-y-full' : 'translate-y-0'} backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b border-gray-200`}>
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold text-gray-900">InteractJob CV</Link>
        <div className="hidden md:flex items-center gap-6">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="md:hidden">
          <Link href="/app" className="px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold">Commencer</Link>
        </div>
      </nav>
    </header>
  );
}

export default Navigation;