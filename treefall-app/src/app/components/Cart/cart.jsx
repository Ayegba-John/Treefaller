import React from "react";
import styles from "./cart.module.css";

function Cart({ cart, removeFromCart, getTotal, setView }) {
  return (
    <div className={styles.cart}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price.toFixed(2)}
                <button onClick={() => removeFromCart(item)}>Remove</button>
              </li>
            ))}
          </ul>
          <div className={styles.total}>
            <strong>Total: ${getTotal().toFixed(2)}</strong>
          </div>
          <button
            className={styles.checkout_btn}
            onClick={() => setView("checkout")}
          >
            Proceed to Checkout
          </button>
        </>
      )}
      <button onClick={() => setView("products")}>Continue Shopping</button>
    </div>
  );
}

export default Cart;
