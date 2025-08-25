// This maps through the array of products and renders a ProductItem for each.
import ProductItem from "./ProductItem";
import "./ProductList.css";

function ProductList({ products }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductItem 
          key={product.id} 
          name={product.name} 
          price={product.price} 
          description={product.description} 
        />
      ))}
    </div>
  );
}

export default ProductList;
