import { randomUUID } from "node:crypto";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const categories = [
  "food",
  "transport",
  "home",
  "entertainment",
  "salary",
  "other",
];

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

app.get("/api/db-health", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      status: "ok",
      database: "connected",
      timestamp: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      status: "error",
      database: "disconnected",
    });
  }
});

app.get("/api/balance", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT balance FROM accounts WHERE id = 1",
    );

    res.json({
      balance: Number(result.rows[0].balance),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Ошибка получения баланса",
    });
  }
});

app.get("/api/transactions", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM transactions ORDER BY created_at DESC",
    );

    const transactions = result.rows.map((row) => ({
      ...row,
      amount: Number(row.amount),
    }));

    res.json(transactions);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Ошибка получения транзакций",
    });
  }
});

async function changeBalance(
  req: express.Request,
  res: express.Response,
  type: "income" | "expense",
) {
  const { amount, category } = req.body ?? {};

  if (
    !Number.isSafeInteger(amount) ||
    amount <= 0 ||
    !categories.includes(category)
  ) {
    return res.status(400).json({
      message: "Некорректные данные",
    });
  }

  let client;

  try {
    client = await pool.connect();

    await client.query("BEGIN");

    const account = await client.query(
      "SELECT balance FROM accounts WHERE id = 1 FOR UPDATE",
    );

    const balance = Number(account.rows[0].balance);

    const newBalance = type === "income" ? balance + amount : balance - amount;

    if (newBalance < 0 || !Number.isSafeInteger(newBalance)) {
      await client.query("ROLLBACK");

      return res.status(400).json({
        message: "Недопустимый баланс",
      });
    }

    await client.query("UPDATE accounts SET balance = $1 WHERE id = 1", [
      newBalance,
    ]);

    await client.query(
      `INSERT INTO transactions
       (id, type, amount, category)
       VALUES ($1, $2, $3, $4)`,
      [randomUUID(), type, amount, category],
    );

    const result = await client.query(
      "SELECT * FROM transactions ORDER BY created_at DESC",
    );

    const transactions = result.rows.map((row) => ({
      ...row,
      amount: Number(row.amount),
    }));

    await client.query("COMMIT");

    res.json({
      balance: newBalance,
      transactions,
    });
  } catch (error) {
    if (client) {
      await client.query("ROLLBACK").catch(console.error);
    }

    console.error(error);

    res.status(500).json({
      message: "Ошибка выполнения операции",
    });
  } finally {
    client?.release();
  }
}

app.post("/api/deposit", async (req, res) => {
  await changeBalance(req, res, "income");
});

app.post("/api/withdraw", async (req, res) => {
  await changeBalance(req, res, "expense");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
