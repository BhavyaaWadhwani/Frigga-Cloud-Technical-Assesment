import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/expenses'
});

export const fetchExpenses = (params = {}) => API.get('/', { params });
export const fetchSummary = () => API.get('/summary');
export const addExpense = (expenseData) => API.post('/', expenseData);
export const toggleSettle = (id) => API.patch(`/${id}/settle`);
export const removeExpense = (id) => API.delete(`/${id}`);
