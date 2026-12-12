import { Business, Product, Customer, SaleTransaction } from './types';

export const INITIAL_BUSINESSES: Business[] = [
  {
    id: 'biz_1',
    name: 'Shree Basaveshwar Kirana & General Stores',
    ownerName: 'Basavaraj Patil',
    category: 'Grocery/Provision',
    phone: '9845012345',
    address: 'Shop No. 4, Main Market, Navanagar, Bagalkot - 587102',
    gstNumber: '29ABCDE1234F1Z5',
    status: 'Active',
    createdAt: '2025-01-15T09:00:00.000Z',
    pin: '123'
  },
  {
    id: 'biz_2',
    name: 'Vidyagiri Tailors & Designer Alterations',
    ownerName: 'Mallamma Hiremath',
    category: 'Tailoring',
    phone: '9741289012',
    address: 'Near Engineering College Gate, Vidyagiri, Bagalkot - 587102',
    gstNumber: '29XYZAB5678G2Z1',
    status: 'Active',
    createdAt: '2025-02-01T10:30:00.000Z',
    pin: '123'
  },
  {
    id: 'biz_3',
    name: 'Navanagar Stationery & Xerox Hub',
    ownerName: 'Shivakumar Kulkarni',
    category: 'Stationery',
    phone: '9448134567',
    address: 'Opposite DC Office, Station Road, Bagalkot - 587101',
    gstNumber: '29LMNOP9012H3Z9',
    status: 'Active',
    createdAt: '2025-02-10T11:15:00.000Z',
    pin: '123'
  },
  {
    id: 'biz_4',
    name: 'Basaveshwar Medical & General Stores',
    ownerName: 'Dr. Veeranna Patil',
    category: 'Medical',
    phone: '9880112233',
    address: 'Station Road, Navanagar, Bagalkot - 587101',
    gstNumber: '29MEDIC4321K1Z3',
    status: 'Active',
    createdAt: '2025-02-15T08:00:00.000Z',
    pin: '123'
  },
  {
    id: 'biz_5',
    name: 'Bagalkot Two-Wheeler Repair & Spares',
    ownerName: 'Anand Bagalkot',
    category: 'Repair Shop',
    phone: '9900223344',
    address: 'Old Bus Stand Road, Bagalkot - 587101',
    gstNumber: '29REPAR9876R2Z8',
    status: 'Active',
    createdAt: '2025-02-20T10:00:00.000Z',
    pin: '123'
  },
  {
    id: 'biz_6',
    name: 'Navanagar Fresh Organic Vegetable Vendor',
    ownerName: 'Lakshmavva H.',
    category: 'Street Vendor',
    phone: '9449334455',
    address: 'Sector 10 Market, Navanagar, Bagalkot - 587102',
    status: 'Active',
    createdAt: '2025-03-01T07:30:00.000Z',
    pin: '123'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  // Biz 1: Kirana
  { id: 'p_101', businessId: 'biz_1', productId: 'PRD-101', name: 'Sona Masuri Rice (Bag 25kg)', category: 'Grains', unit: 'packet', unitPrice: 1250, stock: 18, lowStockThreshold: 5 },
  { id: 'p_102', businessId: 'biz_1', productId: 'PRD-102', name: 'Toor Dal (Premium)', category: 'Pulses', unit: 'kg', unitPrice: 140, stock: 4, lowStockThreshold: 10 },
  { id: 'p_103', businessId: 'biz_1', productId: 'PRD-103', name: 'Sunflower Cooking Oil (1L)', category: 'Oil', unit: 'litre', unitPrice: 135, stock: 25, lowStockThreshold: 8 },
  { id: 'p_104', businessId: 'biz_1', productId: 'PRD-104', name: 'Tata Salt (1kg)', category: 'Groceries', unit: 'packet', unitPrice: 28, stock: 3, lowStockThreshold: 10 },
  
  // Biz 2: Tailoring
  { id: 'p_201', businessId: 'biz_2', productId: 'PRD-201', name: 'Blouse Stitching (Standard)', category: 'Stitching Services', unit: 'service', unitPrice: 450, stock: 999, lowStockThreshold: 0 },
  { id: 'p_202', businessId: 'biz_2', productId: 'PRD-202', name: 'Designer Salwar Kameez', category: 'Stitching Services', unit: 'service', unitPrice: 1200, stock: 999, lowStockThreshold: 0 },

  // Biz 3: Stationery
  { id: 'p_301', businessId: 'biz_3', productId: 'PRD-301', name: 'Classmate Notebook 200 Pages', category: 'Notebooks', unit: 'pcs', unitPrice: 95, stock: 40, lowStockThreshold: 10 },
  { id: 'p_302', businessId: 'biz_3', productId: 'PRD-302', name: 'A4 Photocopy Paper (Ream 500 sheets)', category: 'Paper', unit: 'packet', unitPrice: 380, stock: 6, lowStockThreshold: 3 },

  // Biz 4: Medical
  { id: 'p_401', businessId: 'biz_4', productId: 'PRD-401', name: 'Paracetamol 650mg (Strip of 15)', category: 'Medicines', unit: 'packet', unitPrice: 35, stock: 50, lowStockThreshold: 10 },
  { id: 'p_402', businessId: 'biz_4', productId: 'PRD-402', name: 'Digital Blood Pressure Monitor', category: 'Equipment', unit: 'pcs', unitPrice: 1450, stock: 5, lowStockThreshold: 2 },

  // Biz 5: Repair
  { id: 'p_501', businessId: 'biz_5', productId: 'PRD-501', name: 'Engine Oil 4T (1L)', category: 'Spares', unit: 'litre', unitPrice: 380, stock: 15, lowStockThreshold: 4 },
  { id: 'p_502', businessId: 'biz_5', productId: 'PRD-502', name: 'Two-Wheeler Full Service', category: 'Labor Service', unit: 'service', unitPrice: 350, stock: 999, lowStockThreshold: 0 },

  // Biz 6: Street Vendor
  { id: 'p_601', businessId: 'biz_6', productId: 'PRD-601', name: 'Fresh Farm Tomatoes (1kg)', category: 'Vegetables', unit: 'kg', unitPrice: 30, stock: 20, lowStockThreshold: 5 },
  { id: 'p_602', businessId: 'biz_6', productId: 'PRD-602', name: 'Fresh Green Onions (1kg)', category: 'Vegetables', unit: 'kg', unitPrice: 40, stock: 12, lowStockThreshold: 4 }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'c_101', businessId: 'biz_1', name: 'Ramesh G. Bagalkot', phone: '9880123456', address: 'Sector 38, Navanagar', notes: 'Regular monthly credit customer', createdAt: '2025-01-20T10:00:00.000Z' },
  { id: 'c_102', businessId: 'biz_1', name: 'Dr. Suresh Joshi', phone: '9448987654', address: 'Near Basaveshwar Circle', notes: 'Pays every 15 days', createdAt: '2025-01-22T14:30:00.000Z' },
  { id: 'c_201', businessId: 'biz_2', name: 'Priyanka Desai', phone: '9900112233', address: 'Vidyagiri Staff Quarters', notes: 'Prefers designer embroidery', createdAt: '2025-02-02T11:00:00.000Z' },
  { id: 'c_301', businessId: 'biz_3', name: 'Basavaraj College Students Assn', phone: '9448011223', address: 'Vidyagiri Campus', notes: 'Bulk stationery buyer', createdAt: '2025-02-15T12:00:00.000Z' }
];

export const INITIAL_SALES: SaleTransaction[] = [
  {
    id: 's_1',
    businessId: 'biz_1',
    recordId: 'REC-2026-0001',
    customerId: 'c_101',
    customerName: 'Ramesh G. Bagalkot',
    items: [
      { productId: 'p_101', productName: 'Sona Masuri Rice (Bag 25kg)', quantity: 1, unitPrice: 1250, total: 1250 },
      { productId: 'p_103', productName: 'Sunflower Cooking Oil (1L)', quantity: 2, unitPrice: 135, total: 270 }
    ],
    totalAmount: 1520,
    amountPaid: 1000,
    paymentStatus: 'Partial Credit',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    paymentsHistory: [
      { id: 'ph_1', date: new Date(Date.now() - 86400000 * 2).toISOString(), amount: 1000, notes: 'Initial UPI payment' }
    ]
  }
];
