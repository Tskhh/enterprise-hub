import { useState, useEffect } from "react";
import "./App.css";
import BalanceCard from "./components/BalanceCard";

type TransactionCategory =
  | "food"
  | "transport"
  | "home"
  | "entertainment"
  | "salary"
  | "other";

const categoryLabels: Record<TransactionCategory, string> = {
  food: "Продукты",
  transport: "Транспорт",
  home: "Жильё",
  entertainment: "Жильё",
  salary: "Зарплата",
  other: "Другое",
};

type Transaction = {
  id: string;
  type: "income" | "expense";
  amount: number;
  category?: TransactionCategory;
};

type TransactionFilter = "all" | "income" | "expense";

function isValidCategory (
  category: unknown
): category is TransactionCategory {
  return (
    typeof category === "string" &&
    Object.hasOwn(categoryLabels,category)
  );
}

function isValidTransaction(transaction: unknown): transaction is Transaction {
  if (typeof transaction !== "object" || transaction === null) {
    return false;
  }

  return (
    "id" in transaction &&
    typeof transaction.id === "string" &&
    "type" in transaction &&
    (transaction.type === "income" || transaction.type === "expense") &&
    "amount" in transaction &&
    typeof transaction.amount === "number" &&
    Number.isSafeInteger(transaction.amount) &&
    transaction.amount > 0 && 
    (
      !("category" in transaction) ||
      isValidCategory(transaction.category)
    )
  );
}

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
          category: transaction.category ?? "other"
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
      <h2 className="section-title">Управление балансом</h2>
      <label htmlFor="amount" className="amount-label">
        Сумма операции, ₽
      </label>
      <input
        id="amount"
        type="number"
        placeholder="Введите сумму"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <label htmlFor="category" className="amount-label">
        Категория операции
      </label>

      <select
        id="category"
        className="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value as TransactionCategory)}
      >
        <option value="other">Другое</option>
        <option value="food">Продукты</option>
        <option value="transport">Транспорт</option>
        <option value="home">Жильё</option>
        <option value="entertainment">Развлечения</option>
        <option value="salary">Зарплата</option>
      </select>

      <button
        className="btn btn-primary"
        disabled={!isValidAmount}
        onClick={() => {
          setBalance((prevBalance) => prevBalance + Number(amount));

          const id = crypto.randomUUID();
          setTransactions((prevTransaction) => [
            {
              id: id,
              type: "income",
              amount: numericAmount,
              category: category,
            },
            ...prevTransaction,
          ]);
          setMessage(`Баланс успешно пополнен на ${amount} ₽`);
          setMessageType("success");
        }}
      >
        Пополнить баланс
      </button>

      {message && <p className={`notification ${messageType}`}>{message}</p>}

      <button
        className="btn btn-secondary"
        disabled={!isValidAmount || numericAmount > balance}
        onClick={() => {
          const sum = Number(amount);

          if (sum > 0 && Number.isFinite(sum) && sum <= balance) {
            setBalance((prevBalance) => prevBalance - sum);

            const id = crypto.randomUUID();
            setTransactions((prevTransaction) => [
              {
                id: id,
                type: "expense",
                amount: sum,
                category: category,
              },
              ...prevTransaction,
            ]);
            setMessage(`С баланса списано ${amount} ₽`);
            setMessageType("expense");
          }
        }}
      >
        Списать
      </button>

      <div className="cards-grid">
        {cards.map((card) => (
          <BalanceCard
            key={card.title}
            title={card.title}
            amount={card.amount}
          />
        ))}
      </div>

      <section className="financial-analytics">
        <h2>Финансовая аналитика</h2>

        <p>Доля расходов от доходов</p>

        <h3>{totalIncome > 0 ? `${expensePercentage}%` : "Нет доходов"}</h3>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(expensePercentage, 100)}%`,
              backgroundColor:
                totalExpense > totalIncome ? "#ef4444" : "#22c55e",
            }}
          />
        </div>

        <p
          className="financial-status"
          style={{
            color:
              netCashFlow > 0
                ? "#22c55e"
                : netCashFlow < 0
                  ? "#ef4444"
                  : "#94a3b8",
          }}
        >
          {financialStatus}
        </p>
      </section>

      <section className="transaction-history">
        <h2>История операций</h2>

        <div className="transaction-filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            Все
          </button>

          <button
            className={filter === "income" ? "active" : ""}
            onClick={() => setFilter("income")}
          >
            Доходы
          </button>

          <button
            className={filter === "expense" ? "active" : ""}
            onClick={() => setFilter("expense")}
          >
            Расходы
          </button>
        </div>

        <p className="transaction-count">
          Показано опреаций: {filteredTransactions.length} из{" "}
          {transactions.length}
        </p>

        {filteredTransactions.length === 0 && (
          <p className="empty-history">
            {transactions.length === 0
              ? "Пока нет финансовых операций"
              : "Нет операций по выбранному фильтру"}
          </p>
        )}

        {filteredTransactions.map((transaction) => {
          const isIncome = transaction.type === "income";

          return (
            <div className="transaction-item" key={transaction.id}>
              <div className="transaction-info">
                <span>{isIncome ? "Пополнение" : "Списание"}</span>

                <span className="transaction-category">
                  {categoryLabels[transaction.category ?? "other"]}
                </span>
              </div>

              <span className={isIncome ? "positive" : "negative"}>
                {isIncome ? "+" : "-"}
                {transaction.amount.toLocaleString("ru-RU")} ₽
              </span>
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default App;
