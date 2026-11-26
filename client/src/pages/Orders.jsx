
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders/my");
        setOrders(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <main className="content-page">
      <span className="eyebrow">YOUR ACCOUNT</span>
      <h1>My Orders</h1>

      {loading && <p className="status-message">Loading orders...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <div className="empty-state">
          <h2>No orders yet</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      )}

      <div className="orders-list">
        {orders.map((order) => (
          <article className="order-card" key={order.id}>
            <div className="order-header">
              <div>
                <span className="muted-text">Order #{order.id}</span>
                <h3>
                  ₹{Number(order.total).toLocaleString("en-IN")}
                </h3>
              </div>
              <span className={`order-status ${order.status}`}>
                {order.status}
              </span>
            </div>

            <p>
              <strong>Placed:</strong>{" "}
              {new Date(order.createdAt).toLocaleDateString("en-IN")}
            </p>
            <p><strong>Delivery address:</strong> {order.shippingAddress}</p>

            <div className="order-products">
              {order.items?.map((item) => (
                <p key={item.id}>
                  {item.productName} × {item.quantity} — ₹
                  {(Number(item.price) * item.quantity).toLocaleString("en-IN")}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
