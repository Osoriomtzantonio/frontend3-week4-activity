import { useParams } from 'react-router-dom';

export default function ProductDetails() {
  const { id } = useParams();
  return <h2>Detalles del producto {id} (En construcción)</h2>;
}