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
    pin: '1234'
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
    pin: '1234'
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
    pin: '1234'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  // Biz 1: Kirana
  { id: 'p_101', businessId: 'biz_1', productId: 'PRD-101', name: 'Sona Masuri Rice (Bag 25kg)', category: 'Grains', unit: 'packet', unitPrice: 1250, stock: 18, lowStockThreshold: 5 },
  { id: 'p_102', businessId: 'biz_1', productId: 'PRD-102', name: 'Toor Dal (Premium)', category: 'Pulses', unit: 'kg', unitPrice: 140, stock: 4, lowStockThreshold: 10 },
  { id: 'p_103', businessId: 'biz_1', productId: 'PRD-103', name: 'Sunflower Cooking Oil (1L)', category: 'Oil', unit: 'litre', unitPrice: 135, stock: 25, lowStockThreshold: 8 },
  { id: 'p_104', businessId: 'biz_1', productId: 'PRD-104', name: 'Tata Salt (1kg)', category: 'Groceries', unit: 'packet', unitPrice: 28, stock: 3, lowStockThreshold: 10 },
  { id: 'p_105', businessId: 'biz_1', productId: 'PRD-105', name: 'Byadagi Red Chilli Powder (500g)', category: 'Spices', unit: 'packet', unitPrice: 180, stock: 12, lowStockThreshold: 4 },
  { id: 'p_106', businessId: 'biz_1', productId: 'PRD-106', name: 'Amul Butter (500g)', category: 'Dairy', unit: 'packet', unitPrice: 275, stock: 2, lowStockThreshold: 5 },

  // Biz 2: Tailoring
  { id: 'p_201', businessId: 'biz_2', productId: 'PRD-201', name: 'Blouse Stitching (Standard)', category: 'Stitching Services', unit: 'service', unitPrice: 450, stock: 999, lowStockThreshold: 0 },
  { id: 'p_202', businessId: 'biz_2', productId: 'PRD-202', name: 'Designer Salwar Kameez', category: 'Stitching Services', unit: 'service', unitPrice: 1200, stock: 999, lowStockThreshold: 0 },
  { id: 'p_203', businessId: 'biz_2', productId: 'PRD-203', name: 'Pant Alteration & Hemming', category: 'Alteration', unit: 'service', unitPrice: 120, stock: 999, lowStockThreshold: 0 },
  { id: 'p_204', businessId: 'biz_2', productId: 'PRD-204', name: 'Pure Cotton Fabric (per meter)', category: 'Materials', unit: 'kg', unitPrice: 220, stock: 15, lowStockThreshold: 5 },

  // Biz 3: Stationery
  { id: 'p_301', businessId: 'biz_3', productId: 'PRD-301', name: 'Classmate Notebook 200 Pages', category: 'Notebooks', unit: 'pcs', unitPrice: 95, stock: 40, lowStockThreshold: 10 },
  { id: 'p_302', businessId: 'biz_3', productId: 'PRD-302', name: 'A4 Photocopy Paper (Ream 500 sheets)', category: 'Paper', unit: 'packet', unitPrice: 380, stock: 6, lowStockThreshold: 3 },
  { id: 'p_303', businessId: 'biz_3', productId: 'PRD-303', name: 'Black Gel Pen (Box of 10)', category: 'Writing', unit: 'box', unitPrice: 150, stock: 8, lowStockThreshold: 4 },
  { id: 'p_304', businessId: 'biz_3', productId: 'PRD-304', name: 'Color Printout (per page)', category: 'Services', unit: 'service', unitPrice: 15, stock: 999, lowStockThreshold: 0 }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  // Biz 1 Customers
  { id: 'c_101', businessId: 'biz_1', name: 'Ramesh G. Bagalkot', phone: '9880123456', address: 'Sector 38, Navanagar', notes: 'Regular monthly credit customer', createdAt: '2025-01-20T10:00:00.000Z' },
  { id: 'c_102', businessId: 'biz_1', name: 'Dr. Suresh Joshi', phone: '9448987654', address: 'Near Basaveshwar Circle', notes: 'Pays every 15 days', createdAt: '2025-01-22T14:30:00.000Z' },
  { id: 'c_103', businessId: 'biz_1', name: 'Smt. Gangamma Patil', phone: '9743512345', address: 'Old Town, Bagalkot', notes: 'Cash customer mostly', createdAt: '2025-02-05T09:15:00.000Z' },

  // Biz 2 Customers
  { id: 'c_201', businessId: 'biz_2', name: 'Priyanka Desai', phone: '9900112233', address: 'Vidyagiri Staff Quarters', notes: 'Prefers designer embroidery', createdAt: '2025-02-02T11:00:00.000Z' },
  { id: 'c_202', businessId: 'biz_2', name: 'Vinayak Pujar', phone: '9845678901', address: 'Navanagar Sec 22', notes: 'Uniform tailoring', createdAt: '2025-02-12T16:00:00.000Z' },

  // Biz 3 Customers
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
    date: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    paymentsHistory: [
      { id: 'ph_1', date: new Date(Date.now() - 86400000 * 2).toISOString(), amount: 1000, notes: 'Initial UPI payment' }
    ]
  },
  {
    id: 's_2',
    businessId: 'biz_1',
    recordId: 'REC-2026-0002',
    customerId: 'c_102',
    customerName: 'Dr. Suresh Joshi',
    items: [
      { productId: 'p_102', productName: 'Toor Dal (Premium)', quantity: 3, unitPrice: 140, total: 420 },
      { productId: 'p_105', productName: 'Byadagi Red Chilli Powder (500g)', quantity: 1, unitPrice: 180, total: 180 }
    ],
    totalAmount: 600,
    amountPaid: 0,
    paymentStatus: 'Unpaid / Full Credit',
    date: new Date(Date.now() - 86400000 * 1).toISOString(), // yesterday
    paymentsHistory: []
  },
  {
    id: 's_3',
    businessId: 'biz_1',
    recordId: 'REC-2026-0003',
    customerId: 'c_103',
    customerName: 'Smt. Gangamma Patil',
    items: [
      { productId: 'p_104', productName: 'Tata Salt (1kg)', quantity: 2, unitPrice: 28, total: 56 }
    ],
    totalAmount: 56,
    amountPaid: 56,
    paymentStatus: 'Paid',
    date: new Date().toISOString(),
    paymentsHistory: [
      { id: 'ph_2', date: new Date().toISOString(), amount: 56, notes: 'Cash paid in full' }
    ]
  },
  {
    id: 's_4',
    businessId: 'biz_2',
    recordId: 'REC-2026-0001',
    customerId: 'c_201',
    customerName: 'Priyanka Desai',
    items: [
      { productId: 'p_201', productName: 'Blouse Stitching (Standard)', quantity: 2, unitPrice: 450, total: 900 }
    ],
    totalAmount: 900,
    amountPaid: 900,
    paymentStatus: 'Paid',
    date: new Date().toISOString(),
    paymentsHistory: [
      { id: 'ph_3', date: new Date().toISOString(), amount: 900, notes: 'Paid via PhonePe' }
    ]
  },
  {
    id: 's_5',
    businessId: 'biz_3',
    recordId: 'REC-2026-0001',
    customerId: 'c_301',
    customerName: 'Basavaraj College Students Assn',
    items: [
      { productId: 'p_301', productName: 'Classmate Notebook 200 Pages', quantity: 10, unitPrice: 95, total: 950 },
      { productId: 'p_302', productName: 'A4 Photocopy Paper (Ream 500 sheets)', quantity: 2, unitPrice: 380, total: 760 }
    ],
    totalAmount: 1710,
    amountPaid: 1000,
    paymentStatus: 'Partial Credit',
    date: new Date().toISOString(),
    paymentsHistory: [
      { id: 'ph_4', date: new Date().toISOString(), amount: 1000, notes: 'Advance cash payment' }
    ]
  }
];
