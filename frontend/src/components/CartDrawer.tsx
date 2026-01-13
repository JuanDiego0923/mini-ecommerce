import { useCart } from "../context/CartContext";
import { saveCart } from "../api/cart";
import { useState } from "react";

type Props = {
    open: boolean;
    onClose: () => void;
};

export default function CartDrawer({ open, onClose }: Props) {
    const { cart, updateQuantity, removeFromCart, clearCart, decreaseAll } = useCart();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handleSave = async () => {
        setLoading(true);
        setMessage(null);

        try {
            await saveCart(
                cart.map((item) => ({
                    product_id: item.id,
                    quantity: item.quantity,
                }))
            );

            setMessage("Carrito guardado correctamente");
            clearCart();
        } catch (error) {
            setMessage("Error al guardar el carrito");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {open && <div className="overlay" onClick={onClose} />}

            <div className={`drawer ${open ? "open" : ""}`}>
                <h2>Tu carrito</h2>

                {cart.length === 0 && (
                    <p className="cart-empty">
                        Aún no has agregado productos
                    </p>
                )}

                {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                        <span>{item.name}</span>

                        <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) =>
                                updateQuantity(item.id, Number(e.target.value))
                            }
                        />

                        <button onClick={() => removeFromCart(item.id)}>
                            Eliminar
                        </button>
                    </div>
                ))}

                <div className="cart-footer">
                    <div className="total">Total: ${total}</div>

                    {message && <p>{message}</p>}

                    <button
                        className="save-btn"
                        onClick={handleSave}
                        disabled={loading || cart.length === 0}
                    >
                        {loading ? "Guardando..." : "Guardar carrito"}
                    </button>

                    <button
                        className="restar-btn"
                        onClick={decreaseAll}
                        disabled={cart.length === 0}
                    >
                        Restar 1 a todos
                    </button>
                </div>
            </div>
        </>
    );
}
