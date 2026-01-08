import type { Product } from "../api/products";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <div>
        <h3>{product.name}</h3>
        <div className="price">${product.price}</div>
        <div className="description">{product.description}</div>
      </div>

      <button onClick={() => addToCart(product)}>
        Agregar al carrito
      </button>
    </div>
  );
}
