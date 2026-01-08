import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import CartDrawer from "./components/CartDrawer";

function App() {
  const [openCart, setOpenCart] = useState(false);

  return (
    <>
      <div className="container">
        <Header onOpen={() => setOpenCart(true)} />
        <ProductList />
      </div>

      <CartDrawer
        open={openCart}
        onClose={() => setOpenCart(false)}
      />
    </>
  );
}

export default App;
