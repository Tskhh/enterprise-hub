import type { Transaction, TransactionCategory } from "../types/transaction";

import { categoryLabels } from "../constants/categories";

export function isValidCategory(
  category: unknown,
): category is TransactionCategory {
  return (
    typeof category === "string" && Object.hasOwn(categoryLabels, category)
  );
}

export function isValidTransaction(
  transaction: unknown,
): transaction is Transaction {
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
    (!("category" in transaction) || isValidCategory(transaction.category))
  );
}
