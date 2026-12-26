/**
 * SafeSpend Smart Budget Generator
 * Algorithm: Hybrid Tiered Allocation + Historical Spending Blend
 *
 * Step 1: Pick income bracket (BD-realistic tiers in BDT) and reserve Savings first.
 * Step 2: Assign weights to the user's chosen categories (known defaults + 0.15 base for custom categories).
 * Step 3: Optionally blend 70% tier baseline + 30% user's past spending share.
 * Step 4: Normalize weights to 100% of spendable budget and round to nearest ৳100.
 */

export const DEFAULT_BUDGET_CATEGORIES = [
  "Food",
  "Bills",
  "Transport",
  "Shopping",
  "Entertainment",
] as const;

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
    category: string;
    limit: number;
    weightPct: number;
  }[];
}

const CUSTOM_CATEGORY_BASE_WEIGHT = 0.15;

// Step 1 & 2: Tier rules (Savings % + baseline weights for standard categories)
function getTierConfig(monthlyIncome: number): {
  label: SmartBudgetResult["tierLabel"];
  savingsRate: number;
  weights: Record<string, number>;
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
  selectedCategories: string[] = [...DEFAULT_BUDGET_CATEGORIES],
  pastExpenses: ExpenseLike[] = [],
  useHistoryBlend = true
): SmartBudgetResult {
  const safeIncome = Math.max(0, Number(monthlyIncome) || 0);
  const tier = getTierConfig(safeIncome);

  const uniqueCategories = Array.from(
    new Set(selectedCategories.map((c) => c.trim()).filter(Boolean))
  );
  const activeCategories =
    uniqueCategories.length > 0
      ? uniqueCategories
      : [...DEFAULT_BUDGET_CATEGORIES];

  const savingsAmount = Math.round(safeIncome * tier.savingsRate);
  const spendableAmount = Math.max(0, safeIncome - savingsAmount);

  // Calculate historical share across the chosen categories
  const relevantExpenses = pastExpenses.filter(
    (e) => Number(e.amount) > 0 && activeCategories.includes(e.category)
  );
  const totalHistory = relevantExpenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0
  );
  const canUseHistory = useHistoryBlend && totalHistory > 0;

  const historyShare: Record<string, number> = {};
  if (canUseHistory) {
    for (const expense of relevantExpenses) {
      historyShare[expense.category] =
        (historyShare[expense.category] ?? 0) + Number(expense.amount) / totalHistory;
    }
  }

  // Step 3: Blend 70% baseline weight + 30% historical share (if enabled & available)
  const rawWeights = activeCategories.map((category) => {
    const baseWeight = tier.weights[category] ?? CUSTOM_CATEGORY_BASE_WEIGHT;
    const finalWeight = canUseHistory
      ? 0.7 * baseWeight + 0.3 * (historyShare[category] ?? 0)
      : baseWeight;
    return { category, finalWeight };
  });

  // Step 4: Normalize so selected categories always sum to 100% of spendable budget
  const weightSum = rawWeights.reduce((sum, item) => sum + item.finalWeight, 0) || 1;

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
