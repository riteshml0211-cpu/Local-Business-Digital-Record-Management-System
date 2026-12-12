import { supabase } from '../supabaseClient';
import { INITIAL_BUSINESSES, INITIAL_PRODUCTS, INITIAL_CUSTOMERS, INITIAL_SALES } from '../initialData';
import { Business, Product, Customer, SaleTransaction } from '../types';

export const DEMO_OWNER_PHONE = '9876543210';
export const DEMO_ADMIN_PHONE = '9999999999';

export async function fetchSupabaseDataWithFallback() {
  try {
    const { data: bizData, error: bizErr } = await supabase.from('businesses').select('*');
    if (bizErr || !bizData || bizData.length === 0) {
      throw new Error(bizErr?.message || 'No businesses found or RLS restricted');
    }

    const { data: prodData } = await supabase.from('products').select('*');
    const { data: custData } = await supabase.from('customers').select('*');
    const { data: salesData } = await supabase.from('sales').select('*').order('sale_date', { ascending: false });
    const { data: itemsData } = await supabase.from('sale_items').select('*');

    const mappedBiz: Business[] = bizData.map((b: any) => ({
      id: b.id,
      role: b.role || 'owner',
      name: b.business_name || b.name,
      ownerName: b.owner_name,
      category: b.category,
      phone: b.phone,
      pin: b.password || '1234',
      address: b.locality || b.address,
      gstNumber: b.udyam_gst || b.gstNumber,
      status: b.status || 'Active',
      createdAt: b.created_at || new Date().toISOString()
    }));

    const mappedProd: Product[] = (prodData || []).map((p: any) => ({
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

    const mappedCust: Customer[] = (custData || []).map((c: any) => ({
      id: c.id,
      businessId: c.business_id,
      name: c.name,
      phone: c.phone,
      address: c.address,
      notes: c.notes || '',
      createdAt: c.created_at || new Date().toISOString()
    }));

    const mappedSales: SaleTransaction[] = (salesData || []).map((s: any) => {
      const sItems = (itemsData || [])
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
  } catch (err) {
    console.warn('Supabase fetch failed or restricted by RLS (42501). Using local demo fallback:', err);
    return {
      businesses: INITIAL_BUSINESSES,
      products: INITIAL_PRODUCTS,
      customers: INITIAL_CUSTOMERS,
      sales: INITIAL_SALES,
      isFallback: true
    };
  }
}
