import { Link } from 'react-router-dom';
import { User as UserIcon, LogOut, Info } from 'lucide-react';
import { User } from '../App';

interface HeaderProps {
  currentUser: User | null;
  onLogout: () => void;
}

export function Header({ currentUser, onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-lg">
                RénovCompagnons
              </div>
            </div>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link 
              to="/a-propos" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors"
            >
              <Info className="w-5 h-5" />
              <span>À propos</span>
            </Link>

            {currentUser && (
              <>
                <div className="flex items-center space-x-2 text-gray-700 border-l pl-6">
                  <UserIcon className="w-5 h-5" />
                  <span>{currentUser.name}</span>
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                    {currentUser.type === 'particulier' ? 'Particulier' : 'Compagnon'}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Déconnexion</span>
                </button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
