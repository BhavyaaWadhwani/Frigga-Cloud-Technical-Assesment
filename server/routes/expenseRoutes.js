const express = require('express');
const router = express.Router();
const {
  getExpenses,
  createExpense,
  toggleSettleExpense,
  deleteExpense,
  getSummary
} = require('../controllers/expenseController');

router.get('/summary', getSummary);
router.route('/').get(getExpenses).post(createExpense);
router.patch('/:id/settle', toggleSettleExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
