import TransactionHistory from "./components/TransactionHistory";
import { isValidTransaction } from "./utils/validation";
import FinancialAnalytics from "./components/FinancialAnalytics";
import TransactionForm from "./components/TransactionForm";

import type {
  Transaction,
  TransactionCategory,
  TransactionFilter,
} from "./types/transaction";

import { useState, useEffect } from "react";
import "./App.css";
import BalanceCard from "./components/BalanceCard";

function App() {
  const [category, setCategory] = useState<TransactionCategory>("other");
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const [balance, setBalance] = useState(() => {
    try {
      const savedBalance = localStorage.getItem("balance");

      if (savedBalance === null) {
        return 125000;
      }

      const parsedBalance = Number(savedBalance);

      if (
        savedBalance.trim() !== "" &&
        Number.isSafeInteger(parsedBalance) &&
        parsedBalance >= 0
      ) {
        return parsedBalance;
      }

      return 125000;
    } catch {
      return 125000;
    }
  });
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const savedTransactions = localStorage.getItem("transactions");

      if (savedTransactions === null) {
        return [];
      }

      const parsedTransactions = JSON.parse(savedTransactions);

      if (
        Array.isArray(parsedTransactions) &&
        parsedTransactions.every(isValidTransaction)
      ) {
        return parsedTransactions
          .filter(isValidTransaction)
          .map((transaction) => ({
            ...transaction,
            category: transaction.category ?? "other",
          }));
      }

      return [];
    } catch {
      return [];
    }
  });
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    try {
      localStorage.setItem("balance", String(balance));
    } catch (error) {
      console.error("Ошибка сохранения баланса:", error);
    }
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "all") {
      return true;
    }

    return transaction.type === filter;
  });

  const numericAmount = Number(amount);

  const isValidAmount =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0 &&
    Number.isSafeInteger(numericAmount);

  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const netCashFlow = totalIncome - totalExpense;

  const expensePercentage =
    totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0;

  const financialStatus =
    netCashFlow > 0
      ? "Доходы превышают расходы"
      : netCashFlow < 0
        ? "Расходы превышают доходы"
        : "Доходы равны расходам";

        function handleIncome() {
          if (!isValidAmount) return;

          setBalance((prevBalance) => prevBalance + numericAmount);

          const id = crypto.randomUUID();

          setTransactions((prevTransactions) => [
            {
              id,
              type: "income",
              amount: numericAmount,
              category
            },
            ...prevTransactions
          ]);

          setMessage(`Баланс успешно пополнен на ${amount} ₽`);
          setMessageType("success");

        }

        function handleExpense() {
          if (!isValidAmount || numericAmount > balance) return;
          setBalance((prevBalance) => prevBalance - numericAmount);

          const id = crypto.randomUUID();

          setTransactions((prevTransactions) => [
            {
              id,
              type: "expense",
              amount: numericAmount,
              category
            },
            ...prevTransactions
          ]);

          setMessage(`С баланса списано ${amount} ₽`);
          setMessageType("expense");
        }

  const cards = [
    { title: "Баланс", amount: balance },
    { title: "Доходы", amount: totalIncome },
    { title: "Расходы", amount: totalExpense },
    { title: "Чистый денежный поток", amount: netCashFlow },
    { title: "Инвестиции", amount: 200000 },
  ];

  return (
    <div className="container">
      <h1>Enterprise Hub</h1>
      <p>Моя первая корпоративная платформа</p>
      <p>Здесь будут финансы, аналитика и AI</p>
      
      <TransactionForm
      amount={amount}
      setAmount={setAmount}
      category={category}
      setCategory={setCategory}
      isValidAmount={isValidAmount}
      numericAmount={numericAmount}
      balance={balance}
      message={message}
      messageType={messageType}
      onIncome={handleIncome}
      onExpense={handleExpense}
      />

      <div className="cards-grid">
        {cards.map((card) => (
          <BalanceCard
            key={card.title}
            title={card.title}
            amount={card.amount}
          />
        ))}
      </div>

      <FinancialAnalytics
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        expensePercentage={expensePercentage}
        netCashFlow={netCashFlow}
        financialStatus={financialStatus}
      />

      <TransactionHistory
        transactions={transactions}
        filteredTransactions={filteredTransactions}
        filter={filter}
        setFilter={setFilter}
      />
    </div>
  );
}

export default App;
