import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { loadVilles, loadMetiers, isVilleSlug, isMetierSlug } from '@/lib/seoData';
import Script from 'next/script';

export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams() {
  const villes = loadVilles();
  const metiers = loadMetiers();
  return [...villes.map(v => ({ slug: v.slug })), ...metiers.map(m => ({ slug: m.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const villes = loadVilles();
  const metiers = loadMetiers();
  const ville = isVilleSlug(slug, villes);
  const metier = isMetierSlug(slug, metiers);

  if (ville) {
    return {
      title: `CV ${ville.ville} – Générateur ATS en 2 min – Dès 2 € | CVBoost`,
      description: `Candidatures à ${ville.ville} : créez un CV qui passe l’ATS. 2 min. Dès 2 €.`,
      alternates: { canonical: `/${slug}` },
    };
  }
  if (metier) {
    return {
      title: `Modèle de CV ${metier.metier} – Optimisé ATS – Téléchargement en 2 min | CVBoost`,
      description: `Exemples concrets et conseils ${metier.metier}. Générez votre CV optimisé ATS en 2 min. Dès 2 €.`,
      alternates: { canonical: `/${slug}` },
    };
  }

  return {};
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return hash >>> 0;
}

function pick<T>(arr: T[], count: number, seed: number): T[] {
  const items = [...arr];
  const result: T[] = [];
  let s = seed;
  for (let i = 0; i < count && items.length > 0; i++) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const idx = s % items.length;
    result.push(items.splice(idx, 1)[0]);
  }
  return result;
}

export default async function SEOPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const villes = loadVilles();
  const metiers = loadMetiers();
  const ville = isVilleSlug(slug, villes);
  const metier = isMetierSlug(slug, metiers);

  if (!ville && !metier) {
    notFound();
  }

  const isVille = Boolean(ville);
  const seed = hashString(slug);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero harmonisé */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {isVille ? `CV ${ville!.ville}` : `CV ${metier!.metier}`}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto mb-8">
              Générateur conforme ATS, contenu optimisé et modèles professionnels. Mobile‑first, design harmonisé, prêt à postuler.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700">
                🏠 Accéder à l’accueil
              </Link>
              <Link href="/app" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-gray-100">
                🚀 Lancer le générateur
              </Link>
              <Link href="/modeles-cv-gratuits-2025" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 text-white font-semibold border border-white/20 hover:bg-white/20">
                🎨 Voir les 25 modèles
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {isVille ? (
          <>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">CV {ville!.ville} – Générateur conforme ATS</h1>
            {(() => {
              const intro = `Candidater à ${ville!.ville} (${ville!.pays}) nécessite un CV clair, structuré et compatible ATS. CVBoost vous aide à créer un document professionnel en quelques minutes, parfaitement lisible par les systèmes de tri et apprécié des recruteurs locaux.`;
              const stepsTitle = `Comment ça marche à ${ville!.ville}`;
              const steps = [
                'Importez votre CV ou saisissez vos informations essentielles (profil, expériences, compétences).',
                'L’IA optimise la structure et les mots‑clés pour maximiser votre passage ATS.',
                'Téléchargez immédiatement un PDF prêt à postuler et partageable.'
              ];
              const benefitsTitle = `Pourquoi CVBoost pour ${ville!.ville}`;
              const benefitsPool = [
                'Optimisation ATS systématique (Workday, SAP SuccessFactors, Taleo, etc.).',
                'Templates professionnels homogènes, lisibles par machine et humains.',
                'Personnalisation par secteur et type de poste visé.',
                'Export instantané et mise à jour rapide avant chaque candidature.',
                'Compatibilité multilingue FR/NL/EN selon le marché local.'
              ];
              const sectorsTitle = `Secteurs qui recrutent à ${ville!.ville}`;
              const sectorsPool = [
                'IT & Digital', 'Santé & Soins', 'Construction & Techniques', 'Finance & Assurance', 'Logistique & Transport', 'Horeca & Tourisme', 'Services publics & Institutions'
              ];
              const pickedBenefits = pick(benefitsPool, 4, seed);
              const pickedSectors = pick(sectorsPool, 4, seed ^ 0x9e3779b9);

              const paragraphs: string[] = [];
              paragraphs.push(intro);
              paragraphs.push(`${stepsTitle}.`);
              paragraphs.push(`Étapes:`);
              paragraphs.push(steps.map((s, i) => `${i + 1}. ${s}`).join(' '));
              paragraphs.push(`${benefitsTitle}.`);
              paragraphs.push(pickedBenefits.map(b => `• ${b}`).join(' '));
              paragraphs.push(`${sectorsTitle}: ${pickedSectors.join(', ')}.`);

              // Garantir ≥ 800 caractères
              let textLen = paragraphs.join(' ').length;
              const filler = ' Grâce à une mise en page standardisée et un choix précis de mots‑clés, votre profil ressort mieux dans les tris automatiques, tout en restant clair pour les recruteurs.';
              while (textLen < 900) {
                paragraphs.push(filler);
                textLen = paragraphs.join(' ').length;
              }

              return (
                <div className="space-y-4 text-gray-700">
                  {paragraphs.map((p, idx) => (
                    <p key={idx} className="leading-relaxed">{p}</p>
                  ))}
            </div>
              );
            })()}

            {/* CTA harmonisés */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/" className="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700">🏠 Accueil</Link>
              <Link href="/app" className="inline-flex px-6 py-3 rounded-xl bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100">🚀 Générer mon CV</Link>
              <Link href="/modeles-cv-gratuits-2025" className="inline-flex px-6 py-3 rounded-xl bg-gray-100 text-gray-800 font-semibold hover:bg-gray-200">🎨 Modèles CV</Link>
            </div>

            {/* Cartes d’info harmonisées */}
            {(() => {
              const cards = [
                { icon: '🧠', title: 'Optimisation ATS', text: 'Structure, mots‑clés et sections calibrées pour les parseurs.' },
                { icon: '📱', title: 'Mobile‑first', text: 'Lecture et édition agréables sur mobile, tablette, desktop.' },
                { icon: '⚡', title: 'Export immédiat', text: 'PDF/HTML instantané, prêt pour les candidatures.' },
                { icon: '🌍', title: 'Multilingue', text: 'FR/NL/EN selon vos besoins et le marché local.' }
              ];
              const picked = pick(cards, 3, seed ^ 0x2b992ddf);
              return (
                <div className="mt-10 grid sm:grid-cols-2 gap-4">
                  {picked.map((c, i) => (
                    <div key={i} className="rounded-xl border bg-white p-5 hover:shadow-lg transition-shadow">
                      <div className="text-2xl mb-2">{c.icon}</div>
                      <div className="font-bold text-gray-900 mb-1">{c.title}</div>
                      <div className="text-sm text-gray-600">{c.text}</div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* Métiers en tension (sélection générique) */}
            {(() => {
              const pool = ['IT & Digital', 'Santé', 'Construction', 'Ingénierie', 'Logistique', 'Horeca', 'Éducation', 'Finance'];
              const list = pick(pool, 4, seed ^ 0x517cc1b7);
              return (
                <div className="mt-10">
                  <h2 className="text-2xl font-semibold mb-3">Métiers en tension – exemples</h2>
                  <div className="flex flex-wrap gap-2">
                    {list.map((s, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-sm border border-purple-200">{s}</span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Liste indicative sans données chiffrées.</p>
                </div>
              );
            })()}

            <Script id="faq-ville" type="application/ld+json" strategy="afterInteractive"
              dangerouslySetInnerHTML={{ __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                  {"@type":"Question","name":"Combien coûte CVBoost ?","acceptedAnswer":{"@type":"Answer","text":"Dès 2 € pour 1 document, 4 € pour 2, 5 € pour 3."}},
                  {"@type":"Question","name":"Mon CV passe-t-il l’ATS ?","acceptedAnswer":{"@type":"Answer","text":"Oui, nos modèles sont optimisés pour les parseurs ATS courants afin d’éviter les rejets automatiques."}},
                  {"@type":"Question","name":"En combien de temps ?","acceptedAnswer":{"@type":"Answer","text":"Moins de 2 minutes pour générer et télécharger votre CV."}}
                ]
              }) }}
            />
          </>
        ) : (
          <>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Modèle de CV {metier!.metier} – Optimisé ATS</h1>
            {(() => {
              const intro = `Pour un poste de ${metier!.metier}, votre CV doit refléter vos compétences techniques et transversales tout en respectant les contraintes des parseurs ATS. CVBoost génère une structure solide et des sections claires adaptées au métier visé.`;
              const skillsTitle = 'Compétences clés à mettre en avant';
              const skillsPool = [
                'Maîtrise des outils et standards du secteur',
                'Résultats mesurables et indicateurs de performance',
                'Collaboration et communication professionnelle',
                'Gestion des priorités et résolution de problèmes',
                'Veille métier et amélioration continue'
              ];
              const errorsTitle = 'Erreurs fréquentes à éviter';
              const errorsPool = [
                'Mise en forme complexe illisible par ATS',
                'Absence de mots‑clés du descriptif de poste',
                'Rubriques trop génériques ou trop longues',
                'Exemples d’expérience non contextualisés',
                'Informations de contact incomplètes'
              ];
              const structureTitle = 'Structure de CV recommandée';
              const structure = [
                'En‑tête (nom, coordonnées, liens utiles)',
                'Résumé professionnel orienté résultats',
                'Expériences principales avec réalisations chiffrées',
                'Compétences techniques et comportementales',
                'Formations et certifications pertinentes'
              ];

              const pickedSkills = pick(skillsPool, 4, seed);
              const pickedErrors = pick(errorsPool, 3, seed ^ 0x85ebca6b);

              const paragraphs: string[] = [];
              paragraphs.push(intro);
              paragraphs.push(`${skillsTitle}: ${pickedSkills.join(' • ')}.`);
              paragraphs.push(`${errorsTitle}: ${pickedErrors.join(' • ')}.`);
              paragraphs.push(`${structureTitle}: ${structure.map((s, i) => `${i + 1}. ${s}`).join(' ')}`);
              paragraphs.push('Conseil: faites correspondre votre vocabulaire aux offres ciblées et gardez des phrases courtes et actionnables.');

              // Garantir ≥ 800 caractères
              let textLen = paragraphs.join(' ').length;
              const filler = ' Utilisez des verbes d’action, des chiffres et des mots‑clés spécifiques au métier pour aider les algorithmes ATS à classer positivement votre candidature.';
              while (textLen < 900) {
                paragraphs.push(filler);
                textLen = paragraphs.join(' ').length;
              }

              return (
                <div className="space-y-4 text-gray-700">
                  {paragraphs.map((p, idx) => (
                    <p key={idx} className="leading-relaxed">{p}</p>
                  ))}
            </div>
              );
            })()}

            {/* CTA harmonisés */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/" className="inline-flex px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700">🏠 Accueil</Link>
              <Link href="/app" className="inline-flex px-6 py-3 rounded-xl bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100">🚀 Générer mon CV</Link>
              <Link href="/modeles-cv-gratuits-2025" className="inline-flex px-6 py-3 rounded-xl bg-gray-100 text-gray-800 font-semibold hover:bg-gray-200">🎨 Modèles CV</Link>
            </div>

            {/* Cartes d’info harmonisées */}
            {(() => {
              const cards = [
                { icon: '🧠', title: 'Optimisation ATS', text: 'Structure et mots‑clés adaptés au métier.' },
                { icon: '📊', title: 'Sections orientées résultats', text: 'Mettre en avant réalisations et indicateurs.' },
                { icon: '🧩', title: 'Compétences ciblées', text: 'Techniques et transversales équilibrées.' },
                { icon: '⚡', title: 'Export immédiat', text: 'PDF/HTML instantané, prêt à postuler.' }
              ];
              const picked = pick(cards, 3, seed ^ 0x2b992ddf);
              return (
                <div className="mt-10 grid sm:grid-cols-2 gap-4">
                  {picked.map((c, i) => (
                    <div key={i} className="rounded-xl border bg-white p-5 hover:shadow-lg transition-shadow">
                      <div className="text-2xl mb-2">{c.icon}</div>
                      <div className="font-bold text-gray-900 mb-1">{c.title}</div>
                      <div className="text-sm text-gray-600">{c.text}</div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* Métiers en tension (sélection générique) */}
            {(() => {
              const pool = ['IT & Digital', 'Santé', 'Construction', 'Ingénierie', 'Logistique', 'Horeca', 'Éducation', 'Finance'];
              const list = pick(pool, 4, seed ^ 0x517cc1b7);
              return (
                <div className="mt-10">
                  <h2 className="text-2xl font-semibold mb-3">Métiers en tension – exemples</h2>
                  <div className="flex flex-wrap gap-2">
                    {list.map((s, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-sm border border-purple-200">{s}</span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Liste indicative sans données chiffrées.</p>
                </div>
              );
            })()}

            <Script id="faq-metier" type="application/ld+json" strategy="afterInteractive"
              dangerouslySetInnerHTML={{ __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                  {"@type":"Question","name":"Mon CV passe-t-il l’ATS ?","acceptedAnswer":{"@type":"Answer","text":"Oui, nos modèles sont conçus pour cela."}},
                  {"@type":"Question","name":"Temps de génération ?","acceptedAnswer":{"@type":"Answer","text":"2 minutes."}}
                ]
              }) }}
            />
          </>
        )}

        <div className="mt-12 text-sm text-gray-500">
          <Link href="/">← Retour à l’accueil</Link>
        </div>
      </div>
    </div>
  );
}


