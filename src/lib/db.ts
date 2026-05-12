export interface Transaction {
  id: string;
  phoneNumber: string;
  targetNumber: string;
  amount: number;
  bundleType: string;
  bundleOffer: string;
  mpesaReceiptNumber: string | null;
  checkoutRequestId: string | null;
  resultCode: number | null;
  resultDesc: string | null;
  status: "pending" | "success" | "failed";
  provisioningStatus?: "pending" | "provisioned" | "failed";
  createdAt: string;
  updatedAt: string;
}

// In-memory transaction store
const transactions: Transaction[] = [];

export function generateId(): string {
  return `txn_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function addTransaction(
  data: Omit<Transaction, "id" | "createdAt" | "updatedAt">
): Transaction {
  const now = new Date().toISOString();
  const transaction: Transaction = {
    ...data,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  transactions.push(transaction);
  return transaction;
}

export function updateTransaction(
  id: string,
  updates: Partial<Omit<Transaction, "id" | "createdAt">>
): Transaction | null {
  const index = transactions.findIndex((t) => t.id === id);
  if (index === -1) return null;

  transactions[index] = {
    ...transactions[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  return transactions[index];
}

export function getTransactions(filters?: {
  status?: string;
  date?: string;
}): Transaction[] {
  let result = [...transactions];

  if (filters?.status) {
    result = result.filter((t) => t.status === filters.status);
  }

  if (filters?.date) {
    const dateFilter = filters.date;
    result = result.filter((t) => t.createdAt.startsWith(dateFilter));
  }

  // Return newest first
  return result.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getTransactionById(id: string): Transaction | null {
  return transactions.find((t) => t.id === id) || null;
}

export function getTransactionByCheckoutRequestId(
  checkoutRequestId: string
): Transaction | null {
  return (
    transactions.find((t) => t.checkoutRequestId === checkoutRequestId) || null
  );
}
