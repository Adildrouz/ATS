"use client";
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Services CV */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services CV</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/modeles-cv-gratuits-2025" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Modèles CV Gratuits 2025
                </Link>
              </li>
              <li>
                <Link href="/app" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Générateur CV IA
                </Link>
              </li>
              <li>
                <Link href="/cv-video" className="text-gray-700 hover:text-blue-600 transition-colors">
                  CV Vidéo IA
                </Link>
              </li>
              <li>
                <Link href="/conseils-candidature" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Conseils Candidature
                </Link>
              </li>
            </ul>
          </div>

          {/* Lettres & Candidature */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Lettres & Candidature</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/lettre-motivation-automatique-ia" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Lettre de Motivation IA
                </Link>
              </li>
              <li>
                <Link href="/cv-optimisation-ats-belgique" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Optimisation ATS
                </Link>
              </li>
              <li>
                <Link href="/aide-cv-en-ligne-belgique" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Aide CV en Ligne
                </Link>
              </li>
              <li>
                <Link href="/aide-candidature-emploi-belgique" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Aide Candidature Emploi
                </Link>
              </li>
            </ul>
          </div>

          {/* Formation & Emploi */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Formation & Emploi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/reconversion-professionnelle-belgique-ia" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Reconversion Professionnelle
                </Link>
              </li>
              <li>
                <Link href="/formation-rapide-emploi-belgique" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Formation Rapide Emploi
                </Link>
              </li>
              <li>
                <Link href="/metiers-en-tension-belgique-2024" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Métiers en Demande 2025
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Réseaux */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">InteractJob CV</h3>
            <div className="space-y-2 text-sm">
              <p className="flex items-center text-gray-600">
                <span className="mr-2">🌐</span>
                <a href="https://interactjob.ma" className="hover:text-blue-600">interactjob.ma</a>
              </p>
              <p className="flex items-center text-gray-600">
                <span className="mr-2">📧</span>
                <a href="mailto:contact@interactjob.ma" className="hover:text-blue-600">contact@interactjob.ma</a>
              </p>
              <p className="flex items-center text-gray-600">
                <span className="mr-2">📍</span>
                <span>Maroc 🇲🇦</span>
              </p>
              <p className="flex items-center text-gray-600">
                <span className="mr-2">🎁</span>
                <span>Service 100% Gratuit</span>
              </p>

              {/* Pages légales */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <ul className="space-y-1">
                  <li>
                    <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="/mentions-legales" className="text-gray-700 hover:text-blue-600 transition-colors">
                      Mentions légales
                    </Link>
                  </li>
                  <li>
                    <Link href="/politique-confidentialite" className="text-gray-700 hover:text-blue-600 transition-colors">
                      Confidentialité
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-gray-200 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-600 mb-4 md:mb-0">
              <strong>InteractJob CV</strong> — Générateur CV IA gratuit pour le Maroc 🇲🇦
            </div>
            <div className="text-sm text-gray-700">
              Offert par <a href="https://interactjob.ma" className="text-blue-600 hover:underline">InteractJob</a>
            </div>
          </div>

          {/* SEO Keywords Footer */}
          <div className="mt-4 text-xs text-gray-600 text-center">
            CV Maroc • Générateur CV gratuit • ANAPEC • OFPPT • Reconversion professionnelle • Lettre motivation IA • Emploi Maroc
          </div>
        </div>
      </div>
    </footer>
  );
}
