import { getBudgets } from "./budgets";
import { getExpenses } from "./expenses";

export interface CategorySummary {
  category: string;
  spent: number;
  budget: number;
}

export interface DashboardSummary {
  totalSpent: number;
  totalBudget: number;
  remaining: number;
  categories: CategorySummary[];
}

export async function getDashboardSummary(month: string): Promise<DashboardSummary> {
  const [{ data: expenses }, { data: budgets }] = await Promise.all([
    getExpenses(),
    getBudgets(month),
  ]);

  const monthExpenses = (expenses ?? []).filter((e) => e.date.startsWith(month));
  const monthBudgets = budgets ?? [];

  const spentByCategory: Record<string, number> = {};
  for (const expense of monthExpenses) {
    spentByCategory[expense.category] =
      (spentByCategory[expense.category] ?? 0) + Number(expense.amount);
  }

  const budgetByCategory: Record<string, number> = {};
  for (const budget of monthBudgets) {
    budgetByCategory[budget.category] = Number(budget.limit_amount);
  }

  const allCategories = Array.from(
    new Set([...Object.keys(spentByCategory), ...Object.keys(budgetByCategory)])
  );

  const categories: CategorySummary[] = allCategories.map((category) => ({
    category,
    spent: spentByCategory[category] ?? 0,
    budget: budgetByCategory[category] ?? 0,
  }));

  const totalSpent = monthExpenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const totalBudget = monthBudgets.reduce((sum, b) => sum + Number(b.limit_amount), 0);

  return {
    totalSpent,
    totalBudget,
    remaining: totalBudget - totalSpent,
    categories,
  };
}
