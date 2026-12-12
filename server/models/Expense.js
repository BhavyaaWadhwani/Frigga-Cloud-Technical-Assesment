const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Expense title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Food', 'Rent', 'Travel', 'Utilities', 'Entertainment', 'Other'],
      default: 'Other'
    },
    paidBy: {
      type: String,
      required: [true, 'Payer name is required'],
      trim: true
    },
    splitBetween: {
      type: [String],
      required: [true, 'Participants list is required'],
      validate: {
        validator: function (arr) {
          return Array.isArray(arr) && arr.length > 0;
        },
        message: 'At least one participant is required'
      }
    },
    isSettled: {
      type: Boolean,
      default: false
    },
    date: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Expense', expenseSchema);
