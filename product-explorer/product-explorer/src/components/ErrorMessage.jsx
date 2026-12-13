export default function ErrorMessage({ message }) {
  return (
    <div className="center-box error">
      <p>⚠️ {message}</p>
      <button className="btn" onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
}
