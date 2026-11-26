
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const proceedToCheckout = () => {
    if (!user) {
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  };

  if (!items.length) {
    return (
      <main className="empty-state">
        <h1>Your cart is empty</h1>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="primary-button">Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className="content-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR SELECTION</span>
          <h1>Shopping Cart</h1>
        </div>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img
                src={item.image || "https://placehold.co/150x150?text=Product"}
                alt={item.name}
              />

              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>₹{Number(item.price).toLocaleString("en-IN")}</p>

                <div className="quantity-control">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                    disabled={item.quantity >= Number(item.stock)}
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <div className="cart-item-actions">
                <strong>
                  ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN")}
                </strong>
                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <strong>Free</strong>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>
          <button className="primary-button" onClick={proceedToCheckout}>
            Proceed to Checkout
          </button>
          <Link to="/" className="continue-link">Continue Shopping</Link>
        </aside>
      </div>
    </main>
  );
}
