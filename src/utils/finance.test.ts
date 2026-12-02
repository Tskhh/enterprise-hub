import { describe, it, expect } from "vitest";

import {
  isAmountValid,
  calculateTotalIncome,
  calculateTotalExpense,
  calculateNetCashFlow,
} from "./finance";

import type { Transaction } from "../types/transaction";

const transactions: Transaction[] = [
  {
    id: "1",
    type: "income",
    amount: 10000,
    category: "salary",
  },
  {
    id: "2",
    type: "expense",
    amount: 3000,
    category: "food",
  },
  {
    id: "3",
    type: "expense",
    amount: 2000,
    category: "transport",
  },
];

describe("Finance validation", () => {
  it("accepts positive integers", () => {
    expect(isAmountValid("1000")).toBe(true);
  });

  it("rejects zero", () => {
    expect(isAmountValid("0")).toBe(false);
  });

  it("rejects negative numbers", () => {
    expect(isAmountValid("-1000")).toBe(false);
  });

  it("rejects decimal numbers", () => {
    expect(isAmountValid("10.5")).toBe(false);
  });

  it("rejects NaN", () => {
    expect(isAmountValid("NaN")).toBe(false);
  });

  it("rejects Infinity", () => {
    expect(isAmountValid("Infinity")).toBe(false);
  });
});

describe("Financial calculations", () => {
  it("calculates total income", () => {
    expect(calculateTotalIncome(transactions)).toBe(10000);
  });

  it("calculates total expenses", () => {
    expect(calculateTotalExpense(transactions)).toBe(5000);
  });

  it("calculates net cash flow", () => {
    expect(calculateNetCashFlow(10000, 5000)).toBe(5000);
  });

  it("handles empty income history", () => {
    expect(calculateTotalIncome([])).toBe(0);
  });

  it("handles empty expense history", () => {
    expect(calculateTotalExpense([])).toBe(0);
  });
});