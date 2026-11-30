export type TransactionCategory =
| "food"
| "transport"
| "home"
| "entertainment"
| "salary"
| "other";

export type Transaction = {
    id: string;
    type: "income" | "expense";
    amount: number;
    category?: TransactionCategory;
};

export type TransactionFilter =
| "all"
| "income"
| "expense";