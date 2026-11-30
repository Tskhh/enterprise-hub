import type {
    Transaction,
    TransactionFilter
} from "../types/transaction";

import { categoryLabels } from "../constants/categories";


type TransactionHistoryProps = {
    transactions: Transaction[];
    filteredTransactions: Transaction[];
    filter: TransactionFilter;
    setFilter: (filter: TransactionFilter) => void;
}

function TransactionHistory({
    transactions,
    filteredTransactions,
    filter,
    setFilter
}: TransactionHistoryProps) {
    return (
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
    )
}

export default TransactionHistory;

