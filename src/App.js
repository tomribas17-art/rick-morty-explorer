import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './pages/Home';
import CharacterDetail from './pages/CharacterDetail';
import Favorites from './pages/Favorites';

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('rm-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('rm-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleToggleFavorite = (character) => {
    setFavorites(prev => 
      prev.find(f => f.id === character.id) 
      ? prev.filter(f => f.id !== character.id) 
      : [...prev, character]
    );
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
        <Route path="/favorites" element={<Favorites favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
        <Route path="/character/:id" element={<CharacterDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
