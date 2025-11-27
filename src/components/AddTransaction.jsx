import { useState } from "react";

export default function AddTransaction({ onAdd }) {
  const [text, settext] = useState("");
  const [amount, setamount] = useState("");
  const [category, setcategory] = useState("");

  const handleSubmit = () => {
    if (!text || !amount || !category) return;

    onAdd({
      id: Date.now(),
      text,
      amount: Number(amount),
      category,
    });

    settext("");
    setamount("");
    setcategory("");
  };

  return (
    <div className="mb-5 bg-white shadow p-4 rounded-lg">
      <div className="flex gap-3 flex-wrap">
        <input
          className="border p-2 rounded w-full sm:w-auto"
          placeholder="Description"
          value={text}
          onChange={(e) => settext(e.target.value)}
        />

        <input
          className="border p-2 rounded w-full sm:w-auto"
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setamount(e.target.value)}
        />

        <select
          className="border p-2 rounded w-full sm:w-auto"
          value={category}
          onChange={(e) => setcategory(e.target.value)}
        >
          <option value="" disabled hidden>
            Select Category
          </option>
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Travel">Travel</option>
          <option value="Other">Other</option>
        </select>

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>
    </div>
  );
}
