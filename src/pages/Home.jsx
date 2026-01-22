import { useState, useEffect } from 'react';
import { getCharacters } from '../services/api';
import CharacterCard from '../components/CharacterCard';

function Home({ favorites, onToggleFavorite }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getCharacters(searchTerm);
        setCharacters(data.results || []);
      } catch (err) { console.error(err); }
      setLoading(false);
    };
    fetchData();
  }, [searchTerm]);

  return (
    <div style={{ padding: '20px' }}>
      <input 
        type="text" 
        placeholder="Pesquisar personagem..." 
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '10px', width: '100%', marginBottom: '20px' }}
      />
      {loading ? <p>Carregando...</p> : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          {characters.map(char => (
            <CharacterCard 
              key={char.id} 
              character={char} 
              isFavorite={favorites.some(f => f.id === char.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
export default Home;