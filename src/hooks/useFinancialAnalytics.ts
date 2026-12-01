import type { Transaction } from "../types/transaction";

import {
  calculateTotalIncome,
  calculateTotalExpense,
  calculateNetCashFlow,
  calculateExpensePercentage,
  getFinancialStatus,
} from "../utils/finance";

export function useFinancialAnalytics(transactions: Transaction[]) {
  const totalIncome = calculateTotalIncome(transactions);

  const totalExpense = calculateTotalExpense(transactions);

  const netCashFlow = calculateNetCashFlow(totalIncome, totalExpense);

  const expensePercentage = calculateExpensePercentage(
    totalIncome,
    totalExpense,
  );

  const financialStatus = getFinancialStatus(netCashFlow);

  return {
    totalIncome,
    totalExpense,
    netCashFlow,
    expensePercentage,
    financialStatus,
  };
}
