"use client";
import { useEffect, useMemo, useState } from 'react';

export default function HomeDemo() {
  const [step, setStep] = useState(0);
  const [theme, setTheme] = useState<'moderne' | 'elegant'>('moderne');
  const [score, setScore] = useState(0);
  const [typedProgress, setTypedProgress] = useState(0); // 0..1 largeur du nom
  const [contentProgress, setContentProgress] = useState(0); // 0..1 remplissage lignes

  useEffect(() => {
    const timers: number[] = [] as unknown as number[];
    timers.push(window.setTimeout(() => setStep(1), 300));
    timers.push(window.setTimeout(() => setStep(2), 900));
    timers.push(window.setTimeout(() => setTheme('elegant'), 1600));
    timers.push(window.setTimeout(() => setStep(3), 2100));

    // Typing effect for name line
    const startType = Date.now();
    const typeTick = () => {
      const t = Math.min(1, (Date.now() - startType) / 900);
      setTypedProgress(t);
      if (t < 1) requestAnimationFrame(typeTick);
    };
    requestAnimationFrame(typeTick);

    // Typing content for body lines
    const startContent = Date.now();
    const contentTick = () => {
      const t = Math.min(1, (Date.now() - startContent) / 1200);
      setContentProgress(t);
      if (t < 1) requestAnimationFrame(contentTick);
    };
    requestAnimationFrame(contentTick);

    // Incrémente le score ATS
    const start = Date.now();
    const tick = () => {
      const t = Math.min(1, (Date.now() - start) / 2600);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      const target = 95;
      setScore(Math.round(eased * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return () => timers.forEach(clearTimeout);
  }, []);

  const accent = useMemo(
    () => (theme === 'moderne' ? 'from-blue-600 to-purple-600' : 'from-emerald-600 to-teal-600'),
    [theme]
  );

  return (
    <div className="w-full">
      <div className="mx-auto max-w-3xl rounded-2xl border bg-white p-6 shadow-lg">
        {/* Feuille A4 simulée */}
        <div className="relative mx-auto bg-white rounded-xl shadow-xl border overflow-hidden transition-all duration-700 h-80 md:h-96 w-full">
          {/* Badge style */}
          <div className="absolute right-4 top-4 z-10">
            <span className="rounded-full bg-black/80 text-white text-xs px-3 py-1 shadow-sm">
              Style: <span className="font-semibold capitalize">{theme}</span>
            </span>
          </div>

          {/* En-tête */}
          <div className={`h-20 w-full bg-gradient-to-r ${accent} transition-all duration-700`} />

          {/* Corps CV */}
          <div className="grid grid-cols-5 gap-0 h-full">
            {/* Colonne gauche */}
            <div className="col-span-2 p-6 border-r">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 rounded-full ${step >= 1 ? 'bg-gray-300' : 'bg-gray-200'} transition-colors`} />
                <div className="flex-1">
                  <div className="h-6 rounded bg-gray-900 mb-2 overflow-hidden">
                    <div className="h-full bg-white/0" style={{ width: 0 }} />
                    <div
                      className="h-full bg-gray-900"
                      style={{ width: `${Math.floor(typedProgress * 100)}%` }}
                    />
                  </div>
                  <div className={`h-3 w-24 rounded ${step >= 1 ? 'bg-gray-600' : 'bg-gray-200'} transition-colors`} />
                </div>
              </div>

              {/* Coordonnées */}
              <div className="space-y-2 mb-6">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${step >= 1 ? 'bg-gray-400' : 'bg-gray-200'} transition-colors`} />
                    <span
                      className={`h-2.5 rounded ${step >= 1 ? 'bg-gray-300' : 'bg-gray-200'} block transition-[width] duration-300`}
                      style={{ width: `${Math.round((65 + i * 6) * contentProgress)}%` }}
                    />
                  </div>
                ))}
              </div>

              {/* Compétences tags */}
              <div>
                <div className={`h-3 w-28 mb-2 rounded ${step >= 1 ? 'bg-gray-700' : 'bg-gray-200'}`} />
                <div className="flex flex-wrap gap-1.5">
                  {[...Array(7)].map((_, i) => (
                    <span
                      key={i}
                      className={`${step >= 2 ? 'bg-gray-200' : 'bg-gray-100'} h-5 rounded px-2 transition-all`}
                      style={{ opacity: contentProgress, transform: `scale(${0.95 + 0.05 * contentProgress})` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Colonne droite */}
            <div className="col-span-3 p-6">
              {/* Titre */}
              <div className={`h-4 w-40 rounded ${step >= 1 ? 'bg-gray-800' : 'bg-gray-200'} mb-4 transition-colors`} />

              {/* Expériences (3 blocs) */}
              {[0, 1, 2].map((b) => (
                <div key={b} className="mb-5">
                  <div className={`h-3 w-28 rounded ${step >= 1 ? 'bg-gray-700' : 'bg-gray-200'} mb-2 transition-colors`} />
                  <div className="space-y-2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-2.5 rounded ${step >= 2 ? 'bg-gray-300' : 'bg-gray-200'} transition-[width] duration-300`}
                        style={{ width: `${Math.round((90 - i * 10) * contentProgress)}%` }}
                      />
                    ))}
                  </div>
                </div>
              ))}

              {/* Ligne d’accent (changement de style) */}
              <div className={`mt-2 h-1 w-full rounded-full bg-gradient-to-r ${accent} transition-all duration-700`} />
            </div>
          </div>
        </div>

        {/* Barre score ATS */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-sm font-semibold text-gray-700 mb-2">
            <span>Compatibilité ATS</span>
            <span>{score}%</span>
          </div>
          <div className="h-2.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className={`h-2.5 bg-gradient-to-r ${accent} transition-[width] duration-300`} style={{ width: `${score}%` }} />
          </div>
          <div className="mt-2 text-xs text-gray-500 flex items-center gap-2">
            <span className={`inline-block w-2.5 h-2.5 rounded-full ${score > 85 ? 'bg-emerald-500' : 'bg-amber-400'}`} />
            {score > 85 ? 'Prêt pour la plupart des ATS' : 'Optimisation en cours…'}
          </div>
        </div>
      </div>

      {/* Mots-clés */}
      <div className="mt-6 flex items-center justify-center gap-6 text-lg font-bold">
        <span className="bg-gradient-to-r from-slate-900 to-gray-800 bg-clip-text text-transparent">Créer.</span>
        <span className="bg-gradient-to-r from-slate-900 to-gray-800 bg-clip-text text-transparent">Personnaliser.</span>
        <span className="bg-gradient-to-r from-slate-900 to-gray-800 bg-clip-text text-transparent">Décrocher.</span>
      </div>
    </div>
  );
}


