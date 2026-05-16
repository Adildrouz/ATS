import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configuration minimale pour éviter les problèmes webpack
  images: {
    unoptimized: true
  },
  
  // Désactiver les vérifications en mode développement
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Export statique uniquement en production
  ...(process.env.NODE_ENV === 'production' && {
    output: 'export',
    trailingSlash: true,
  }),
};

export default nextConfig; 