//This receives props for a single product and displays them.
// src/components/ProductItem.jsx
import "./ProductItem.css";

function ProductItem({ name, price, description }) {
  return (
    <div className="product-item">
      <h2>{name}</h2>
      <p>${price}</p>
      <p>{description}</p>
    </div>
  );
}

export default ProductItem;
