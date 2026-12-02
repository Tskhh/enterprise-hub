import { useEffect, useState } from "react";

import type { Transaction, TransactionCategory } from "../types/transaction";

import * as financeApi from "../api/financeApi";

export function useFinance() {
  const [balance, setBalance] = useState(0);

  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFinance() {
      try {
        const [balanceData, transactionsData] = await Promise.all([
          financeApi.getBalance(),
          financeApi.getTransactions(),
        ]);

        setBalance(balanceData.balance);
        setTransactions(transactionsData);
      } catch {
        setError("Не удалось загрузить данные");
      } finally {
        setLoading(false);
      }
    }

    loadFinance();
  }, []);

  async function deposit(
    amount: number,
    category: TransactionCategory,
  ): Promise<boolean> {
    try {
      setError("");

      const data = await financeApi.deposit(amount, category);

      setBalance(data.balance);
      setTransactions(data.transactions);

      return true;
    } catch {
      setError("Не удалось пополнить баланс");
      return false;
    }
  }

  async function withdraw(
    amount: number,
    category: TransactionCategory,
  ): Promise<boolean> {
    try {
      setError("");

      const data = await financeApi.withdraw(amount, category);

      setBalance(data.balance);
      setTransactions(data.transactions);

      return true;
    } catch {
      setError("Не удалось списать средства");
      return false;
    }
  }

  return {
    balance,
    transactions,
    deposit,
    withdraw,
    loading,
    error,
  };
}
