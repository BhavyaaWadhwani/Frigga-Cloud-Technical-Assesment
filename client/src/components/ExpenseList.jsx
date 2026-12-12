const CATEGORIES = ['All', 'Food', 'Rent', 'Travel', 'Utilities', 'Entertainment', 'Other'];

export default function ExpenseList({
  expenses,
  categoryFilter,
  setCategoryFilter,
  statusFilter,
  setStatusFilter,
  onToggleSettle,
  onDelete
}) {
  return (
    <div className="card">
      <div className="list-header">
        <h3>Expense History</h3>
        <div className="filters">
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="false">Unsettled</option>
            <option value="true">Settled</option>
          </select>
        </div>
      </div>

      {expenses.length === 0 ? (
        <p className="muted">No matching expenses found.</p>
      ) : (
        <div className="table-wrapper">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th>Paid By</th>
                <th>Split Between</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((exp) => (
                <tr key={exp._id} className={exp.isSettled ? 'row-settled' : ''}>
                  <td>{new Date(exp.date).toLocaleDateString()}</td>
                  <td>{exp.title}</td>
                  <td>
                    <span className="tag">{exp.category}</span>
                  </td>
                  <td>{exp.paidBy}</td>
                  <td>{exp.splitBetween.join(', ')}</td>
                  <td>
                    <strong>₹{exp.amount.toFixed(2)}</strong>
                  </td>
                  <td>
                    <span className={`status-pill ${exp.isSettled ? 'settled' : 'unsettled'}`}>
                      {exp.isSettled ? 'Settled' : 'Unsettled'}
                    </span>
                  </td>
                  <td className="action-cell">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => onToggleSettle(exp._id)}
                    >
                      {exp.isSettled ? 'Reopen' : 'Settle'}
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => onDelete(exp._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
