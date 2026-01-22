import CharacterCard from '../components/CharacterCard';

function Favorites({ favorites, onToggleFavorite }) {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Meus Favoritos</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {favorites.map(char => (
          <CharacterCard 
            key={char.id} 
            character={char} 
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}
export default Favorites;