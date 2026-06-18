import { Link } from "react-router-dom";
export default function Item({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <Link to={`/item/${product.id}`}><button>Ver detalle</button></Link>
    </div>
  );
}