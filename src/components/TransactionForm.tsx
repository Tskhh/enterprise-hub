import { canWithdraw, canDeposit } from "../utils/finance"

import type { TransactionCategory } from "../types/transaction";

type TransactionFormProps = {
    amount: string;
    setAmount: (amount: string) => void;
    category: TransactionCategory;
    setCategory: (category: TransactionCategory) => void;
    
    numericAmount: number;
    balance: number;
    message: string;
    messageType: string;
    onIncome: () => void;
    onExpense: () => void;
}


function TransactionForm({
  amount,
  setAmount,
  category,
  setCategory,
  numericAmount,
  balance,
  message,
  messageType,
  onIncome,
  onExpense,
}: TransactionFormProps) {
  return (
    <>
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
        disabled={!canDeposit(numericAmount, balance)}
        onClick={onIncome}
      >
        Пополнить баланс
      </button>

      {message && <p className={`notification ${messageType}`}>{message}</p>}

      <button
        className="btn btn-secondary"
        disabled={!canWithdraw(numericAmount, balance)}
        onClick={onExpense}
      >
        Списать
      </button>
    </>
  );
}

export default TransactionForm;
