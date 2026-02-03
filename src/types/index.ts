export interface Farmer {
  id: string;
  name: string;
  mobile: string;
  address: string;
}

export interface PurchaseItem {
  id: string;
  date?: string;
  quality: string;
  unitCount: number;
  weightPerUnit: number;
  totalWeight: number;
  pricePerKg: number;
  totalAmount: number;
  advance?: number;
}

export interface Purchase {
  id: string;
  date: string;
  farmer: Farmer;
  items: PurchaseItem[];
  totalAmount: number;
  advanceAmount: number; // Amount paid in advance
  pendingAmount: number; // Amount still to be paid
  paymentMethod: 'cash' | 'online';
}

export interface SaleItem {
  id: string;
  quality: string;
  unitCount: number;
  weightPerUnit: number;
  totalWeight: number;
  pricePerKg: number;
  totalAmount: number;
}

export interface SaleAddition {
  id: string;
  type: 'labour' | 'paper' | 'rassi' | 'tape' | 'crate' | 'commission' | 'other';
  label: string; // Display name
  quantity: number;
  rate: number;
  totalAmount: number;
}

export interface Sale {
  id: string;
  date: string;
  buyer: {
    name: string;
    mobile: string;
    address: string;
  };
  items: SaleItem[];
  additions: SaleAddition[];
  totalItemAmount: number;
  totalAdditions: number;
  totalAmount: number; // Grand total (Items + Additions)
  receivedAmount: number;
  pendingAmount: number;
  paymentMethod: 'cash' | 'online';
}

export interface Expense {
  id: string;
  date: string;
  type: 'labour' | 'petrol' | 'other';
  description: string;
  amount: number;
  paymentMethod: 'cash' | 'online';
}

export interface DailySummary {
  date: string;
  totalPurchases: number;
  totalSales: number;
  totalExpenses: number;
  grossProfit: number;
  netProfit: number;
  purchaseCount: number;
  saleCount: number;
}

export type TransactionType = 'purchase' | 'sale' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  date: string;
  description: string;
  amount: number;
  paymentMethod: 'cash' | 'online';
  details?: string;
  originalData?: Purchase | Sale | Expense;
}
