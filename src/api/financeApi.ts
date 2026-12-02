import type {
    Transaction,
    TransactionCategory,
} from "../types/transaction";

const API_URL = "http://localhost:3001/api";

type FinanceResponse = {
    balance: number;
    transactions: Transaction[];
};


async function request<T>(
    path: string,
    options?: RequestInit
): Promise<T> {
    const response = await fetch(
        `${API_URL}${path}`,
        options
    );

    if (!response.ok) {
        throw new Error("Ошибка запроса к серверу");
    }

    return response.json();
}

export function getBalance() {
    return request<{ balance: number }>("/balance");
}

export function getTransactions() {
    return request<Transaction[]>("/transactions")
}

export function deposit(
    amount: number,
    category: TransactionCategory
) {
    return request<FinanceResponse>("/deposit", {
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify({ amount, category }),
    });
}

export function withdraw(
    amount: number,
    category: TransactionCategory
) {
    return request<FinanceResponse>("/withdraw", {
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify({ amount, category }),
    })
}