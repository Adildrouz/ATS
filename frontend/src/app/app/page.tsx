'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import UploadButton from '@/components/UploadButton';

export default function App() {
  const [input, setInput] = useState('');
  const [previewReady, setPreviewReady] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const [showPlans, setShowPlans] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const typingTimer = useRef<number | null>(null);
  const editorRef = useRef<HTMLDivElement | null>(null);

  // Éditeur (coller/importer)
  const [editorSummary, setEditorSummary] = useState('');

  useEffect(() => {
    try { (window as any).ev && (window as any).ev('view_generator'); } catch {}
  }, []);

  useEffect(() => {
    if (typingTimer.current) window.clearTimeout(typingTimer.current);
    if (input.trim().length === 0) {
      setPreviewReady(false);
      setOverlay(false);
      setShowPlans(false);
      return;
    }
    // 1) Après saisie, pré-aperçu en ~2s
    typingTimer.current = window.setTimeout(() => {
      setPreviewReady(true);
      // 2) Puis overlay et plans
      window.setTimeout(() => {
        setOverlay(true);
        window.setTimeout(() => setShowPlans(true), 900);
      }, 900);
    }, 1600);
    return () => { if (typingTimer.current) window.clearTimeout(typingTimer.current); };
  }, [input]);

  const name = useMemo(() => {
    const parts = input.trim().split(/[,|–-]|\n/);
    return parts[0] || '';
  }, [input]);
  const role = useMemo(() => {
    const parts = input.trim().split(/[,|–-]|\n/);
    return parts[1]?.trim() || 'Poste visé';
  }, [input]);
  const bullets = useMemo(() => editorSummary.trim().split('\n').filter(Boolean).slice(0, 4), [editorSummary]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* 1) Hero + champ actif + preview */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 text-center lg:text-left">
              Dites‑nous qui vous êtes. Nous créons le CV qui décroche l’entretien.
            </h1>
            <div className="mt-6">
              <label className="sr-only" htmlFor="who">Qui êtes‑vous ?</label>
              <div className="relative">
                <input
                  id="who"
                  autoFocus
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Prénom Nom, Poste visé (ex: Développeur web)"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-4 text-lg shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-100"
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">|</span>
              </div>
              {/* Bandeau RGPD + import léger */}
              <div className="mt-3 text-xs text-gray-600 flex items-center gap-3">
                <span className="px-2 py-1 rounded bg-gray-100">RGPD</span>
                <span>Suppression auto des données après génération</span>
                <button
                  type="button"
                  onClick={() => { setShowEditor(true); setPreviewReady(true); setOverlay(false); setShowPlans(false); setTimeout(() => editorRef.current?.scrollIntoView({ behavior: 'smooth' }), 50); }}
                  className="ml-auto underline hover:no-underline text-blue-700"
                >
                  Importer votre CV (optionnel)
                </button>
              </div>
            </div>

            {/* Phrase choc + icônes */}
            <div className="mt-6 flex items-center gap-4 text-gray-800 font-medium">
              <span>⏱ 3 minutes</span>
              <span>😊 Zéro stress</span>
              <span>🎯 +70% d’entretiens</span>
              <span>2€</span>
            </div>

            {/* CTA court */}
            <div className="mt-6">
              <button
                onClick={() => { setPreviewReady(true); setOverlay(true); window.setTimeout(() => setShowPlans(true), 700); }}
                className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                Générer mon CV
              </button>
            </div>
          </div>

          {/* Aperçu CV dynamique */}
          <div className="relative">
            <div className="rounded-none border-t border-b bg-white overflow-hidden">
              <div className="h-16 bg-gradient-to-r from-blue-600 to-purple-600" />
              <div className="grid grid-cols-5">
                <div className="col-span-2 p-6 border-r">
                  <div className="h-12 w-12 rounded-full bg-gray-200 mb-3" />
                  <div className="h-4 w-40 rounded bg-gray-900 mb-2" style={{ opacity: name ? 1 : 0.15 }} />
                  <div className="h-3 w-28 rounded bg-gray-500" style={{ opacity: name ? 1 : 0.2 }} />
                </div>
                <div className="col-span-3 p-6">
                  <div className="h-4 w-44 rounded bg-gray-800 mb-3" style={{ opacity: name ? 1 : 0.2 }} />
                  {(bullets.length ? bullets : [0,1,2,3]).map((_, i) => (
                    <div key={i} className="h-2.5 rounded bg-gray-200 mb-2" style={{ width: `${90 - i*12}%`, opacity: name ? 1 : 0.4 }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Overlay magie IA */}
            {previewReady && overlay && (
              <div className="absolute inset-0 backdrop-blur-sm bg-white/50 flex items-center justify-center text-center p-6">
                <div>
                  <div className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">Votre CV est prêt</div>
                  <div className="text-gray-700 mb-4">Débloquez‑le maintenant et décrochez l’entretien.</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Plans — affichés après la magie */}
        {showPlans && (
          <div className="mt-10" id="plans">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Starter */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow transition">
                <div className="text-sm text-gray-600 mb-2">Starter</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">2€</div>
                <ul className="text-sm text-gray-700 space-y-2 mb-4">
                  <li>• 1 document</li>
                  <li>• Optimisé ATS</li>
                  <li>• Export PDF</li>
                </ul>
                <button
                  onClick={() => { setShowEditor(true); setOverlay(false); setTimeout(() => editorRef.current?.scrollIntoView({ behavior: 'smooth' }), 50); }}
                  className="w-full rounded-lg bg-gray-900 text-white py-2.5 font-semibold"
                >Choisir</button>
              </div>
              {/* Optimal */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow transition">
                <div className="text-sm text-gray-600 mb-2">Optimal</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">4€</div>
                <ul className="text-sm text-gray-700 space-y-2 mb-4">
                  <li>• 2 documents</li>
                  <li>• CV + Lettre coordonnés</li>
                  <li>• Export PDF</li>
                </ul>
                <button
                  onClick={() => { setShowEditor(true); setOverlay(false); setTimeout(() => editorRef.current?.scrollIntoView({ behavior: 'smooth' }), 50); }}
                  className="w-full rounded-lg bg-gray-900 text-white py-2.5 font-semibold"
                >Choisir</button>
              </div>
              {/* Pro */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow transition">
                <div className="text-sm text-gray-600 mb-2">Pro</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">5€</div>
                <ul className="text-sm text-gray-700 space-y-2 mb-4">
                  <li>• 3 documents</li>
                  <li>• Pack complet</li>
                  <li>• Export PDF</li>
                </ul>
                <button
                  onClick={() => { setShowEditor(true); setOverlay(false); setTimeout(() => editorRef.current?.scrollIntoView({ behavior: 'smooth' }), 50); }}
                  className="w-full rounded-lg bg-gray-900 text-white py-2.5 font-semibold"
                >Choisir</button>
              </div>
            </div>
          </div>
        )}

        {/* Éditeur (carte unique, Apple-like) */}
        {showEditor && (
          <div ref={editorRef} className="mt-12">
            <div className="rounded-2xl border bg-white p-6 shadow-sm w-full">
              <div className="text-sm text-gray-600 mb-4">Importer votre CV (PDF/DOCX)</div>
              <UploadButton />
            </div>
          </div>
        )}

        {/* Logos confiance */}
        <div className="mt-12 flex items-center gap-4 text-xs text-gray-500">
          <span>Confiance marché belge:</span>
          <span className="px-2 py-1 rounded bg-gray-100">VDAB</span>
          <span className="px-2 py-1 rounded bg-gray-100">FOREM</span>
          <span className="px-2 py-1 rounded bg-gray-100">Actiris</span>
        </div>
      </div>
    </div>
  );
}