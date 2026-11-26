
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, ShoppingCart, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <ShoppingBag size={24} />
        <span>NOVA STORE</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Shop</NavLink>
        {user && <NavLink to="/orders">My Orders</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
      </nav>

      <div className="nav-actions">
        <Link to="/cart" className="cart-link">
          <ShoppingCart size={21} />
          <span>Cart ({count})</span>
        </Link>

        {user ? (
          <>
            <span className="welcome-user">
              <User size={16} /> {user.name}
            </span>
            <button className="nav-button" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-button">
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}
