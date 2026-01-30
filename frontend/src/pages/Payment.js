import { useState } from "react";
import axios from "axios";

function Payment() {
  const [method, setMethod] = useState("COD");

  const placeOrder = async () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const user = JSON.parse(localStorage.getItem("user"));

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    await axios.post("http://localhost:5000/api/orders/place", {
      userId: user.id,
      items: cart,
      total,
      paymentMethod: method
    });

    localStorage.removeItem("cart");
    window.location.href = "/orders";
  };

  return (
    <div className="page">
      <h2>Payment</h2>

      <select onChange={(e) => setMethod(e.target.value)}>
        <option value="COD">Cash on Delivery</option>
        <option value="UPI">UPI</option>
        <option value="Card">Card</option>
      </select>

      <br /><br />
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}

export default Payment;
