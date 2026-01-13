export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch("http://127.0.0.1:8000/products");
  return response.json();
};
