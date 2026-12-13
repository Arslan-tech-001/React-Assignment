import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { useCart } from "../context/CartContext.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function ProductDetail() {
  const { id } = useParams(); // reads :id from the URL /product/:id
  const { data: product, loading, error } = useFetch(`https://dummyjson.com/products/${id}`);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(null);

  if (loading) return <Loader text="Loading product..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="detail">
      <Link to="/" className="back">← Back to products</Link>
      <div className="detail-grid">
        <div>
          <img className="detail-img" src={activeImg || product.thumbnail} alt={product.title} />
          <div className="thumbs">
            {product.images?.map((img) => (
              <img key={img} src={img} alt="" onClick={() => setActiveImg(img)} />
            ))}
          </div>
        </div>
        <div>
          <span className="tag">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="price big">${product.price.toFixed(2)}</p>
          <p>⭐ {product.rating} &nbsp;|&nbsp; Brand: {product.brand || "N/A"} &nbsp;|&nbsp; Stock: {product.stock}</p>
          <p>{product.description}</p>
          <div className="qty">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => q + 1)}>+</button>
          </div>
          <button className="btn" onClick={() => addToCart(product, qty)}>
            Add {qty} to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
