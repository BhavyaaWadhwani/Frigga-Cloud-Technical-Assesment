const mongoose = require('mongoose');
const Expense = require('../models/Expense');
const { calculateSettlements } = require('../utils/settleCalculator');

const getExpenses = async (req, res, next) => {
  try {
    const { category, settled } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (settled === 'true') {
      filter.isSettled = true;
    } else if (settled === 'false') {
      filter.isSettled = false;
    }

    const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });
    res.status(200).json({ success: true, count: expenses.length, data: expenses });
  } catch (error) {
    next(error);
  }
};

const createExpense = async (req, res, next) => {
  try {
    const { title, amount, category, paidBy, splitBetween, date } = req.body;

    if (!title || !amount || !paidBy || !splitBetween) {
      res.status(400);
      throw new Error('Please provide title, amount, paidBy, and splitBetween');
    }

    const normalizedParticipants = Array.isArray(splitBetween)
      ? [...new Set(splitBetween.map((p) => p.trim()).filter(Boolean))]
      : [...new Set(String(splitBetween).split(',').map((p) => p.trim()).filter(Boolean))];

    if (normalizedParticipants.length === 0) {
      res.status(400);
      throw new Error('At least one valid participant is required');
    }

    const expense = await Expense.create({
      title: title.trim(),
      amount: Number(amount),
      category: category || 'Other',
      paidBy: paidBy.trim(),
      splitBetween: normalizedParticipants,
      date: date || Date.now()
    });

    res.status(201).json({ success: true, data: expense });
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400);
    }
    next(error);
  }
};

const toggleSettleExpense = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400);
      throw new Error('Invalid expense ID');
    }

    const expense = await Expense.findById(id);
    if (!expense) {
      res.status(404);
      throw new Error('Expense not found');
    }

    expense.isSettled = !expense.isSettled;
    await expense.save();

    res.status(200).json({ success: true, data: expense });
  } catch (error) {
    next(error);
  }
};

const deleteExpense = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400);
      throw new Error('Invalid expense ID');
    }

    const expense = await Expense.findByIdAndDelete(id);
    if (!expense) {
      res.status(404);
      throw new Error('Expense not found');
    }

    res.status(200).json({ success: true, message: 'Expense deleted' });
  } catch (error) {
    next(error);
  }
};

const getSummary = async (req, res, next) => {
  try {
    const allExpenses = await Expense.find();
    const activeExpenses = allExpenses.filter((e) => !e.isSettled);

    const totalSpent = allExpenses.reduce((sum, e) => sum + e.amount, 0);
    const unsettledTotal = activeExpenses.reduce((sum, e) => sum + e.amount, 0);

    const categoryBreakdown = await Expense.aggregate([
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } }
    ]);

    const settlementData = calculateSettlements(activeExpenses);

    res.status(200).json({
      success: true,
      data: {
        totalSpent: Math.round(totalSpent * 100) / 100,
        unsettledTotal: Math.round(unsettledTotal * 100) / 100,
        categoryBreakdown,
        netBalances: settlementData.netBalances,
        settlements: settlementData.transactions
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExpenses,
  createExpense,
  toggleSettleExpense,
  deleteExpense,
  getSummary
};
