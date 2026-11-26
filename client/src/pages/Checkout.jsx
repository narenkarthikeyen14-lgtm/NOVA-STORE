
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError("");

    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/orders", {
        shippingAddress: address,
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      });

      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to place your order.");
    } finally {
      setLoading(false);
    }
  };

  if (!items.length) {
    return (
      <main className="empty-state">
        <h1>Your cart is empty</h1>
        <button className="primary-button" onClick={() => navigate("/")}>
          Shop Now
        </button>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <form className="auth-card checkout-card" onSubmit={handleCheckout}>
        <span className="eyebrow">ALMOST THERE</span>
        <h1>Checkout</h1>
        <p>Confirm your delivery details and place your order.</p>

        {error && <div className="form-error">{error}</div>}

        <label>Shipping Address</label>
        <textarea
          rows="4"
          placeholder="Enter your complete delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <div className="checkout-total">
          <span>Order Total</span>
          <strong>₹{total.toLocaleString("en-IN")}</strong>
        </div>

        <p className="payment-note">
          Payment is not processed online in this demo. This will create your order.
        </p>

        <button className="primary-button" disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </main>
  );
}
