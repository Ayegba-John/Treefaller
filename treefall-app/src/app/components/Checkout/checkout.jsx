import React, { useState } from "react";
import styles from "./checkout.module.css";

const Checkout = ({ cart, total, setView }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    payment: "credit",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would process the payment here
    alert(`Order confirmed! Total: $${total.toFixed(2)}`);
    setView("products");
  };

  return (
    <div className={styles.checkout}>
      <h2>Checkout</h2>
      <div className={styles.checkout_container}>
        <div className="order-summary">
          <h3>Order Summary</h3>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>
          <div className={styles.total}>
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="checkout_form">
          <h3>Shipping Information</h3>
          <div className={styles.form_group}>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.form_group}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.form_group}>
            <label>Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <h3>Payment Method</h3>
          <div className={styles.form_group}>
            <select
              name="payment"
              value={formData.payment}
              onChange={handleChange}
            >
              <option value="credit">Credit Card</option>
              <option value="paypal">PayPal</option>
              <option value="bank">Bank Transfer</option>
            </select>
          </div>

          <button type="submit" className={styles.place_order_btn}>
            Place Order
          </button>
          <button type="button" onClick={() => setView("cart")}>
            Back to Cart
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
