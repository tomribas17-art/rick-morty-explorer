import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '1rem', background: '#333', color: '#fff', marginBottom: '20px', textAlign: 'center' }}>
      <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>🏠 Home</Link>
      <Link to="/favorites" style={{ color: 'white', textDecoration: 'none' }}>❤️ Favoritos</Link>
    </nav>
  );
}
export default Navbar;