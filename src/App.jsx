//This is the parent. It holds the product data in state.
import { useState } from "react";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
                // State with a list of products
  const [products] = useState([
    { id: 1, name: "Laptop", price: 999, description: "High-performance laptop for work and gaming." },
    { id: 2, name: "Headphones", price: 199, description: "Noise-cancelling over-ear headphones." },
    { id: 3, name: "Smartphone", price: 799, description: "Latest model with amazing camera." },
  ]);

  return (
    <div className="app">
      <h1>🛒 E-Commerce Store</h1>
      {/* Pass product list to ProductList */}
      <ProductList products={products} />
    </div>
  );
}

export default App;
