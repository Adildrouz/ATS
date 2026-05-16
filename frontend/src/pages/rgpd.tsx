import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ProtectedEmailText } from '../components/ProtectedEmail';

export default function RGPD() {
  return (
    <>
      <Head>
        <title>RGPD | CVBoost - Protection des données</title>
        <meta name="description" content="Informations RGPD CVBoost - Conformité Règlement Général Protection des Données, droits utilisateurs." />
        <meta name="robots" content="index, follow" />
      </Head>

      <Navigation />

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            RGPD - Protection des Données
          </h1>

          <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Qu'est-ce que le RGPD ?
              </h2>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-4">
                  Le <strong>Règlement Général sur la Protection des Données (RGPD)</strong> est 
                  une réglementation européenne entrée en vigueur le 25 mai 2018. Elle encadre 
                  le traitement des données personnelles des résidents européens.
                </p>
                <p className="text-gray-700">
                  Chez CVBoost, nous respectons scrupuleusement ces règles pour protéger 
                  vos informations personnelles.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Vos Droits RGPD
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="font-bold text-green-800 mb-3">🔍 Droit d'accès</h3>
                  <p className="text-green-700 text-sm">
                    Vous pouvez demander quelles données personnelles nous détenons sur vous.
                  </p>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-bold text-blue-800 mb-3">✏️ Droit de rectification</h3>
                  <p className="text-blue-700 text-sm">
                    Vous pouvez corriger des informations inexactes ou incomplètes.
                  </p>
                </div>

                <div className="bg-red-50 p-6 rounded-lg">
                  <h3 className="font-bold text-red-800 mb-3">🗑️ Droit à l'effacement</h3>
                  <p className="text-red-700 text-sm">
                    Vous pouvez demander la suppression de vos données ("droit à l'oubli").
                  </p>
                </div>

                <div className="bg-purple-50 p-6 rounded-lg">
                  <h3 className="font-bold text-purple-800 mb-3">📦 Droit à la portabilité</h3>
                  <p className="text-purple-700 text-sm">
                    Vous pouvez récupérer vos données dans un format lisible par machine.
                  </p>
                </div>

                <div className="bg-orange-50 p-6 rounded-lg">
                  <h3 className="font-bold text-orange-800 mb-3">⏸️ Droit de limitation</h3>
                  <p className="text-orange-700 text-sm">
                    Vous pouvez restreindre l'utilisation de vos données dans certains cas.
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-bold text-gray-800 mb-3">🚫 Droit d'opposition</h3>
                  <p className="text-gray-700 text-sm">
                    Vous pouvez vous opposer au traitement pour des motifs légitimes.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Comment nous protégeons vos données
              </h2>
              
              <div className="space-y-6">
                <div className="bg-green-50 border-l-4 border-green-500 p-6">
                  <h3 className="font-bold text-green-800 mb-2">⚡ Suppression automatique</h3>
                  <p className="text-green-700">
                    Vos fichiers CV sont automatiquement supprimés après traitement (maximum 24h). 
                    Nous ne stockons pas vos documents.
                  </p>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
                  <h3 className="font-bold text-blue-800 mb-2">🔐 Chiffrement de bout en bout</h3>
                  <p className="text-blue-700">
                    Toutes les communications sont chiffrées avec HTTPS. Vos données sont 
                    protégées pendant le transfert et le traitement.
                  </p>
                </div>

                <div className="bg-orange-50 border-l-4 border-orange-500 p-6">
                  <h3 className="font-bold text-orange-800 mb-2">🏢 Hébergement européen</h3>
                  <p className="text-orange-700">
                    Nos serveurs sont hébergés en Suisse (Infomaniak), garantissant une 
                    protection des données conforme aux standards européens.
                  </p>
                </div>

                <div className="bg-purple-50 border-l-4 border-purple-500 p-6">
                  <h3 className="font-bold text-purple-800 mb-2">🚫 Aucune vente de données</h3>
                  <p className="text-purple-700">
                    Nous ne vendons jamais vos données personnelles à des tiers. 
                    Votre confidentialité est notre priorité.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Comment exercer vos droits ?
              </h2>
              
              <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                <h3 className="font-bold text-yellow-800 mb-4">📧 Contactez notre DPO</h3>
                
                <div className="space-y-3">
                  <p className="text-yellow-700">
                    <strong>Email :</strong> <ProtectedEmailText />
                  </p>
                  <p className="text-yellow-700">
                    <strong>Délai de réponse :</strong> Maximum 30 jours
                  </p>
                  <p className="text-yellow-700">
                    <strong>Pièce requise :</strong> Copie d'une pièce d'identité pour vérification
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Réclamations
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <p>
                  Si vous estimez que nous ne respectons pas vos droits RGPD, vous pouvez :
                </p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="font-bold text-blue-800 mb-2">1️⃣ Nous contacter d'abord</h3>
                    <p className="text-blue-700 text-sm">
                      Email : <ProtectedEmailText /><br/>
                      Nous nous efforçons de résoudre tous les problèmes rapidement.
                    </p>
                  </div>

                  <div className="bg-red-50 p-6 rounded-lg">
                    <h3 className="font-bold text-red-800 mb-2">2️⃣ Saisir l'autorité compétente</h3>
                    <p className="text-red-700 text-sm">
                      <strong>CNPD Luxembourg</strong><br/>
                      Site : cnpd.public.lu<br/>
                      Tel : (+352) 26 10 60 - 1
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="border-t pt-6">
              <p className="text-sm text-gray-500 text-center">
                <strong>Dernière mise à jour :</strong> 25 janvier 2025
              </p>
            </section>
          </div>

          <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">
              Des questions sur vos données ?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Notre équipe est là pour vous aider et répondre à toutes vos questions RGPD.
            </p>
            <a 
              href="/contact" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
} 