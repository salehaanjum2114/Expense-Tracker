export default function TransactionList({ list, onDelete }) {
  return (
    <ul className="mt-3 space-y-3">
      {list.map((t) => (
        <li
          key={t.id}
          className="p-3 bg-gray-100 rounded flex justify-between items-center shadow"
        >
          <span>
            {t.text} — <span className="font-bold">₹{t.amount}</span> ({t.category})
          </span>

          <button
            onClick={() => onDelete(t.id)}
            className="text-red-600 hover:underline font-medium"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
