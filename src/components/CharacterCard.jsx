import { Link } from 'react-router-dom';

function CharacterCard({ character, isFavorite, onToggleFavorite }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '10px', width: '200px' }}>
      <img src={character.image} alt={character.name} style={{ width: '100%', borderRadius: '4px' }} />
      <h3>{character.name}</h3>
      <p>{character.species}</p>
      <Link to={`/character/${character.id}`}>Ver Detalhes</Link>
      <button 
        onClick={() => onToggleFavorite(character)}
        style={{ display: 'block', marginTop: '10px', width: '100%', cursor: 'pointer', backgroundColor: isFavorite ? '#ff4d4d' : '#ccc', color: 'white', border: 'none', padding: '5px' }}
      >
        {isFavorite ? 'Remover' : 'Favoritar'}
      </button>
    </div>
  );
}
export default CharacterCard;