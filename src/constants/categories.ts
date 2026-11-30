import type { TransactionCategory } from "../types/transaction";



export const categoryLabels: Record<TransactionCategory, string> = {
  food: "Продукты",
  transport: "Транспорт",
  home: "Жильё",
  entertainment: "Развлечения",
  salary: "Зарплата",
  other: "Другое",
};