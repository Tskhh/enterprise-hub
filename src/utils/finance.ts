import type { Transaction,
    TransactionFilter,
 } from "../types/transaction";

export function calculateTotalIncome(
    transactions: Transaction[]
): number {
    return transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function calculateTotalExpense(
    transactions: Transaction[]
): number {
    return transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
}


export function calculateNetCashFlow(
    totalIncome: number,
    totalExpense: number
): number {
    return totalIncome - totalExpense;
}

export function calculateExpensePercentage(
    totalIncome: number,
    totalExpense: number
): number {
    return totalIncome > 0
    ? Math.round((totalExpense / totalIncome) * 100)
    : 0;
}

export function getFinancialStatus(
    netCashFlow: number
): string {
    if (netCashFlow > 0) {
        return "Доходы превышают расходов";
    }
    if (netCashFlow < 0) {
        return "Расходы превышают доходы"
    }
    return "Доходы равны расходам";
}

export function filterTransaction(
    transactions: Transaction[],
    filter: TransactionFilter
): Transaction[] {
    if (filter === "all") {
        return transactions;
    }

    return transactions.filter(
        (transaction) => transaction.type === filter
    );
}


export function isAmountValid(amount: string): boolean {
    const numericAmount = Number(amount);

    return (
        amount.trim() !== "" &&
        Number.isSafeInteger(numericAmount) &&
        numericAmount > 0
    );
}

export function canWithdraw(
    amount: number,
    balance: number
): boolean {
    return (
        Number.isSafeInteger(amount) &&
        amount > 0 &&
        amount <= balance
    );
}

export function canDeposit(
    amount: number,
    balance: number
): boolean {
    return (
        Number.isSafeInteger(amount) &&
        amount > 0 &&
        Number.isSafeInteger(balance + amount)
    );
}

