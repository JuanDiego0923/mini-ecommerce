export type CartItemPayload = {
  product_id: number;
  quantity: number;
};

export const saveCart = async (items: CartItemPayload[]) => {
  const response = await fetch("http://127.0.0.1:8080/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ items }),
  });

  if (!response.ok) {
    throw new Error("Error al guardar el carrito");
  }

  return response.json();
};
