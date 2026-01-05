import { useState } from 'react';
import { User } from '../App';
import { Hammer, Home } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedType, setSelectedType] = useState<'particulier' | 'compagnon' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedType && name && email) {
      onLogin({
        id: Date.now().toString(),
        name,
        email,
        type: selectedType
      });
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-4">
            Bienvenue sur RénovCompagnons
          </h1>
          <p className="text-gray-600 text-lg">
            La plateforme qui connecte particuliers et Compagnons du Devoir pour vos projets de rénovation
          </p>
        </div>

        {!selectedType ? (
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => setSelectedType('particulier')}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-orange-500 group"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="bg-orange-100 p-6 rounded-full group-hover:bg-orange-500 transition-colors">
                  <Home className="w-12 h-12 text-orange-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-gray-900">Je suis un Particulier</h3>
                <p className="text-gray-600">
                  Publiez vos demandes de rénovation et recevez des devis de Compagnons qualifiés
                </p>
              </div>
            </button>

            <button
              onClick={() => setSelectedType('compagnon')}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-red-600 group"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="bg-red-100 p-6 rounded-full group-hover:bg-red-600 transition-colors">
                  <Hammer className="w-12 h-12 text-red-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-gray-900">Je suis un Compagnon</h3>
                <p className="text-gray-600">
                  Consultez les annonces de rénovation et proposez vos services et devis
                </p>
              </div>
            </button>
          </div>
        ) : (
          <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg">
            <button
              onClick={() => setSelectedType(null)}
              className="text-gray-600 hover:text-gray-900 mb-6"
            >
              ← Retour
            </button>
            
            <h2 className="text-gray-900 mb-6">
              Inscription {selectedType === 'particulier' ? 'Particulier' : 'Compagnon'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all"
              >
                Se connecter
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
