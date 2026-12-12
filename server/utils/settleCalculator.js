const calculateSettlements = (expenses) => {
  const balances = {};

  expenses.forEach((expense) => {
    if (expense.isSettled) return;

    const payer = expense.paidBy.trim();
    const participants = expense.splitBetween.map((p) => p.trim()).filter(Boolean);
    if (participants.length === 0) return;

    const share = expense.amount / participants.length;

    balances[payer] = (balances[payer] || 0) + expense.amount;

    participants.forEach((person) => {
      balances[person] = (balances[person] || 0) - share;
    });
  });

  const debtors = [];
  const creditors = [];

  Object.entries(balances).forEach(([person, balance]) => {
    const rounded = Math.round(balance * 100) / 100;
    if (rounded < -0.01) {
      debtors.push({ person, amount: Math.abs(rounded) });
    } else if (rounded > 0.01) {
      creditors.push({ person, amount: rounded });
    }
  });

  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  const transactions = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const settleAmount = Math.min(debtors[i].amount, creditors[j].amount);
    const roundedSettle = Math.round(settleAmount * 100) / 100;

    if (roundedSettle > 0) {
      transactions.push({
        from: debtors[i].person,
        to: creditors[j].person,
        amount: roundedSettle
      });
    }

    debtors[i].amount = Math.round((debtors[i].amount - settleAmount) * 100) / 100;
    creditors[j].amount = Math.round((creditors[j].amount - settleAmount) * 100) / 100;

    if (debtors[i].amount <= 0.01) i++;
    if (creditors[j].amount <= 0.01) j++;
  }

  return {
    netBalances: Object.fromEntries(
      Object.entries(balances).map(([k, v]) => [k, Math.round(v * 100) / 100])
    ),
    transactions
  };
};

module.exports = { calculateSettlements };
