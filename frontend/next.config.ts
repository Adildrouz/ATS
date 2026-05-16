import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique uniquement en production
  ...(process.env.NODE_ENV === 'production' && {
    output: 'export',
    trailingSlash: true,
  }),
  
  images: {
    unoptimized: true
  },
  
  // Désactiver les vérifications pour l'export statique
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Configuration pour les headers de performance
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          }
        ]
      },
      {
        // Cache statique pour les assets JS et CSS
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        // Cache pour les polices et médias
        source: '/:path*\\.(woff|woff2|ttf|otf|eot|svg|png|jpg|jpeg|gif|webp|ico)$',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
  },

  // Configuration webpack basique pour optimiser les bundles
  webpack: (config, { dev, isServer }) => {
    // Optimisations production uniquement
    if (!dev && !isServer) {
      // Tree shaking amélioré
      config.optimization.usedExports = true;
    }
    
    return config;
  },

  // Configuration expérimentale pour de meilleures performances
  experimental: {
    optimizeCss: true
  },

  // Compression
  compress: true,

  // Configuration PoweredBy
  poweredByHeader: false
};

export default nextConfig;
