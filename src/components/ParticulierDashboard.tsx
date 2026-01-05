import { useState } from 'react';
import { User, Annonce } from '../App';
import { Plus, MapPin, Briefcase, MessageSquare } from 'lucide-react';

interface ParticulierDashboardProps {
  user: User;
  annonces: Annonce[];
  onAddAnnonce: (annonce: Omit<Annonce, 'id' | 'createdAt' | 'responses'>) => void;
}

export function ParticulierDashboard({ user, annonces, onAddAnnonce }: ParticulierDashboardProps) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Menuiserie');
  const [mission, setMission] = useState('');
  const [details, setDetails] = useState('');
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number }>({ lat: 48.8566, lng: 2.3522 });

  const userAnnonces = annonces.filter(a => a.userId === user.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock geocoding based on location input
    const locationMap: { [key: string]: { lat: number; lng: number } } = {
      'paris': { lat: 48.8566, lng: 2.3522 },
      'lyon': { lat: 45.7640, lng: 4.8357 },
      'marseille': { lat: 43.2965, lng: 5.3698 },
      'toulouse': { lat: 43.6047, lng: 1.4442 },
      'bordeaux': { lat: 44.8378, lng: -0.5792 },
      'nantes': { lat: 47.2184, lng: -1.5536 },
      'lille': { lat: 50.6292, lng: 3.0573 },
      'strasbourg': { lat: 48.5734, lng: 7.7521 },
      'nice': { lat: 43.7102, lng: 7.2620 },
      'rennes': { lat: 48.1173, lng: -1.6778 }
    };

    const searchKey = location.toLowerCase().split(' ')[0];
    const coords = locationMap[searchKey] || { lat: 48.8566, lng: 2.3522 };

    onAddAnnonce({
      title,
      location,
      coordinates: coords,
      category,
      mission,
      details,
      userId: user.id,
      userName: user.name
    });
    setTitle('');
    setLocation('');
    setCategory('Menuiserie');
    setMission('');
    setDetails('');
    setShowForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Tableau de bord Particulier</h1>
        <p className="text-gray-600">Gérez vos demandes de rénovation et consultez les devis reçus</p>
      </div>

      <button
        onClick={() => setShowForm(!showForm)}
        className="mb-8 flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all"
      >
        <Plus className="w-5 h-5" />
        <span>Créer une annonce</span>
      </button>

      {showForm && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-gray-900 mb-6">Nouvelle demande de rénovation</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-gray-700 mb-2">
                Titre de l'annonce *
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Rénovation cuisine complète"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label htmlFor="location" className="block text-gray-700 mb-2">
                Lieu *
              </label>
              <input
                type="text"
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Paris 15e"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-gray-700 mb-2">
                Catégorie *
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              >
                <option value="Menuiserie">Menuiserie</option>
                <option value="Plomberie">Plomberie</option>
                <option value="Électricité">Électricité</option>
                <option value="Maçonnerie">Maçonnerie</option>
                <option value="Couverture">Couverture</option>
                <option value="Charpente">Charpente</option>
                <option value="Carrelage">Carrelage</option>
                <option value="Peinture">Peinture</option>
              </select>
            </div>

            <div>
              <label htmlFor="mission" className="block text-gray-700 mb-2">
                Type de mission *
              </label>
              <input
                type="text"
                id="mission"
                value={mission}
                onChange={(e) => setMission(e.target.value)}
                placeholder="Ex: Menuiserie, Plomberie, Électricité"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label htmlFor="details" className="block text-gray-700 mb-2">
                Détails de la mission *
              </label>
              <textarea
                id="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Décrivez votre projet en détail..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all"
              >
                Publier l'annonce
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-6">
        <h2 className="text-gray-900">Mes annonces ({userAnnonces.length})</h2>
        
        {userAnnonces.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <p className="text-gray-600">Vous n'avez pas encore publié d'annonce</p>
          </div>
        ) : (
          userAnnonces.map(annonce => (
            <div key={annonce.id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="mb-4">
                <h3 className="text-gray-900 mb-2">{annonce.title}</h3>
                <div className="flex flex-wrap gap-4 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{annonce.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Briefcase className="w-4 h-4" />
                    <span>{annonce.mission}</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{annonce.details}</p>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MessageSquare className="w-5 h-5" />
                    <span>{annonce.responses.length} réponse(s) reçue(s)</span>
                  </div>
                  <span className="text-gray-500 text-sm">Publié le {annonce.createdAt}</span>
                </div>

                {annonce.responses.length > 0 && (
                  <div className="space-y-4">
                    {annonce.responses.map(response => (
                      <div key={response.id} className="bg-orange-50 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-gray-900">{response.compagnonName}</span>
                          <span className="text-gray-500 text-sm">{response.createdAt}</span>
                        </div>
                        <p className="text-gray-700 mb-2">{response.message}</p>
                        <div className="bg-white rounded p-3">
                          <span className="text-gray-600 text-sm">Devis proposé:</span>
                          <p className="text-gray-900">{response.devis}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}