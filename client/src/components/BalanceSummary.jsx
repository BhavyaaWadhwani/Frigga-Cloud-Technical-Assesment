export default function BalanceSummary({ summary }) {
  if (!summary) return null;

  const { totalSpent, unsettledTotal, settlements, categoryBreakdown } = summary;

  return (
    <div className="summary-section">
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Group Spend</span>
          <strong className="stat-value">₹{totalSpent.toFixed(2)}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Unsettled Balance</span>
          <strong className="stat-value highlight">₹{unsettledTotal.toFixed(2)}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Pending Settlements</span>
          <strong className="stat-value">{settlements.length}</strong>
        </div>
      </div>

      <div className="panels-grid">
        <div className="card">
          <h3>Suggested Settlements</h3>
          {settlements.length === 0 ? (
            <p className="muted">All balances are settled up!</p>
          ) : (
            <ul className="settlement-list">
              {settlements.map((s, idx) => (
                <li key={idx} className="settlement-item">
                  <span>
                    <strong>{s.from}</strong> pays <strong>{s.to}</strong>
                  </span>
                  <span className="badge-amount">₹{s.amount.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <h3>Spend by Category</h3>
          {categoryBreakdown.length === 0 ? (
            <p className="muted">No expenses recorded yet.</p>
          ) : (
            <ul className="category-list">
              {categoryBreakdown.map((cat) => (
                <li key={cat._id} className="category-item">
                  <span>{cat._id} ({cat.count})</span>
                  <strong>₹{cat.total.toFixed(2)}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
