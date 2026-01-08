import { useCart } from "../context/CartContext";

export default function Header({ onOpen }: { onOpen: () => void }) {
  const { cart } = useCart();

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header>
      <h1>Mini Ecommerce</h1>

      <button className="cart-button" onClick={onOpen}>
        Carrito
        {count > 0 && <span className="cart-count">{count}</span>}
      </button>
    </header>
  );
}
