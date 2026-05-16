import Head from 'next/head';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ProtectedEmailText } from '../components/ProtectedEmail';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact - CVBoost Belgique | Support et Assistance</title>
        <meta name="description" content="Contactez l'équipe CVBoost pour toute question sur votre CV ou lettre de motivation. Support technique et conseil personnalisé disponible." />
        <meta name="keywords" content="contact cvboost, support cv belgique, aide technique générateur cv, assistance cvboost" />
        <link rel="canonical" href="https://cvboost.be/contact" />
      </Head>

      <Navigation />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Contactez-nous
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une question sur votre CV ? Un problème technique ? Notre équipe est là pour vous aider !
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Informations de contact */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Informations de contact
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600">📧</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Email</h3>
                    <p className="text-gray-600">
                      <ProtectedEmailText />
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Réponse sous 24h maximum
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-green-600">📞</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Téléphone</h3>
                    <p className="text-gray-600">
                      <a href="tel:+352661943014" className="text-blue-600 hover:text-blue-800">
                        +352 661 943 014
                      </a>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Lun-Ven, 9h-18h
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-purple-600">📍</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Adresse</h3>
                    <p className="text-gray-600">
                      42 Gruuss Strooss<br />
                      9991 Weiswampach<br />
                      Luxembourg
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <span className="text-orange-600">🏢</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">Entreprise</h3>
                    <p className="text-gray-600">
                      Coden SARL<br />
                      N° TVA: LU33936508
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ rapide */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Questions fréquentes
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Mon CV ne se génère pas, que faire ?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Vérifiez que votre fichier PDF est lisible et fait moins de 5MB. 
                    En cas de problème persistant, contactez-nous avec votre fichier.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Puis-je modifier mon CV après génération ?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Oui ! Vous pouvez télécharger les fichiers Word et les modifier 
                    selon vos besoins. Le format PDF est pour l'envoi final.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Mes données sont-elles sécurisées ?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Absolument. Toutes les données sont chiffrées et automatiquement 
                    supprimées après 24h. Nous sommes 100% conformes RGPD.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Puis-je avoir un remboursement ?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Si vous n'êtes pas satisfait, contactez-nous sous 7 jours 
                    pour un remboursement complet, sans question.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Besoin d'aide immédiate ?
              </h2>
              <p className="text-gray-600 mb-6">
                Notre équipe est disponible pour vous accompagner dans votre recherche d'emploi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:hi@coden.lu" 
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  📧 Envoyer un email
                </a>
                <a 
                  href="tel:+352661943014"
                  className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                >
                  📞 Appeler maintenant
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
} 