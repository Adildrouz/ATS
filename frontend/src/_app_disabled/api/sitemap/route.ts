// Désactivé pour export statique (doublon avec app/sitemap.ts)
export const dynamic = 'force-static';
export function GET() {
  return new Response('Deprecated. Use /sitemap.xml', { status: 410 });
}


