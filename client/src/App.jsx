import { useEffect, useState, useCallback } from 'react';
import {
  fetchExpenses,
  fetchSummary,
  addExpense,
  toggleSettle,
  removeExpense
} from './api/expenseApi';
import BalanceSummary from './components/BalanceSummary';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './App.css';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    try {
      setError('');
      const params = {};
      if (categoryFilter !== 'All') params.category = categoryFilter;
      if (statusFilter !== 'all') params.settled = statusFilter;

      const [expRes, sumRes] = await Promise.all([
        fetchExpenses(params),
        fetchSummary()
      ]);

      setExpenses(expRes.data.data);
      setSummary(sumRes.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to connect to server');
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAddExpense = async (payload) => {
    await addExpense(payload);
    await loadData();
  };

  const handleToggleSettle = async (id) => {
    try {
      await toggleSettle(id);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeExpense(id);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete expense');
    }
  };

  return (
    <div className="container">
      <header className="app-header">
        <h1>SplitLedger</h1>
        <p>Group Expense Tracker &amp; Minimum-Transaction Settlement Engine</p>
      </header>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <p className="muted">Loading ledger...</p>
      ) : (
        <>
          <BalanceSummary summary={summary} />
          <ExpenseForm onAddExpense={handleAddExpense} />
          <ExpenseList
            expenses={expenses}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            onToggleSettle={handleToggleSettle}
            onDelete={handleDelete}
          />
        </>
      )}
    </div>
  );
}
