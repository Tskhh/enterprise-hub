import {
  calculateTotalIncome,
  calculateTotalExpense,
  calculateNetCashFlow,
  calculateExpensePercentage,
  getFinancialStatus,
  filterTransaction,
  canWithdraw,
  canDeposit,
} from "./utils/finance";

import { useLocalStorage } from "./hooks/useLocalStorage";
import TransactionHistory from "./components/TransactionHistory";
import { parseTransactions, parseBalance } from "./utils/validation";
import FinancialAnalytics from "./components/FinancialAnalytics";
import TransactionForm from "./components/TransactionForm";

import type {
  Transaction,
  TransactionCategory,
  TransactionFilter,
} from "./types/transaction";

import { useState } from "react";
import "./App.css";
import BalanceCard from "./components/BalanceCard";

function App() {
  const [category, setCategory] = useState<TransactionCategory>("other");
  const [filter, setFilter] = useState<TransactionFilter>("all");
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
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const filteredTransactions = filterTransaction(
    transactions,
    filter
  );

   

  const numericAmount = Number(amount);


    

  const totalIncome = calculateTotalIncome(transactions);

  const totalExpense = calculateTotalExpense(transactions);

  const netCashFlow = calculateNetCashFlow(
    totalIncome,
    totalExpense
  );

  const expensePercentage = calculateExpensePercentage(
    totalIncome,
    totalExpense
  );

  const financialStatus = getFinancialStatus(netCashFlow);

  function handleIncome() {
    if (!canDeposit(numericAmount, balance)) return;

    setBalance((prevBalance) => prevBalance + numericAmount);

    const id = crypto.randomUUID();

    setTransactions((prevTransactions) => [
      {
        id,
        type: "income",
        amount: numericAmount,
        category,
      },
      ...prevTransactions,
    ]);

    setMessage(`Баланс успешно пополнен на ${amount} ₽`);
    setMessageType("success");
  }

  function handleExpense() {
    if (!canWithdraw(numericAmount, balance)) return;
    setBalance((prevBalance) => prevBalance - numericAmount);

    const id = crypto.randomUUID();

    setTransactions((prevTransactions) => [
      {
        id,
        type: "expense",
        amount: numericAmount,
        category,
      },
      ...prevTransactions,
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
