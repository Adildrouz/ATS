import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ProtectedEmailText } from '../components/ProtectedEmail';

export default function PolitiqueConfidentialite() {
  return (
    <>
      <Head>
        <title>Politique de Confidentialité | CVBoost</title>
        <meta name="description" content="Politique de confidentialité CVBoost - Protection des données personnelles, RGPD, traitement des CV." />
        <meta name="robots" content="index, follow" />
      </Head>

      <Navigation />

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Politique de Confidentialité
          </h1>

          <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Responsable du traitement
              </h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>Responsable :</strong> Coden SARL</p>
                <p><strong>Email :</strong> <ProtectedEmailText /></p>
                <p><strong>Téléphone :</strong> +352661943014</p>
                <p><strong>Adresse :</strong> 42 Gruuss Strooss, 9991 Weiswampach, Luxembourg</p>
                <p><strong>N° TVA :</strong> LU33936508</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Données collectées
              </h2>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">📄 Données des CV</h3>
                  <p className="text-blue-700 text-sm">
                    Toutes les informations présentes dans votre CV uploadé (nom, expériences, formations, etc.)
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">🌐 Données de navigation</h3>
                  <p className="text-green-700 text-sm">
                    Adresse IP, navigateur, pages visitées (anonymisées)
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Finalités du traitement
              </h2>
              <ul className="space-y-3 text-gray-700">
                <li>• <strong>Service principal :</strong> Analyse CV et génération de documents</li>
                <li>• <strong>Amélioration :</strong> Optimisation des algorithmes IA</li>
                <li>• <strong>Support :</strong> Assistance technique aux utilisateurs</li>
                <li>• <strong>Sécurité :</strong> Prévention des abus</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Base légale
              </h2>
              <p className="text-gray-700">
                <strong>Consentement (Art. 6.1.a RGPD) :</strong> En utilisant notre service, 
                vous consentez au traitement de vos données pour la prestation du service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Durée de conservation
              </h2>
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h3 className="font-semibold text-green-800 mb-2">⚡ Suppression immédiate</h3>
                <p className="text-green-700">
                  Vos fichiers CV sont supprimés automatiquement après traitement (maximum 24h). 
                  Nous ne stockons aucun document.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Vos droits RGPD
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">🔍 Droit d'accès</h3>
                  <p className="text-blue-700 text-sm">Obtenir une copie de vos données</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">✏️ Droit de rectification</h3>
                  <p className="text-green-700 text-sm">Corriger des informations inexactes</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-red-800 mb-2">🗑️ Droit d'effacement</h3>
                  <p className="text-red-700 text-sm">Suppression de vos données</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">📦 Droit à la portabilité</h3>
                  <p className="text-purple-700 text-sm">Récupérer vos données</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Sécurité des données
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">🔐 Mesures techniques</h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Chiffrement HTTPS/TLS</li>
                    <li>• Stockage temporaire sécurisé</li>
                    <li>• Accès restreint</li>
                    <li>• Monitoring 24/7</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">🏢 Hébergement</h3>
                  <p className="text-gray-700 text-sm">
                    Serveurs Infomaniak (Suisse) conformes RGPD
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Contact et réclamations
              </h2>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-blue-700 mb-2">
                  <strong>Contact :</strong> <ProtectedEmailText />
                </p>
                <p className="text-blue-700 mb-2">
                  <strong>Téléphone :</strong> +352661943014
                </p>
                <p className="text-blue-700 text-sm">
                  <strong>Autorité de contrôle :</strong> CNPD Luxembourg (cnpd.public.lu)
                </p>
              </div>
            </section>

            <section className="border-t pt-6">
              <p className="text-sm text-gray-500 text-center">
                <strong>Dernière mise à jour :</strong> 25 janvier 2025
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
} 