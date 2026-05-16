"use client";
import { useState } from 'react';
import { openaiClient } from '@/services/openai-client';

export default function CVVideoClient() {
  const [offer, setOffer] = useState('');
  const [cv, setCv] = useState('');
  const [country, setCountry] = useState<'Belgique' | 'France'>('Belgique');
  const [language, setLanguage] = useState<'fr' | 'nl' | 'en'>('fr');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onGenerate = async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await openaiClient.generateVideoCVScript({ jobOffer: offer, cvText: cv, country, language });
      setResult(data);
    } catch (e: any) {
      setError(e?.message || 'Erreur lors de la génération');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="studio" className="max-w-6xl mx-auto px-6 py-12" aria-busy={loading} aria-live="polite">
      {/* En-tête intégré */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Studio CV Vidéo</h2>
          <p className="text-gray-600 text-sm">Générez votre script + check‑list tournage. 60–90s, impact maximum.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <span className="px-2 py-1 rounded bg-blue-50 text-blue-700 font-medium">RGPD</span>
          <span className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 font-medium">Smartphone‑ready</span>
          <span className="px-2 py-1 rounded bg-purple-50 text-purple-700 font-medium">Coût IA minimal</span>
        </div>
      </div>

      {/* Stepper */}
      <ol className="mb-6 flex flex-wrap items-center gap-3 text-xs">
        <li className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600 text-white font-semibold">1. Saisir offre & CV</li>
        <li className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-700">2. Générer le script</li>
        <li className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-700">3. Filmer & envoyer</li>
      </ol>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {/* Réglages contexte */}
          <div className="flex flex-wrap gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Pays cible</label>
              <select value={country} onChange={(e) => setCountry(e.target.value as any)} className="px-3 py-2 border rounded-lg text-sm" disabled={loading}>
                <option value="Belgique">Belgique</option>
                <option value="France">France</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Langue du script</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value as any)} className="px-3 py-2 border rounded-lg text-sm" disabled={loading}>
                <option value="fr">Français</option>
                <option value="nl">Néerlandais</option>
                <option value="en">Anglais</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Offre d’emploi (coller le texte)</label>
            <textarea value={offer} onChange={(e) => setOffer(e.target.value)} className="w-full h-48 p-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50" placeholder="Titre, missions, compétences, mots‑clés, localisation…" disabled={loading} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Votre CV (coller le texte)</label>
            <textarea value={cv} onChange={(e) => setCv(e.target.value)} className="w-full h-48 p-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50" placeholder="Résumé, expériences, compétences clés…" disabled={loading} />
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onGenerate} disabled={loading || (!offer && !cv)} className="inline-flex px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50">
              {loading ? 'Génération…' : 'Générer le script vidéo'}
            </button>
            <span className="text-xs text-gray-500">Coût IA optimisé (prompt compressé, tokens limités)</span>
          </div>
          {loading && (
            <div className="mt-2 text-xs text-gray-600">Génération en cours (10–30 s)… Merci de patienter et ne rafraîchissez pas la page.</div>
          )}
          {error && <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">{error}</div>}

          {/* Encarts d’aide */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg border bg-white">
              <div className="text-xs font-semibold text-gray-900">Confidentialité</div>
              <div className="text-xs text-gray-600">Vos textes ne sont pas stockés côté serveur (génération côté client).</div>
            </div>
            <div className="p-3 rounded-lg border bg-white">
              <div className="text-xs font-semibold text-gray-900">Astuce tournage</div>
              <div className="text-xs text-gray-600">Posez le téléphone à hauteur des yeux, face à une fenêtre, micro casque si possible.</div>
            </div>
          </div>
        </div>

        <div>
          {loading ? (
            <div className="relative h-full min-h-[420px] rounded-xl border bg-white p-6">
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-xl" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin mb-4" />
                <div className="text-sm font-semibold text-gray-800">Génération du téléprompteur…</div>
                <div className="text-xs text-gray-600">Cela peut prendre 10–30 secondes selon la taille de vos textes.</div>
                <div className="mt-2 text-xs text-gray-500">N’actualisez pas la page.</div>
              </div>
            </div>
          ) : !result ? (
            <div className="h-full min-h-[420px] rounded-xl border bg-gradient-to-br from-gray-50 to-white p-6 text-gray-600">Le script et les conseils apparaîtront ici après génération.</div>
          ) : (
            <div className="space-y-6">
              <div className="rounded-xl border bg-white p-5">
                <div className="font-bold text-gray-900 mb-2">Script (téléprompteur)</div>
                <p className="whitespace-pre-wrap text-sm text-gray-800">{result.teleprompter}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-xl border bg-white p-5">
                  <div className="font-bold text-gray-900 mb-2">Structure conseillée</div>
                  <ol className="list-decimal ml-5 text-sm text-gray-700 space-y-1">
                    {result.structure?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                  </ol>
                </div>
                <div className="rounded-xl border bg-white p-5">
                  <div className="font-bold text-gray-900 mb-2">Plans suggérés</div>
                  <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
                    {result.shots?.map((sh: any, i: number) => <li key={i}><span className="font-medium">{sh.plan}:</span> {sh.conseils}</li>)}
                  </ul>
                </div>
              </div>
              <div className="rounded-xl border bg-white p-5">
                <div className="font-bold text-gray-900 mb-2">Conseils tournage</div>
                <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-700">
                  <div>
                    <div className="font-semibold">Lumière</div>
                    <ul className="list-disc ml-5">{result.tips?.lumiere?.map((t: string, i: number) => <li key={i}>{t}</li>)}</ul>
                  </div>
                  <div>
                    <div className="font-semibold">Audio</div>
                    <ul className="list-disc ml-5">{result.tips?.audio?.map((t: string, i: number) => <li key={i}>{t}</li>)}</ul>
                  </div>
                  <div>
                    <div className="font-semibold">Cadre</div>
                    <ul className="list-disc ml-5">{result.tips?.cadre?.map((t: string, i: number) => <li key={i}>{t}</li>)}</ul>
                  </div>
                  <div>
                    <div className="font-semibold">Tenue</div>
                    <ul className="list-disc ml-5">{result.tips?.tenue?.map((t: string, i: number) => <li key={i}>{t}</li>)}</ul>
                  </div>
                  <div>
                    <div className="font-semibold">Décor</div>
                    <ul className="list-disc ml-5">{result.tips?.decor?.map((t: string, i: number) => <li key={i}>{t}</li>)}</ul>
                  </div>
                  <div>
                    <div className="font-semibold">Paramètres</div>
                    <div className="text-xs text-gray-600">Durée: {result.tips?.duree || '60-90s'} • Téléprompteur: {Array.isArray(result.tips?.teleprompter) ? result.tips?.teleprompter.join(', ') : 'police 18-22, 120-140 wpm'}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA bas de page */}
      <div className="mt-12 flex flex-wrap gap-3">
        <a href="/app" className="inline-flex px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">Créer mon CV</a>
        <a href="/modeles-cv-gratuits-2025" className="inline-flex px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700">Voir les modèles</a>
      </div>
    </section>
  );
}


