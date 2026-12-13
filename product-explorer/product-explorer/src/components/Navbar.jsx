import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <nav className="navbar">
      <Link to="/" className="brand">🛍️ Product Explorer</Link>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/cart" className="cart-link">
          Cart <span className="badge">{totalItems}</span>
        </NavLink>
      </div>
    </nav>
  );
}
