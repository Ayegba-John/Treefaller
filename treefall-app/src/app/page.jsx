"use client";
import React, { useState } from "react";
import styles from "./page.module.css";
import Header from "./components/Header/header";
import ProductList from "./components/ProductList/productlist";
import Cart from "./components/Cart/cart";
import Checkout from "./components/Checkout/checkout";

function App() {
  const [view, setView] = useState("products"); // 'products', 'cart', 'checkout'
  const [cart, setCart] = useState([]);

  // Sample product data
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 999.99,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 699.99,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 3,
      name: "Headphones",
      price: 199.99,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 249.99,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 5,
      name: "Tablet",
      price: 349.99,
      image: "https://via.placeholder.com/200",
    },
    {
      id: 6,
      name: "Wireless Earbuds",
      price: 129.99,
      image: "https://via.placeholder.com/200",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (productToRemove) => {
    setCart(cart.filter((product) => product !== productToRemove));
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  return (
    <div className={styles.App}>
      <Header cartCount={cart.length} setView={setView} />

      <main className={styles.Main}>
        {view === "products" && (
          <ProductList products={products} addToCart={addToCart} />
        )}

        {view === "cart" && (
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            getTotal={getTotal}
            setView={setView}
          />
        )}

        {view === "checkout" && (
          <Checkout cart={cart} total={getTotal()} setView={setView} />
        )}
      </main>
    </div>
  );
}

export default App;
