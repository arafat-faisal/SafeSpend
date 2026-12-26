export function getBudgetStatus(spent, budget) {
  if (budget <= 0) return "normal";
  const percentage = (spent / budget) * 100;
  if (percentage >= 100) return "exceeded";
  if (percentage >= 80) return "warning";
  return "normal";
}

export function predictMonthlySpending(monthSpent, daysPassed, daysInMonth) {
  if (daysPassed <= 0 || daysInMonth <= 0) {
    throw new RangeError("daysPassed and daysInMonth must be greater than zero");
  }
  return (monthSpent / daysPassed) * daysInMonth;
}

export function filterExpenses(expenses, { search = "", category = "all" } = {}) {
  const term = search.trim().toLowerCase();
  return expenses.filter((expense) => {
    const matchesCategory = category === "all" || expense.category === category;
    const matchesSearch =
      !term ||
      String(expense.title ?? "").toLowerCase().includes(term) ||
      String(expense.category ?? "").toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });
}

export function getMonthlyReport(expenses, monthlyBudget, month) {
  const monthExpenses = expenses.filter((expense) => String(expense.date).startsWith(month));
  const totalExpenses = monthExpenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  return {
    expenses: monthExpenses,
    totalExpenses,
    monthlyBudget: Number(monthlyBudget),
    remainingBudget: Number(monthlyBudget) - totalExpenses,
  };
}
