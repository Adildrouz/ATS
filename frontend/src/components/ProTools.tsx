"use client";

import React, { useMemo, useState } from 'react';

export function ATSScanSimulator() {
  const [text, setText] = useState("");
  const result = useMemo(() => {
    const t = text.toLowerCase();
    const hasExperience = /(expériences?|experience|professionnel)/.test(t);
    const hasEducation = /(formation|dipl[oô]me|education)/.test(t);
    const hasSkills = /(compétences?|skills)/.test(t);
    const hasContact = /(email|tél|telephone|linkedin|site)/.test(t);
    const sections = [hasExperience, hasEducation, hasSkills, hasContact];
    const score = Math.round((sections.filter(Boolean).length / 4) * 100);
    const issues: string[] = [];
    if (!hasExperience) issues.push("Section Expériences non détectée");
    if (!hasEducation) issues.push("Section Formation non détectée");
    if (!hasSkills) issues.push("Section Compétences non détectée");
    if (!hasContact) issues.push("Coordonnées ou liens professionnels manquants");
    const hints = [
      "Utiliser des titres standard (Profil, Expériences, Compétences, Formation)",
      "Dates au format MM/AAAA, ordre antéchronologique",
      "Mots‑clés de l’offre intégrés naturellement",
      "Pas de tableaux/colonnes complexes; privilégier une mise en page simple"
    ];
    return { score, issues, hints };
  }, [text]);

  return (
    <div className="rounded-xl border bg-white p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="font-bold text-gray-900">Scan ATS simulé</div>
        <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600">Simulation côté client</span>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Collez ici le contenu de votre CV (texte)…"
        className="w-full h-28 p-3 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="mt-4">
        <div className="text-sm text-gray-700 mb-2">Couverture sections</div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-2 bg-gradient-to-r from-green-500 to-emerald-600"
            style={{ width: `${result.score}%` }}
          />
        </div>
        <div className="mt-2 text-xs text-gray-500">Score simulé: {result.score}%</div>
      </div>
      {result.issues.length > 0 && (
        <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200">
          <div className="text-sm font-semibold text-amber-800 mb-1">Points à corriger</div>
          <ul className="text-sm text-amber-900 list-disc pl-5 space-y-1">
            {result.issues.map((i, idx) => (<li key={idx}>{i}</li>))}
          </ul>
        </div>
      )}
      <div className="mt-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
        <div className="text-sm font-semibold text-blue-900 mb-1">Recommandations</div>
        <ul className="text-sm text-blue-900 list-disc pl-5 space-y-1">
          {result.hints.map((h, idx) => (<li key={idx}>{h}</li>))}
        </ul>
      </div>
    </div>
  );
}

export function RecruiterHeatmap() {
  const [show, setShow] = useState(true);

  const sample = {
    name: "Camille Leroy",
    title: "Développeur Web Full‑Stack",
    location: "Bruxelles, Belgique",
    email: "camille.leroy@example.com",
    phone: "+32 470 12 34 56",
    linkedin: "linkedin.com/in/camille-leroy",
    summary:
      "Développeur full‑stack avec 5 ans d’expérience (TypeScript, React, Node.js). Habitué aux environnements agiles, j’industrialise la qualité (tests, CI/CD) et j’améliore la performance web (Core Web Vitals). J’aime transformer des besoins métiers en produits simples et efficaces.",
    skills: [
      "TypeScript, React, Next.js",
      "Node.js, Express, REST",
      "PostgreSQL, Prisma",
      "Tests (Jest, Playwright)",
      "CI/CD, Docker",
      "UX Writing, Accessibilité",
    ],
    experiences: [
      {
        role: "Full‑Stack Engineer",
        company: "FinTech BE",
        dates: "2022 – 2025",
        bullets: [
          "Refonte d’un portail clients (React/Next.js): +28% conversion",
          "APIs Node.js sécurisées (JWT, rate limiting)",
          "Optimisation LCP/INP: LCP < 2.5s, INP < 200ms",
        ],
      },
      {
        role: "Développeur Front‑End",
        company: "E‑commerce FR",
        dates: "2020 – 2022",
        bullets: [
          "Design system (Storybook) et accessibilité AA",
          "A/B testing et instrumentation analytics (GA4)",
        ],
      },
    ],
    education: {
      label: "Master Informatique – UCLouvain (2019)",
    },
  };

  return (
    <div className="rounded-xl border bg-white p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="font-bold text-gray-900">Heatmap lecture recruteur</div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-1 rounded bg-purple-50 text-purple-700">UX studies (générique)</span>
          <label className="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input type="checkbox" checked={show} onChange={() => setShow(!show)} />
            Afficher l’overlay
          </label>
        </div>
      </div>

      <div className="relative border rounded-lg overflow-hidden bg-white">
        {/* Exemple de CV générique (texte réel) */}
        <div className="grid grid-cols-3 gap-0">
          {/* Colonne latérale */}
          <div className="col-span-1 p-5 bg-gray-50 border-r">
            <div className="mb-4">
              <div className="text-xl font-bold text-gray-900">{sample.name}</div>
              <div className="text-sm text-gray-600">{sample.location}</div>
            </div>
            <div className="space-y-1 text-sm text-gray-700">
              <div><span className="font-medium">Email:</span> {sample.email}</div>
              <div><span className="font-medium">Tél:</span> {sample.phone}</div>
              <div><span className="font-medium">LinkedIn:</span> {sample.linkedin}</div>
            </div>
            <hr className="my-4" />
            <div>
              <div className="font-semibold text-gray-900 mb-2">Compétences</div>
              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                {sample.skills.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
            <hr className="my-4" />
            <div>
              <div className="font-semibold text-gray-900 mb-2">Formation</div>
              <div className="text-sm text-gray-700">{sample.education.label}</div>
            </div>
          </div>

          {/* Corps principal */}
          <div className="col-span-2 p-6">
            <div className="mb-4">
              <div className="text-2xl font-bold text-gray-900">{sample.title}</div>
              <p className="mt-2 text-gray-700 text-sm leading-relaxed">{sample.summary}</p>
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-2">Expériences</div>
              {sample.experiences.map((exp, idx) => (
                <div key={idx} className="mb-4">
                  <div className="flex items-baseline gap-2">
                    <div className="font-medium text-gray-900">{exp.role}</div>
                    <div className="text-gray-600">— {exp.company}</div>
                    <div className="ml-auto text-xs text-gray-500">{exp.dates}</div>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 mt-1">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Overlay heatmap */}
        {show && (
          <div className="absolute inset-0 pointer-events-none">
            {/* Zones chaudes (rouge) – coin haut droit (titre / coordonnées) */}
            <div className="absolute top-2 right-4 w-40 h-16 rounded-full opacity-40"
                 style={{ background: "radial-gradient(circle, rgba(239,68,68,0.9) 0%, rgba(239,68,68,0) 70%)" }} />
            {/* Zone chaude (haut centre) – titre / pitch */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-64 h-24 rounded-full opacity-35"
                 style={{ background: "radial-gradient(circle, rgba(244,63,94,0.85) 0%, rgba(244,63,94,0) 70%)" }} />
            {/* Zones tièdes (orange) – débuts d’expériences */}
            <div className="absolute top-40 right-6 w-56 h-24 rounded-full opacity-30"
                 style={{ background: "radial-gradient(circle, rgba(249,115,22,0.8) 0%, rgba(249,115,22,0) 70%)" }} />
            <div className="absolute top-64 right-6 w-56 h-24 rounded-full opacity-30"
                 style={{ background: "radial-gradient(circle, rgba(249,115,22,0.8) 0%, rgba(249,115,22,0) 70%)" }} />
            {/* Zones froides (bleu) – bas de page / colonne latérale */}
            <div className="absolute bottom-4 left-4 w-48 h-20 rounded-full opacity-30"
                 style={{ background: "radial-gradient(circle, rgba(59,130,246,0.65) 0%, rgba(59,130,246,0) 70%)" }} />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs text-gray-600">
        <span className="inline-flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500/70 inline-block" /> Chaud</span>
        <span className="inline-flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-orange-500/70 inline-block" /> Tiède</span>
        <span className="inline-flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500/60 inline-block" /> Froid</span>
        <span className="ml-auto text-purple-600 font-medium">Sensation “données exclusives”</span>
      </div>
    </div>
  );
}

export default function ProTools() {
  return (
    <div>
      <RecruiterHeatmap />
    </div>
  );
}


