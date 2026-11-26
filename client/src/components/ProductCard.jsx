
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={
            product.image ||
            "https://placehold.co/600x450/f0f0e9/555?text=NOVA+STORE"
          }
          alt={product.name}
        />
        <span className="category-tag">{product.category}</span>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className="product-bottom">
          <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>

          <button
            className="add-cart-button"
            onClick={() => addToCart(product)}
            disabled={Number(product.stock) <= 0}
          >
            <ShoppingCart size={17} />
            {Number(product.stock) <= 0 ? "Out of Stock" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
