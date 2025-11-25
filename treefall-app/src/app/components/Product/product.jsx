import React from "react";
import styles from "./product.module.css";

function Product({ product, addToCart }) {
  return (
    <div className={styles.product}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default Product;
