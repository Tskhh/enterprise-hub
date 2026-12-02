import { useFinancialAnalytics } from "./hooks/useFinancialAnalytics";


import {
  filterTransaction,
} from "./utils/finance";

import { useFinance } from "./hooks/useFinance";
import TransactionHistory from "./components/TransactionHistory";
import FinancialAnalytics from "./components/FinancialAnalytics";
import TransactionForm from "./components/TransactionForm";

import type {
  TransactionCategory,
  TransactionFilter,
} from "./types/transaction";

import { useState } from "react";
import "./App.css";
import BalanceCard from "./components/BalanceCard";

function App() {
  const [category, setCategory] = useState<TransactionCategory>("other");
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const {
    balance,
    transactions,
    deposit,
    withdraw,
  } = useFinance();
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const filteredTransactions = filterTransaction(
    transactions,
    filter
  );

   

  const numericAmount = Number(amount);


    const {
      totalIncome,
    totalExpense,
    netCashFlow,
    expensePercentage,
    financialStatus,
    } = useFinancialAnalytics(transactions);

 

  async function handleIncome() {
    if (!(await deposit(numericAmount, category)))  {
      setMessage("Не удалось пополнить баланс");
      setMessageType("expense");
      return;
    };

    setMessage(`Баланс успешно пополнен на ${amount} ₽`);
    setMessageType("success");
  }

 async function handleExpense() {
    if (!(await withdraw(numericAmount, category))) {
      setMessage("Не удалось списать средства");
      setMessageType("expense")
      return;
    } 
    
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
