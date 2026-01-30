import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const res = await axios.get(`http://localhost:5000/api/orders/user/${user.id}`);
    setOrders(res.data);
  };

  return (
    <div className="page">
      <h2>My Orders</h2>

      {orders.map((order, i) => (
        <div className="card" key={i}>
          <p>Total: ₹{order.total}</p>
          <p>Status: {order.status}</p>
          <p>Payment: {order.paymentMethod}</p>
        </div>
      ))}
    </div>
  );
}

export default Orders;
