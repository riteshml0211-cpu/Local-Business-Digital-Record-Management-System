import { supabase } from '../supabaseClient';
import { INITIAL_BUSINESSES, INITIAL_PRODUCTS, INITIAL_CUSTOMERS, INITIAL_SALES } from '../initialData';
import { Business, Product, Customer, SaleTransaction } from '../types';

export const DEMO_OWNER_PHONE = '9845012345';
export const DEMO_ADMIN_PHONE = '9999999999';

export async function fetchSupabaseDataWithFallback() {
  try {
    const { data: bizData, error: bizErr } = await supabase.from('businesses').select('*');
    if (bizErr || !bizData || bizData.length === 0) {
      // If tables are empty, try inserting initial demo businesses
      try {
        await supabase.from('businesses').insert([
          { id: 'biz_1', role: 'owner', business_name: 'Shree Basaveshwar Kirana & General Stores', owner_name: 'Basavaraj Patil', category: 'Grocery/Provision', phone: '9845012345', password: '123', locality: 'Navanagar, Bagalkot', udyam_gst: '29ABCDE1234F1Z5', status: 'Active' },
          { id: 'biz_2', role: 'owner', business_name: 'Vidyagiri Tailors & Designer Alterations', owner_name: 'Mallamma Hiremath', category: 'Tailoring', phone: '9741289012', password: '123', locality: 'Vidyagiri, Bagalkot', udyam_gst: '29XYZAB5678G2Z1', status: 'Active' },
          { id: 'biz_3', role: 'owner', business_name: 'Navanagar Stationery & Xerox Hub', owner_name: 'Shivakumar Kulkarni', category: 'Stationery', phone: '9448134567', password: '123', locality: 'Station Road, Bagalkot', udyam_gst: '29LMNOP9012H3Z9', status: 'Active' },
          { id: 'biz_4', role: 'owner', business_name: 'Basaveshwar Medical & General Stores', owner_name: 'Dr. Veeranna Patil', category: 'Medical', phone: '9880112233', password: '123', locality: 'Station Road, Bagalkot', udyam_gst: '29MEDIC4321K1Z3', status: 'Active' },
          { id: 'biz_5', role: 'owner', business_name: 'Bagalkot Two-Wheeler Repair & Spares', owner_name: 'Anand Bagalkot', category: 'Repair Shop', phone: '9900223344', password: '123', locality: 'Old Bus Stand, Bagalkot', udyam_gst: '29REPAR9876R2Z8', status: 'Active' },
          { id: 'biz_6', role: 'owner', business_name: 'Navanagar Fresh Organic Vegetable Vendor', owner_name: 'Lakshmavva H.', category: 'Street Vendor', phone: '9449334455', password: '123', locality: 'Sector 10, Bagalkot', udyam_gst: '', status: 'Active' },
          { id: 'admin_1', role: 'admin', business_name: 'Bagalkot District Administration', owner_name: 'District Administrator', category: 'Other', phone: '9999999999', password: 'admin123', locality: 'DC Office Compound, Bagalkot', udyam_gst: '', status: 'Active' }
        ]);

        await supabase.from('products').insert([
          { id: 'p_101', business_id: 'biz_1', name: 'Sona Masuri Rice (Bag 25kg)', category: 'Grains', unit: 'packet', price: 1250, stock: 18, low_stock_threshold: 5 },
          { id: 'p_102', business_id: 'biz_1', name: 'Toor Dal (Premium)', category: 'Pulses', unit: 'kg', price: 140, stock: 4, low_stock_threshold: 10 },
          { id: 'p_201', business_id: 'biz_2', name: 'Blouse Stitching (Standard)', category: 'Stitching Services', unit: 'service', price: 450, stock: 999, low_stock_threshold: 0 },
          { id: 'p_301', business_id: 'biz_3', name: 'Classmate Notebook 200 Pages', category: 'Notebooks', unit: 'pcs', price: 95, stock: 40, low_stock_threshold: 10 },
          { id: 'p_401', business_id: 'biz_4', name: 'Paracetamol 650mg', category: 'Medicines', unit: 'packet', price: 35, stock: 50, low_stock_threshold: 10 },
          { id: 'p_501', business_id: 'biz_5', name: 'Engine Oil 4T (1L)', category: 'Spares', unit: 'litre', price: 380, stock: 15, low_stock_threshold: 4 }
        ]);

        await supabase.from('customers').insert([
          { id: 'c_101', business_id: 'biz_1', name: 'Ramesh G. Bagalkot', phone: '9880123456', address: 'Sector 38, Navanagar', notes: 'Regular monthly credit customer' },
          { id: 'c_102', business_id: 'biz_1', name: 'Dr. Suresh Joshi', phone: '9448987654', address: 'Near Basaveshwar Circle', notes: 'Pays every 15 days' }
        ]);
      } catch (seedErr) {
        console.warn('Supabase auto-seed warning (tables might need to be created in SQL editor):', seedErr);
      }

      // Re-fetch after seeding
      const { data: refetchedBiz } = await supabase.from('businesses').select('*');
      if (refetchedBiz && refetchedBiz.length > 0) {
        return parseSupabaseResponse(refetchedBiz || []);
      }

      throw new Error(bizErr?.message || 'No businesses found');
    }

    const { data: prodData } = await supabase.from('products').select('*');
    const { data: custData } = await supabase.from('customers').select('*');
    const { data: salesData } = await supabase.from('sales').select('*').order('sale_date', { ascending: false });
    const { data: itemsData } = await supabase.from('sale_items').select('*');

    return parseSupabaseResponse(bizData || [], prodData || [], custData || [], salesData || [], itemsData || []);
  } catch (err) {
    console.warn('Supabase fetch fallback to local initial data:', err);
    return {
      businesses: INITIAL_BUSINESSES,
      products: INITIAL_PRODUCTS,
      customers: INITIAL_CUSTOMERS,
      sales: INITIAL_SALES,
      isFallback: true
    };
  }
}

function parseSupabaseResponse(bizData: any[], prodData: any[] = [], custData: any[] = [], salesData: any[] = [], itemsData: any[] = []) {
  const mappedBiz: Business[] = bizData.map((b: any) => ({
    id: b.id,
    role: b.role || 'owner',
    name: b.business_name || b.name,
    ownerName: b.owner_name,
    category: b.category,
    phone: b.phone,
    pin: b.password || '123',
    address: b.locality || b.address,
    gstNumber: b.udyam_gst || b.gstNumber,
    status: b.status || 'Active',
    createdAt: b.created_at || new Date().toISOString()
  }));

  const mappedProd: Product[] = prodData.map((p: any) => ({
    id: p.id,
    businessId: p.business_id,
    productId: p.id,
    name: p.name,
    category: p.category,
    unit: p.unit,
    unitPrice: p.price || p.unitPrice || 0,
    stock: p.stock ?? 10,
    lowStockThreshold: p.low_stock_threshold ?? 5
  }));

  const mappedCust: Customer[] = custData.map((c: any) => ({
    id: c.id,
    businessId: c.business_id,
    name: c.name,
    phone: c.phone,
    address: c.address,
    notes: c.notes || '',
    createdAt: c.created_at || new Date().toISOString()
  }));

  const mappedSales: SaleTransaction[] = salesData.map((s: any) => {
    const sItems = itemsData
      .filter((i: any) => i.sale_id === s.id)
      .map((i: any) => ({
        productId: i.product_id,
        productName: i.product_name,
        quantity: i.quantity,
        unitPrice: i.unit_price,
        total: i.subtotal
      }));

    return {
      id: s.id,
      businessId: s.business_id,
      recordId: s.record_id,
      customerId: s.customer_id,
      customerName: s.customer_name,
      items: sItems.length > 0 ? sItems : [
        { productId: 'p_101', productName: 'General Item', quantity: 1, unitPrice: s.total_amount, total: s.total_amount }
      ],
      totalAmount: s.total_amount,
      amountPaid: s.amount_paid,
      paymentStatus: s.payment_status,
      date: s.sale_date,
      paymentsHistory: [
        {
          id: `ph_${s.id}`,
          date: s.sale_date,
          amount: s.amount_paid,
          notes: s.payment_status === 'Paid' ? 'Paid in full' : 'Initial payment'
        }
      ]
    };
  });

  return {
    businesses: mappedBiz,
    products: mappedProd.length > 0 ? mappedProd : INITIAL_PRODUCTS,
    customers: mappedCust.length > 0 ? mappedCust : INITIAL_CUSTOMERS,
    sales: mappedSales.length > 0 ? mappedSales : INITIAL_SALES,
    isFallback: false
  };
}
