import React from "react";
import styles from "./productlist.module.css";

function ProductList({ products, addToCart }) {
  return (
    <div className={styles.product_list}>
      <h2>Our Products</h2>
      <div className="products">
        {products.map((product) => (
          <product key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
