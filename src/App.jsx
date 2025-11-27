import { useState } from "react";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Filter from "./components/Filter";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("All");

  const addTransaction = (t) => {
    setTransactions([...transactions, t]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const filtered =
    filter === "All"
      ? transactions
      : transactions.filter((t) => t.category === filter);

  const total = filtered.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-3xl font-semibold text-center mb-6">Expense Tracker</h2>

      <AddTransaction onAdd={addTransaction} />

      <Filter filter={filter} setFilter={setFilter} />

      <h3 className="text-xl font-medium mt-4 mb-2">
        Total: <span className="font-bold text-blue-600">₹{total}</span>
      </h3>

      <TransactionList list={filtered} onDelete={deleteTransaction} />
    </div>
  );
}
