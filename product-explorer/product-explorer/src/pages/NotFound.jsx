import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="center-box">
      <h2>404 – Page not found</h2>
      <Link to="/" className="btn">Go home</Link>
    </div>
  );
}
