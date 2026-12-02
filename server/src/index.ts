import { randomUUID } from "node:crypto";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { log, timeStamp } from "node:console";
import { randomUUID } from "node:crypto";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let balance = 125000;

type Transaction = {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
};

const transactions: Transaction[] = [];

app.get("/", (req, res) => {
  res.json({
    message: "Enterprise Hub API is running",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Enterprise Hub API",
    timestamp: new Date().toISOString(),
  });
});

app.set("/api/balance", (req, res) => {
  res.json({ balance });
});

app.get("/api/transactions", (req, res) => {
  res.json(transactions);
});

app.post("/api/deposit", (req, res) => {
    const { amount, category } = req.body ?? {};

    if (
        !Number.isSafeInteger(amount) ||
        amount <= 0 ||
        !Number.isSafeInteger(balance + amount) ||
        typeof category !== "string"
    ) {
        return res.status(400).json({
            message: "Некорректные данные",
        });
    }

    balance += amount;

    transactions.unshift({
        id: randomUUID(),
        type: "income",
        amount,
        category,
    });

    res.json({ balance, transactions})
})

app.post("/api/withdraw", (req, res) => {
    const { amount, category } = req.body ?? {};

    if (
        !Number.isSafeInteger(amount) ||
        amount <= 0 ||
        amount > balance ||
        typeof category !== "string"
    ) {
        return res.status(400).json({
            message: "Некорректная сумма, категория или недостаточно средств",
        });
    }

    balance -= amount;

    transactions.unshift({
        id: randomUUID(),
        type: "expense",
        amount,
        category,
    });

    res.json({ balance, transactions})
})


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
