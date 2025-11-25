import React from "react";
import styles from "./header.module.css";

function Header({ cartCount, setView }) {
  return (
    <header className={styles.header}>
      <h1>ShopEasy</h1>
      <nav>
        <button onClick={() => setView("products")}>Products</button>
        <button onClick={() => setView("cart")}>Cart ({cartCount})</button>
      </nav>
    </header>
  );
}

export default Header;
