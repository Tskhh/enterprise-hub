import { canDeposit, canWithdraw } from "../utils/finance";


import { useLocalStorage } from "./useLocalStorage";

import type { Transaction, TransactionCategory } from "../types/transaction";

import { parseBalance, parseTransactions } from "../utils/validation";

export function useFinance() {
  const [balance, setBalance] = useLocalStorage<number>(
    "balance",
    125000,
    parseBalance,
    String,
  );

  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    "transactions",
    [],
    parseTransactions,
    JSON.stringify,
  );

  function deposit(amount: number, category: TransactionCategory): boolean {
    if (!canDeposit(amount, balance)) {
      return false;
    }

    const id = crypto.randomUUID();

    setBalance((prevBalance) => prevBalance + amount);

    setTransactions((prevTransactions) => [
      {
        id,
        type: "income",
        amount,
        category,
      },
      ...prevTransactions,
    ]);

    return true;
  }

  function withdraw(amount: number, category: TransactionCategory): boolean {
    if (!canWithdraw(amount, balance)) {
      return false;
    }
    const id = crypto.randomUUID();

    setBalance((prevBalance) => prevBalance - amount);

    setTransactions((prevTransactions) => [
      {
        id,
        type: "expense",
        amount,
        category,
      },
      ...prevTransactions,
    ]);

    return true;
  }

  return {
    balance,
    setBalance,
    transactions,
    setTransactions,
    deposit,
    withdraw,
  };
}
