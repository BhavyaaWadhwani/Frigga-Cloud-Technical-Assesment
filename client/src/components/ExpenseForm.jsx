import { useState } from 'react';

const CATEGORIES = ['Food', 'Rent', 'Travel', 'Utilities', 'Entertainment', 'Other'];

export default function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [paidBy, setPaidBy] = useState('');
  const [splitBetween, setSplitBetween] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const parsedAmount = parseFloat(amount);
    if (!title.trim() || isNaN(parsedAmount) || parsedAmount <= 0 || !paidBy.trim() || !splitBetween.trim()) {
      setFormError('Please fill in all fields with valid values.');
      return;
    }

    const participants = splitBetween
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean);

    if (participants.length === 0) {
      setFormError('Enter at least one person to split between.');
      return;
    }

    try {
      setSubmitting(true);
      await onAddExpense({
        title: title.trim(),
        amount: parsedAmount,
        category,
        paidBy: paidBy.trim(),
        splitBetween: participants,
        date
      });
      setTitle('');
      setAmount('');
      setPaidBy('');
      setSplitBetween('');
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to add expense');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card expense-form" onSubmit={handleSubmit}>
      <h3>Add New Expense</h3>
      {formError && <div className="error-banner">{formError}</div>}

      <div className="form-grid">
        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            placeholder="e.g., Dinner at Jaipur Brew"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="1200"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Paid By</label>
          <input
            type="text"
            placeholder="e.g., Bhavya"
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Split Between (comma separated)</label>
          <input
            type="text"
            placeholder="e.g., Bhavya, Shivani, Riya"
            value={splitBetween}
            onChange={(e) => setSplitBetween(e.target.value)}
            required
          />
        </div>
      </div>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Expense'}
      </button>
    </form>
  );
}
