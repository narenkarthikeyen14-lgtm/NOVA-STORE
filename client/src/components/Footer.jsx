
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>NOVA STORE</h3>
        <p>Discover quality. Shop with confidence.</p>
      </div>

      <div className="footer-links">
        <Link to="/">Shop</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">My Orders</Link>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} NOVA STORE. All rights reserved.
      </p>
    </footer>
  );
}
