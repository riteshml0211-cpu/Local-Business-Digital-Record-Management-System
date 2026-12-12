export type BusinessCategory = 
  | 'Grocery/Provision'
  | 'Tailoring'
  | 'Stationery'
  | 'Medical'
  | 'Repair Shop'
  | 'Street Vendor'
  | 'Other';

export interface Business {
  id: string;
  role?: string;
  name: string;
  ownerName: string;
  category: BusinessCategory;
  phone: string;
  address: string;
  gstNumber?: string;
  status: 'Active' | 'Inactive';
  createdAt: string;
  pin: string;
}

export interface Product {
  id: string;
  businessId: string;
  productId: string;
  name: string;
  category: string;
  unit: string;
  unitPrice: number;
  stock: number;
  lowStockThreshold: number;
}

export interface Customer {
  id: string;
  businessId: string;
  name: string;
  phone: string;
  address: string;
  notes: string;
  createdAt: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  notes: string;
}

export interface SaleTransaction {
  id: string;
  businessId: string;
  recordId: string; // e.g. REC-2026-0001
  customerId: string;
  customerName: string;
  items: SaleItem[];
  totalAmount: number;
  amountPaid: number;
  paymentStatus: 'Paid' | 'Partial Credit' | 'Unpaid / Full Credit';
  date: string; // ISO date string
  paymentsHistory?: PaymentRecord[];
}

export type UserRole = 'owner' | 'admin' | 'public' | null;

export interface CurrentUser {
  role: UserRole;
  businessId?: string;
  username?: string;
  name?: string;
}
