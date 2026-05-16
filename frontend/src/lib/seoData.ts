import fs from 'fs';
import path from 'path';

export type VilleEntry = { slug: string; ville: string; pays: string };
export type MetierEntry = { slug: string; metier: string };

export function loadVilles(): VilleEntry[] {
  const filePath = path.join(process.cwd(), 'seo', 'data', 'villes.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed?.villes) ? parsed.villes as VilleEntry[] : [];
}

export function loadMetiers(): MetierEntry[] {
  const filePath = path.join(process.cwd(), 'seo', 'data', 'metiers.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed?.metiers) ? parsed.metiers as MetierEntry[] : [];
}

export function isVilleSlug(slug: string, villes: VilleEntry[]): VilleEntry | undefined {
  return villes.find(v => v.slug === slug);
}

export function isMetierSlug(slug: string, metiers: MetierEntry[]): MetierEntry | undefined {
  return metiers.find(m => m.slug === slug);
}


