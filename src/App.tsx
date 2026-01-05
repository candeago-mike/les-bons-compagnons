import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { LoginPage } from './components/LoginPage';
import { ParticulierDashboard } from './components/ParticulierDashboard';
import { CompagnonDashboard } from './components/CompagnonDashboard';
import { AProposPage } from './components/AProposPage';

export type UserType = 'particulier' | 'compagnon' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  type: UserType;
}

export interface Annonce {
  id: string;
  title: string;
  location: string;
  coordinates: { lat: number; lng: number };
  category: string;
  mission: string;
  details: string;
  userId: string;
  userName: string;
  createdAt: string;
  responses: Response[];
}

export interface Response {
  id: string;
  compagnonId: string;
  compagnonName: string;
  devis: string;
  message: string;
  createdAt: string;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [annonces, setAnnonces] = useState<Annonce[]>([
    {
      id: '1',
      title: 'Rénovation cuisine complète',
      location: 'Paris 15e',
      coordinates: { lat: 48.8333, lng: 2.3333 },
      category: 'Menuiserie',
      mission: 'Menuiserie, Plomberie, Électricité',
      details: 'Je souhaite rénover entièrement ma cuisine de 12m². Besoin d\'installer de nouveaux meubles, refaire la plomberie et l\'électricité.',
      userId: 'user1',
      userName: 'Marie Dupont',
      createdAt: '2025-12-15',
      responses: []
    },
    {
      id: '2',
      title: 'Réparation toiture',
      location: 'Lyon 3e',
      coordinates: { lat: 45.7640, lng: 4.8357 },
      category: 'Couverture',
      mission: 'Couverture',
      details: 'Plusieurs tuiles endommagées suite aux intempéries. Besoin d\'une intervention rapide.',
      userId: 'user2',
      userName: 'Pierre Martin',
      createdAt: '2025-12-20',
      responses: []
    },
    {
      id: '3',
      title: 'Installation électrique complète',
      location: 'Marseille 8e',
      coordinates: { lat: 43.2965, lng: 5.3698 },
      category: 'Électricité',
      mission: 'Électricité',
      details: 'Refaire toute l\'installation électrique d\'un appartement de 80m². Mise aux normes nécessaire.',
      userId: 'user3',
      userName: 'Sophie Leroy',
      createdAt: '2025-12-28',
      responses: []
    },
    {
      id: '4',
      title: 'Rénovation salle de bain',
      location: 'Toulouse',
      coordinates: { lat: 43.6047, lng: 1.4442 },
      category: 'Plomberie',
      mission: 'Plomberie, Carrelage',
      details: 'Remplacement complet de la salle de bain : douche, lavabo, WC et carrelage mural.',
      userId: 'user4',
      userName: 'Jean Dubois',
      createdAt: '2026-01-02',
      responses: []
    },
    {
      id: '5',
      title: 'Construction extension bois',
      location: 'Bordeaux',
      coordinates: { lat: 44.8378, lng: -0.5792 },
      category: 'Charpente',
      mission: 'Charpente, Menuiserie',
      details: 'Construction d\'une extension en ossature bois de 20m² pour agrandir le salon.',
      userId: 'user5',
      userName: 'Alice Bernard',
      createdAt: '2026-01-03',
      responses: []
    },
    {
      id: '6',
      title: 'Ravalement de façade',
      location: 'Nantes',
      coordinates: { lat: 47.2184, lng: -1.5536 },
      category: 'Maçonnerie',
      mission: 'Maçonnerie',
      details: 'Ravalement complet de la façade d\'une maison de ville sur 3 étages.',
      userId: 'user6',
      userName: 'Thomas Petit',
      createdAt: '2026-01-04',
      responses: []
    }
  ]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleAddAnnonce = (annonce: Omit<Annonce, 'id' | 'createdAt' | 'responses'>) => {
    const newAnnonce: Annonce = {
      ...annonce,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      responses: []
    };
    setAnnonces([newAnnonce, ...annonces]);
  };

  const handleAddResponse = (annonceId: string, response: Omit<Response, 'id' | 'createdAt'>) => {
    setAnnonces(annonces.map(annonce => {
      if (annonce.id === annonceId) {
        return {
          ...annonce,
          responses: [
            ...annonce.responses,
            {
              ...response,
              id: Date.now().toString(),
              createdAt: new Date().toISOString().split('T')[0]
            }
          ]
        };
      }
      return annonce;
    }));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header currentUser={currentUser} onLogout={handleLogout} />
        <Routes>
          <Route 
            path="/" 
            element={
              currentUser ? (
                currentUser.type === 'particulier' ? (
                  <Navigate to="/particulier" replace />
                ) : (
                  <Navigate to="/compagnon" replace />
                )
              ) : (
                <LoginPage onLogin={handleLogin} />
              )
            } 
          />
          <Route 
            path="/particulier" 
            element={
              currentUser?.type === 'particulier' ? (
                <ParticulierDashboard 
                  user={currentUser} 
                  annonces={annonces}
                  onAddAnnonce={handleAddAnnonce}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          <Route 
            path="/compagnon" 
            element={
              currentUser?.type === 'compagnon' ? (
                <CompagnonDashboard 
                  user={currentUser}
                  annonces={annonces}
                  onAddResponse={handleAddResponse}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          <Route path="/a-propos" element={<AProposPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;