import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
      <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
      <h3 style={{ fontSize: '1rem' }}>{product.title}</h3>
      <p style={{ fontWeight: 'bold' }}>${product.price}</p>
      <Link to={`/product/${product.id}`} style={{ display: 'block', marginTop: '1rem', color: '#0066cc' }}>Ver detalles</Link>
    </div>
  );
}