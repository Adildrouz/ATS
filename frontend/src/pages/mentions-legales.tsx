import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ProtectedEmailText } from '../components/ProtectedEmail';

export default function MentionsLegales() {
  return (
    <>
      <Head>
        <title>Mentions Légales | CVBoost</title>
        <meta name="description" content="Mentions légales du site CVBoost - Générateur CV IA spécialisé Belgique. Informations légales, éditeur, hébergement." />
        <meta name="robots" content="index, follow" />
      </Head>

      <Navigation />

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Mentions Légales
          </h1>

          <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Éditeur du site
              </h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>Dénomination sociale :</strong> Coden SARL</p>
                <p><strong>Forme juridique :</strong> Société à Responsabilité Limitée</p>
                <p><strong>Siège social :</strong> 42 Gruuss Strooss, 9991 Weiswampach, Luxembourg</p>
                <p><strong>N° TVA :</strong> LU33936508</p>
                <p><strong>Email :</strong> <ProtectedEmailText /></p>
                <p><strong>Téléphone :</strong> +352661943014</p>
                <p><strong>Activité :</strong> Services numériques et développement d'applications</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Directeur de publication
              </h2>
              <p className="text-gray-700">
                Le directeur de la publication du site cvboost.be est le représentant légal 
                de la société Coden SARL.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Hébergement
              </h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>Hébergeur :</strong> Infomaniak Network SA</p>
                <p><strong>Adresse :</strong> Rue Eugène-Marziano 25, 1227 Les Acacias, Suisse</p>
                <p><strong>Téléphone :</strong> +41 22 820 35 44</p>
                <p><strong>Site web :</strong> <a href="https://www.infomaniak.com" className="text-blue-600 hover:underline">www.infomaniak.com</a></p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Propriété intellectuelle
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  L'ensemble du contenu du site cvboost.be (textes, images, vidéos, logos, icônes, etc.) 
                  est protégé par le droit d'auteur et appartient à Coden SARL ou à ses partenaires.
                </p>
                <p>
                  Toute reproduction, distribution, modification, adaptation, retransmission ou 
                  publication de ces différents éléments est strictement interdite sans l'accord 
                  exprès par écrit de Coden SARL.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Limitation de responsabilité
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Les informations présentes sur le site cvboost.be sont données à titre indicatif. 
                  Coden SARL s'efforce de fournir des informations aussi précises que possible.
                </p>
                <p>
                  Coden SARL ne pourra être tenue responsable des dommages directs ou indirects 
                  causés au matériel de l'utilisateur lors de l'accès au site cvboost.be.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Données personnelles
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Conformément au Règlement Général sur la Protection des Données (RGPD) et à la 
                  loi belge relative à la protection des données personnelles, vous disposez d'un 
                  droit d'accès, de rectification et de suppression des données vous concernant.
                </p>
                <p>
                  Pour plus d'informations, consultez notre <a href="/politique-confidentialite" className="text-blue-600 hover:underline">
                  Politique de confidentialité</a>.
                </p>
                <p>
                  Pour exercer vos droits, contactez-nous à : <strong><ProtectedEmailText /></strong>
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Cookies
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Le site cvboost.be utilise des cookies techniques nécessaires au bon 
                  fonctionnement du service (sessions, préférences utilisateur).
                </p>
                <p>
                  Ces cookies ne collectent aucune donnée personnelle à des fins publicitaires 
                  ou de tracking. Vous pouvez les désactiver dans les paramètres de votre navigateur.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Loi applicable et juridiction
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Les présentes mentions légales sont soumises au droit luxembourgeois et belge.
                </p>
                <p>
                  En cas de litige, les tribunaux de Luxembourg et de Belgique sont seuls compétents.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. Contact
              </h2>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  Pour toute question concernant ces mentions légales :
                </p>
                <p><strong>Email :</strong> <ProtectedEmailText /></p>
                <p><strong>Téléphone :</strong> +352661943014</p>
                <p><strong>Contact :</strong> Via notre <a href="/contact" className="text-blue-600 hover:underline">page de contact</a></p>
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