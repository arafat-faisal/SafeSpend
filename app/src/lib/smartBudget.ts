/**
 * SafeSpend Smart Budget Generator
 * Algorithm: Hybrid Tiered Allocation + Historical Spending Blend
 *
 * Step 1: Pick income bracket (BD-realistic tiers in BDT) and reserve Savings first.
 * Step 2: Split the spendable amount across the 5 categories using tier weights.
 * Step 3: Optionally blend 70% tier baseline + 30% user's past spending share.
 * Step 4: Round each suggested limit to the nearest ৳100 for clean budgets.
 */

export const BUDGET_CATEGORIES = [
  "Food",
  "Bills",
  "Transport",
  "Shopping",
  "Entertainment",
] as const;

export type BudgetCategory = (typeof BUDGET_CATEGORIES)[number];

export interface ExpenseLike {
  category: string;
  amount: number;
}

export interface SmartBudgetResult {
  tierLabel: "Essential (< ৳25k)" | "Balanced (৳25k–৳75k)" | "Growth (> ৳75k)";
  savingsRate: number;
  savingsAmount: number;
  spendableAmount: number;
  usedHistory: boolean;
  suggestions: {
    category: BudgetCategory;
    limit: number;
    weightPct: number;
  }[];
}

// Step 1 & 2: Tier rules (Savings % + Category weights summing to 100%)
function getTierConfig(monthlyIncome: number): {
  label: SmartBudgetResult["tierLabel"];
  savingsRate: number;
  weights: Record<BudgetCategory, number>;
} {
  if (monthlyIncome < 25000) {
    return {
      label: "Essential (< ৳25k)",
      savingsRate: 0.1,
      weights: {
        Food: 0.4,
        Bills: 0.25,
        Transport: 0.15,
        Shopping: 0.12,
        Entertainment: 0.08,
      },
    };
  }

  if (monthlyIncome <= 75000) {
    return {
      label: "Balanced (৳25k–৳75k)",
      savingsRate: 0.2,
      weights: {
        Food: 0.32,
        Bills: 0.23,
        Transport: 0.15,
        Shopping: 0.18,
        Entertainment: 0.12,
      },
    };
  }

  return {
    label: "Growth (> ৳75k)",
    savingsRate: 0.3,
    weights: {
      Food: 0.25,
      Bills: 0.2,
      Transport: 0.15,
      Shopping: 0.22,
      Entertainment: 0.18,
    },
  };
}

function roundToNearest100(amount: number): number {
  return Math.max(100, Math.round(amount / 100) * 100);
}

export function generateSmartBudgets(
  monthlyIncome: number,
  pastExpenses: ExpenseLike[] = [],
  useHistoryBlend = true
): SmartBudgetResult {
  const safeIncome = Math.max(0, Number(monthlyIncome) || 0);
  const tier = getTierConfig(safeIncome);

  const savingsAmount = Math.round(safeIncome * tier.savingsRate);
  const spendableAmount = Math.max(0, safeIncome - savingsAmount);

  // Calculate user's historical category share (only if they have positive expenses)
  const totalHistory = pastExpenses.reduce(
    (sum, e) => sum + (Number(e.amount) > 0 ? Number(e.amount) : 0),
    0
  );
  const canUseHistory = useHistoryBlend && totalHistory > 0;

  const historyShare: Record<BudgetCategory, number> = {
    Food: 0,
    Bills: 0,
    Transport: 0,
    Shopping: 0,
    Entertainment: 0,
  };

  if (canUseHistory) {
    for (const expense of pastExpenses) {
      if (expense.category in historyShare && Number(expense.amount) > 0) {
        historyShare[expense.category as BudgetCategory] += Number(expense.amount) / totalHistory;
      }
    }
  }

  // Step 3: Blend 70% tier baseline + 30% historical share (if enabled & available)
  const rawWeights = BUDGET_CATEGORIES.map((category) => {
    const baseWeight = tier.weights[category];
    const finalWeight = canUseHistory
      ? 0.7 * baseWeight + 0.3 * historyShare[category]
      : baseWeight;
    return { category, finalWeight };
  });

  // Normalize weights so they always sum to exactly 1.0
  const weightSum = rawWeights.reduce((sum, item) => sum + item.finalWeight, 0) || 1;

  // Step 4: Convert weights to BDT amounts rounded to nearest ৳100
  const suggestions = rawWeights.map(({ category, finalWeight }) => {
    const normalized = finalWeight / weightSum;
    return {
      category,
      limit: safeIncome > 0 ? roundToNearest100(spendableAmount * normalized) : 0,
      weightPct: Math.round(normalized * 100),
    };
  });

  return {
    tierLabel: tier.label,
    savingsRate: Math.round(tier.savingsRate * 100),
    savingsAmount,
    spendableAmount,
    usedHistory: canUseHistory,
    suggestions,
  };
}
