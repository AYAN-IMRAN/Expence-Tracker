// App.jsx
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  function addExpense() {
    if (!title || !amount || !category) return alert("⚠️ Please fill all fields!");

    const newExpense = {
      title,
      amount: parseFloat(amount),
      category
    };

    const updated = [...expenses, newExpense];
    setExpenses(updated);
    localStorage.setItem("expenses", JSON.stringify(updated));

    setTitle("");
    setAmount("");
    setCategory("");
  }

  function handleDelete(index) {
    const updated = [];
    for (let i = 0; i < expenses.length; i++) {
      if (i !== index) {
        updated.push(expenses[i]);
      }
    }
    setExpenses(updated);
    localStorage.setItem("expenses", JSON.stringify(updated));
  }

  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }

  return (
    <div className="app-container">
      <h1 className="app-title">💸 Expense Tracker</h1>

      <div className="form-container">
        <select
          className="select-field"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="" disabled hidden>
            📦 Select Category
          </option>
          <option value="Food">🍔 Food</option>
          <option value="Travel">✈️ Travel</option>
          <option value="Bills">📋 Bills</option>
          <option value="Shopping">🛒 Shopping</option>
          <option value="Other">📦 Other</option>
        </select>

        <input
          className="input-field"
          type="text"
          placeholder="📝 Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="input-field"
          type="number"
          placeholder="💰 Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button className="add-btn" onClick={addExpense}>➕ Add Expense</button>
      </div>

      <ul className="expense-list">
        {expenses.length === 0 ? (
          <p className="empty-msg">🚫 No expenses added yet.</p>
        ) : (
          expenses.map((item, index) => (
            <li key={index} className="expense-item">
              <div className="expense-details">
                <div className="expense-title">{item.title}</div>
                <div className="expense-category">{item.category}</div>
              </div>
              <div className="expense-meta">
                Rs.{item.amount}
                <button className="delete-btn" onClick={() => handleDelete(index)}>❌</button>
              </div>
            </li>
          ))
        )}
      </ul>

      <div className="total-display">💳 Total Spent: Rs.{total}</div>
    </div>
  );
}

export default App;
