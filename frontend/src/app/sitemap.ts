import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
import { loadVilles, loadMetiers } from '@/lib/seoData';

const BASE_URL = 'https://cvboost.be';

export default function sitemap(): MetadataRoute.Sitemap {
  const villes = loadVilles();
  const metiers = loadMetiers();
  const staticPaths = ['/', '/generateur', '/exemples', '/conseils-candidature', '/cv-video'];
  const urls = [
    ...staticPaths,
    ...villes.map(v => `/${v.slug}`),
    ...metiers.map(m => `/${m.slug}`),
  ];

  const now = new Date();
  return urls.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '/' ? 'daily' : 'weekly',
    priority: path === '/' ? 1 : 0.7,
  }));
}


