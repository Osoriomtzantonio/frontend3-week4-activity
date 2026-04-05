import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#333', color: '#fff' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Catálogo</Link>
      <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>Carrito</Link>
    </nav>
  );
}