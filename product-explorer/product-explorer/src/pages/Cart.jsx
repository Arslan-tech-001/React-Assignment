import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";

export default function Cart() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="center-box">
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn">Browse products</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Cart</h1>
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
      <div className="summary">
        <p>Total items: <strong>{totalItems}</strong></p>
        <p>Total price: <strong>${totalPrice.toFixed(2)}</strong></p>
        <button className="btn danger" onClick={clearCart}>Clear Cart</button>
      </div>
    </div>
  );
}
