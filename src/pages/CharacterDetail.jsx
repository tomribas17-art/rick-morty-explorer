import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCharacterById } from '../services/api';

function CharacterDetail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    getCharacterById(id).then(setCharacter).catch(console.error);
  }, [id]);

  if (!character) return <p>Carregando...</p>;

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <Link to="/">⬅ Voltar</Link>
      <h1>{character.name}</h1>
      <img src={character.image} alt={character.name} style={{ borderRadius: '8px' }} />
      <p><strong>Status:</strong> {character.status}</p>
      <p><strong>Espécie:</strong> {character.species}</p>
      <p><strong>Origem:</strong> {character.origin.name}</p>
    </div>
  );
}
export default CharacterDetail;