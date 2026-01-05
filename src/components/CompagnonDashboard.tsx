import { useState, useMemo } from 'react';
import { User, Annonce, Response } from '../App';
import { Filter, MapPin as MapPinIcon, Briefcase, Calendar, Send } from 'lucide-react';

interface CompagnonDashboardProps {
  user: User;
  annonces: Annonce[];
  onAddResponse: (annonceId: string, response: Omit<Response, 'id' | 'createdAt'>) => void;
}

const categories = [
  'Toutes',
  'Menuiserie',
  'Plomberie',
  'Électricité',
  'Maçonnerie',
  'Couverture',
  'Charpente',
  'Carrelage',
  'Peinture'
];

export function CompagnonDashboard({ user, annonces, onAddResponse }: CompagnonDashboardProps) {
  const [selectedAnnonce, setSelectedAnnonce] = useState<string | null>(null);
  const [hoveredAnnonce, setHoveredAnnonce] = useState<string | null>(null);
  const [devis, setDevis] = useState('');
  const [message, setMessage] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  
  // Filters
  const [searchLocation, setSearchLocation] = useState('');
  const [radius, setRadius] = useState(100);
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [centerCoords, setCenterCoords] = useState<{ lat: number; lng: number } | null>(null);

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Convert lat/lng to SVG coordinates
  const latLngToSVG = (lat: number, lng: number) => {
    // France bounds approximately
    const minLat = 41.3;
    const maxLat = 51.1;
    const minLng = -5.0;
    const maxLng = 9.6;
    
    const svgWidth = 800;
    const svgHeight = 900;
    
    const x = ((lng - minLng) / (maxLng - minLng)) * svgWidth;
    const y = ((maxLat - lat) / (maxLat - minLat)) * svgHeight;
    
    return { x, y };
  };

  // Filter annonces based on criteria
  const filteredAnnonces = useMemo(() => {
    let filtered = [...annonces];

    // Filter by category
    if (selectedCategory !== 'Toutes') {
      filtered = filtered.filter(a => a.category === selectedCategory);
    }

    // Filter by location and radius
    if (centerCoords) {
      filtered = filtered.filter(a => {
        const distance = calculateDistance(
          centerCoords.lat,
          centerCoords.lng,
          a.coordinates.lat,
          a.coordinates.lng
        );
        return distance <= radius;
      });
    }

    // Sort by date (oldest first)
    filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

    return filtered;
  }, [annonces, selectedCategory, centerCoords, radius]);

  const handleSearchLocation = () => {
    // Mock geocoding - in real app, use a geocoding API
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

    const searchKey = searchLocation.toLowerCase().trim();
    if (locationMap[searchKey]) {
      setCenterCoords(locationMap[searchKey]);
    } else {
      // If not found, center on France
      setCenterCoords({ lat: 46.603354, lng: 1.888334 });
    }
  };

  const handleResetFilters = () => {
    setSearchLocation('');
    setRadius(100);
    setSelectedCategory('Toutes');
    setCenterCoords(null);
  };

  const handleSubmitResponse = (annonceId: string) => {
    if (devis && message) {
      onAddResponse(annonceId, {
        compagnonId: user.id,
        compagnonName: user.name,
        devis,
        message
      });
      setDevis('');
      setMessage('');
      setSelectedAnnonce(null);
    }
  };

  const handleMarkerClick = (annonceId: string) => {
    const element = document.getElementById(`annonce-${annonceId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Filters */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-gray-900">Annonces de rénovation</h1>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors"
            >
              <Filter className="w-5 h-5" />
              <span>{showFilters ? 'Masquer' : 'Afficher'} les filtres</span>
            </button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-gray-700 text-sm mb-2">
                  Lieu
                </label>
                <input
                  type="text"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearchLocation()}
                  placeholder="Ex: Paris, Lyon..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm mb-2">
                  Rayon (km)
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="10"
                    max="200"
                    step="10"
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-gray-700 min-w-[60px]">{radius} km</span>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 text-sm mb-2">
                  Catégorie
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-end space-x-2">
                <button
                  onClick={handleSearchLocation}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all"
                >
                  Rechercher
                </button>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Réinitialiser
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Map and List */}
      <div className="flex-1 flex overflow-hidden">
        {/* Map */}
        <div className="w-1/2 relative bg-gradient-to-br from-blue-50 to-blue-100 overflow-auto">
          <div className="p-8 min-w-[800px] min-h-[900px]">
            <svg
              viewBox="0 0 800 900"
              className="w-full h-full"
              style={{ maxWidth: '800px', maxHeight: '900px' }}
            >
              {/* Simplified France outline */}
              <path
                d="M 150 150 L 200 120 L 250 130 L 300 110 L 350 115 L 400 100 L 450 120 L 500 140 L 550 160 L 600 150 L 650 170 L 680 200 L 700 250 L 710 300 L 700 350 L 690 400 L 680 450 L 670 500 L 660 550 L 650 600 L 630 650 L 600 680 L 550 700 L 500 710 L 450 720 L 400 730 L 350 740 L 300 750 L 250 760 L 200 750 L 180 720 L 160 680 L 150 640 L 140 590 L 130 540 L 125 490 L 120 440 L 118 390 L 120 340 L 125 290 L 130 240 L 140 190 Z"
                fill="#E8F4F8"
                stroke="#3B82F6"
                strokeWidth="2"
              />
              
              {/* Grid lines */}
              <g opacity="0.2">
                {[0, 100, 200, 300, 400, 500, 600, 700, 800].map(x => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="900" stroke="#94A3B8" strokeWidth="1" strokeDasharray="5,5" />
                ))}
                {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map(y => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="800" y2={y} stroke="#94A3B8" strokeWidth="1" strokeDasharray="5,5" />
                ))}
              </g>

              {/* Markers for annonces */}
              {filteredAnnonces.map(annonce => {
                const pos = latLngToSVG(annonce.coordinates.lat, annonce.coordinates.lng);
                const isHovered = hoveredAnnonce === annonce.id;
                
                return (
                  <g
                    key={annonce.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onMouseEnter={() => setHoveredAnnonce(annonce.id)}
                    onMouseLeave={() => setHoveredAnnonce(null)}
                    onClick={() => handleMarkerClick(annonce.id)}
                    className="cursor-pointer"
                  >
                    {/* Pin shadow */}
                    <ellipse
                      cx="0"
                      cy="32"
                      rx={isHovered ? "8" : "6"}
                      ry={isHovered ? "3" : "2"}
                      fill="rgba(0,0,0,0.2)"
                    />
                    
                    {/* Pin body */}
                    <path
                      d="M 0,-20 C -8,-20 -15,-13 -15,-5 C -15,0 0,20 0,20 C 0,20 15,0 15,-5 C 15,-13 8,-20 0,-20 Z"
                      fill={isHovered ? "#EF4444" : "#F97316"}
                      stroke="white"
                      strokeWidth="2"
                      className="transition-all duration-200"
                    />
                    
                    {/* Pin center dot */}
                    <circle
                      cx="0"
                      cy="-5"
                      r="4"
                      fill="white"
                    />
                    
                    {/* Tooltip on hover */}
                    {isHovered && (
                      <g>
                        <rect
                          x="-80"
                          y="-60"
                          width="160"
                          height="30"
                          fill="white"
                          stroke="#F97316"
                          strokeWidth="2"
                          rx="4"
                        />
                        <text
                          x="0"
                          y="-42"
                          textAnchor="middle"
                          fill="#1F2937"
                          fontSize="12"
                          fontWeight="600"
                        >
                          {annonce.title.substring(0, 20)}...
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Results count overlay */}
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2">
            <p className="text-gray-700">
              <span className="text-orange-600">{filteredAnnonces.length}</span> annonce(s) trouvée(s)
            </p>
          </div>
        </div>

        {/* Annonces List */}
        <div className="w-1/2 overflow-y-auto bg-gray-50 p-6">
          <div className="space-y-4">
            {filteredAnnonces.length === 0 ? (
              <div className="bg-white rounded-xl shadow p-8 text-center">
                <p className="text-gray-600">Aucune annonce ne correspond à vos critères</p>
              </div>
            ) : (
              filteredAnnonces.map(annonce => {
                const hasUserResponded = annonce.responses.some(r => r.compagnonId === user.id);
                const isHovered = hoveredAnnonce === annonce.id;
                
                return (
                  <div
                    key={annonce.id}
                    id={`annonce-${annonce.id}`}
                    className={`bg-white rounded-xl shadow-lg p-6 transition-all ${
                      isHovered ? 'ring-2 ring-orange-500 shadow-xl' : ''
                    }`}
                    onMouseEnter={() => setHoveredAnnonce(annonce.id)}
                    onMouseLeave={() => setHoveredAnnonce(null)}
                  >
                    <div className="mb-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-gray-900">{annonce.title}</h3>
                        {hasUserResponded && (
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                            Répondu
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-4 text-gray-600 text-sm">
                        <div className="flex items-center space-x-1">
                          <MapPinIcon className="w-4 h-4" />
                          <span>{annonce.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Briefcase className="w-4 h-4" />
                          <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
                            {annonce.category}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{annonce.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-2 text-sm">{annonce.mission}</p>
                    <p className="text-gray-600 mb-4 text-sm">{annonce.details}</p>

                    <div className="border-t pt-4">
                      <p className="text-gray-600 text-sm mb-4">
                        Publié par: <span className="text-gray-900">{annonce.userName}</span>
                      </p>

                      {selectedAnnonce === annonce.id ? (
                        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                          <h4 className="text-gray-900 text-sm">Proposer un devis</h4>
                          
                          <div>
                            <label htmlFor={`devis-${annonce.id}`} className="block text-gray-700 text-sm mb-2">
                              Montant du devis *
                            </label>
                            <input
                              type="text"
                              id={`devis-${annonce.id}`}
                              value={devis}
                              onChange={(e) => setDevis(e.target.value)}
                              placeholder="Ex: 5000€ - 7000€"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                            />
                          </div>

                          <div>
                            <label htmlFor={`message-${annonce.id}`} className="block text-gray-700 text-sm mb-2">
                              Message *
                            </label>
                            <textarea
                              id={`message-${annonce.id}`}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder="Présentez votre proposition et votre expertise..."
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                            />
                          </div>

                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleSubmitResponse(annonce.id)}
                              className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all text-sm"
                            >
                              <Send className="w-4 h-4" />
                              <span>Envoyer</span>
                            </button>
                            <button
                              onClick={() => setSelectedAnnonce(null)}
                              className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                            >
                              Annuler
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setSelectedAnnonce(annonce.id)}
                          disabled={hasUserResponded}
                          className={`w-full py-2 rounded-lg transition-all text-sm ${
                            hasUserResponded
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                              : 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700'
                          }`}
                        >
                          {hasUserResponded ? 'Vous avez déjà répondu' : 'Répondre à cette annonce'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
