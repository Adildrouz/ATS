"use client";
import Link from "next/link";

const items = [
  { title: "Moderne", color: "from-blue-500 to-indigo-600" },
  { title: "Créatif", color: "from-pink-500 to-rose-600" },
  { title: "Classique", color: "from-slate-500 to-slate-700" },
  { title: "Europass", color: "from-emerald-500 to-teal-600" },
  { title: "Communication", color: "from-fuchsia-500 to-purple-600" },
  { title: "Consulting", color: "from-amber-500 to-orange-600" },
];

function CVPreview({ color }: { color: string }) {
  return (
    <div className="h-64 rounded-xl border bg-white/90 p-4">
      {/* Bandeau d'en-tête */}
      <div className={`h-4 rounded-md bg-gradient-to-r ${color} mb-4`} />
      {/* Contenu */}
      <div className="grid grid-cols-5 gap-3">
        {/* Colonne gauche: profil */}
        <div className="col-span-2">
          <div className="w-14 h-14 rounded-full bg-gray-200 mb-3" />
          <div className="h-3 w-28 bg-gray-200 rounded mb-2" />
          <div className="h-2.5 w-20 bg-gray-100 rounded mb-4" />
          <div className="space-y-2">
            <div className="h-2 w-24 bg-gray-100 rounded" />
            <div className="h-2 w-20 bg-gray-100 rounded" />
            <div className="h-2 w-16 bg-gray-100 rounded" />
          </div>
        </div>
        {/* Colonne droite: expériences */}
        <div className="col-span-3">
          <div className="h-3 w-32 bg-gray-200 rounded mb-3" />
          <div className="space-y-2 mb-3">
            <div className="h-2.5 w-full bg-gray-100 rounded" />
            <div className="h-2.5 w-[85%] bg-gray-100 rounded" />
            <div className="h-2.5 w-[70%] bg-gray-100 rounded" />
          </div>
          <div className="h-3 w-28 bg-gray-200 rounded mb-2" />
          <div className="flex flex-wrap gap-1.5">
            <span className="h-5 w-14 rounded bg-gray-100" />
            <span className="h-5 w-16 rounded bg-gray-100" />
            <span className="h-5 w-12 rounded bg-gray-100" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ModelsCarousel() {
  return (
    <div className="w-full">
      <div className="overflow-x-auto overscroll-x-contain snap-x snap-mandatory scrollbar-none">
        <div className="flex gap-4 pr-4">
          {items.map((it, i) => (
            <div key={i} className="min-w-[320px] snap-center">
              <div className="rounded-2xl border bg-white shadow-sm p-4 hover:shadow-md transition-shadow">
                <CVPreview color={it.color} />
                <div className="mt-3 text-sm font-semibold text-gray-900">{it.title}</div>
                <div className="text-xs text-gray-600">Aperçu du template</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link href="/modeles-cv-gratuits-2025" className="inline-flex items-center px-6 py-3 rounded-full bg-slate-900 text-white font-semibold hover:bg-slate-800">
          Voir les 25 modèles gratuits
        </Link>
      </div>
    </div>
  );
}


