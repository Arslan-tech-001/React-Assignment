export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="input"
      type="search"
      placeholder="Search products..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
