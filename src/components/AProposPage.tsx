import { ExternalLink, AlertCircle, Hammer, Building2 } from 'lucide-react';

export function AProposPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-gray-900 mb-4">À propos de RénovCompagnons</h1>
        <p className="text-gray-600 text-lg">
          La plateforme qui unit l'excellence du savoir-faire des Compagnons du Devoir avec la simplicité de Leboncoin
        </p>
      </div>

      {/* Important Notice */}
      <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-6 mb-12">
        <div className="flex items-start space-x-4">
          <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-gray-900 mb-2">Important - Conditions d'utilisation</h3>
            <p className="text-gray-700 mb-3">
              Cette plateforme est exclusivement dédiée aux annonces de rénovation de <strong>biens privés</strong>. 
              Seuls les particuliers propriétaires peuvent publier des annonces concernant leurs habitations personnelles 
              (maisons, appartements, résidences secondaires).
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Pas de projets commerciaux ou professionnels</li>
              <li>Pas de sous-traitance ou revente de services</li>
              <li>Uniquement des biens dont vous êtes propriétaire</li>
            </ul>
          </div>
        </div>
      </div>

      {/* About the Companies */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <Hammer className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-gray-900">Les Compagnons du Devoir</h2>
          </div>
          <p className="text-gray-700 mb-4">
            Fondés au Moyen Âge, les Compagnons du Devoir forment une communauté d'artisans d'excellence 
            transmettant leur savoir-faire depuis des générations. Leurs formations uniques en alternance 
            produisent des professionnels hautement qualifiés dans plus de 30 métiers du bâtiment et de l'artisanat.
          </p>
          <p className="text-gray-700 mb-4">
            Menuisiers, couvreurs, plombiers, électriciens, maçons... tous partagent les valeurs du travail 
            bien fait, de la transmission du savoir et de l'excellence technique.
          </p>
          <a 
            href="https://www.compagnons-du-devoir.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors"
          >
            <span>Visiter le site officiel</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Building2 className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-gray-900">Leboncoin</h2>
          </div>
          <p className="text-gray-700 mb-4">
            Créé en 2006, Leboncoin est devenu la première plateforme de petites annonces en France. 
            Avec plus de 30 millions de visiteurs uniques par mois, c'est le réflexe des Français pour 
            acheter, vendre et échanger services entre particuliers.
          </p>
          <p className="text-gray-700 mb-4">
            Simple, accessible et local, Leboncoin a révolutionné le marché de la mise en relation 
            en créant un espace de confiance où particuliers et professionnels se rencontrent facilement.
          </p>
          <a 
            href="https://www.leboncoin.fr" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 transition-colors"
          >
            <span>Visiter le site officiel</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* About the Platform */}
      <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-8 mb-12">
        <h2 className="text-gray-900 mb-4">Notre concept</h2>
        <p className="text-gray-700 mb-4">
          RénovCompagnons combine le meilleur des deux mondes : la facilité d'utilisation et la portée 
          de Leboncoin avec la garantie de qualité et d'expertise des Compagnons du Devoir.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-gray-900 mb-2">Pour les Particuliers</h3>
            <p className="text-gray-600">
              Publiez vos projets de rénovation en quelques clics et recevez des devis de professionnels qualifiés
            </p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-gray-900 mb-2">Pour les Compagnons</h3>
            <p className="text-gray-600">
              Accédez directement aux projets qui correspondent à votre expertise et développez votre activité
            </p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-gray-900 mb-2">Qualité garantie</h3>
            <p className="text-gray-600">
              Tous les Compagnons sur la plateforme sont formés selon les standards d'excellence du réseau
            </p>
          </div>
        </div>
      </div>

      {/* Project Note */}
      <div className="bg-gray-100 rounded-lg p-6 text-center">
        <p className="text-gray-600">
          <em>Projet scolaire - Fusion conceptuelle entre Les Compagnons du Devoir et Leboncoin</em>
        </p>
      </div>
    </div>
  );
}
