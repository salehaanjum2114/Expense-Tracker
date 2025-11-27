export default function Filter({ filter, setFilter }) {
  return (
    <div className="mb-4">
      <select
        className="border p-2 rounded w-full bg-white shadow-sm"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Food</option>
        <option>Shopping</option>
        <option>Travel</option>
        <option>Other</option>
      </select>
    </div>
  );
}
