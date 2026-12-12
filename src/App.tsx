import React, { useState, useEffect } from 'react';
import { CurrentUser, Business, Product, Customer, SaleTransaction } from './types';
import { supabase } from './supabaseClient';
import { fetchSupabaseDataWithFallback } from './services/supabaseService';
import { INITIAL_BUSINESSES, INITIAL_PRODUCTS, INITIAL_CUSTOMERS, INITIAL_SALES } from './initialData';
import { Navbar } from './components/Navbar';
import { LoginScreen } from './components/LoginScreen';
import { PublicDirectory } from './components/PublicDirectory';
import { AdminDashboard } from './components/AdminDashboard';
import { OwnerDashboard } from './components/OwnerDashboard';
import { ReceiptModal } from './components/ReceiptModal';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const [isOfflineFallback, setIsOfflineFallback] = useState<boolean>(false);
  const [preSelectedOwnerPhone, setPreSelectedOwnerPhone] = useState<string>('');

  const [currentUser, setCurrentUser] = useState<CurrentUser>(() => {
    const saved = localStorage.getItem('bagalkot_current_user');
    return saved ? JSON.parse(saved) : { role: null };
  });

  const [activeTab, setActiveTab] = useState<string>('overview');

  const [businesses, setBusinesses] = useState<Business[]>(() => {
    const saved = localStorage.getItem('bagalkot_businesses');
    return saved ? JSON.parse(saved) : INITIAL_BUSINESSES;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('bagalkot_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('bagalkot_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [sales, setSales] = useState<SaleTransaction[]>(() => {
    const saved = localStorage.getItem('bagalkot_sales');
    return saved ? JSON.parse(saved) : INITIAL_SALES;
  });

  const [receiptSale, setReceiptSale] = useState<SaleTransaction | null>(null);

  // Load data from Supabase with fallback
  const loadData = async () => {
    setLoading(true);
    const result = await fetchSupabaseDataWithFallback();
    setBusinesses(result.businesses);
    setProducts(result.products);
    setCustomers(result.customers);
    setSales(result.sales);
    setIsOfflineFallback(result.isFallback);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // History state synchronization
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state) {
        if (event.state.currentUser !== undefined) {
          setCurrentUser(event.state.currentUser);
        }
        if (event.state.activeTab !== undefined) {
          setActiveTab(event.state.activeTab);
        }
        if (event.state.receiptSale !== undefined) {
          setReceiptSale(event.state.receiptSale);
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateWithHistory = (newRoleUser: CurrentUser, newTab = 'overview', newReceipt: SaleTransaction | null = null, replace = false) => {
    setCurrentUser(newRoleUser);
    setActiveTab(newTab);
    setReceiptSale(newReceipt);

    const stateObj = { currentUser: newRoleUser, activeTab: newTab, receiptSale: newReceipt };
    let hash = '#home';
    if (newRoleUser.role === 'public') hash = '#public';
    else if (newRoleUser.role === 'admin') hash = '#admin';
    else if (newRoleUser.role === 'owner') hash = `#owner/${newTab}`;

    if (replace) {
      window.history.replaceState(stateObj, '', hash);
    } else {
      window.history.pushState(stateObj, '', hash);
    }
  };

  // Sync state to localStorage for offline reliability
  useEffect(() => {
    localStorage.setItem('bagalkot_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    if (businesses.length > 0) localStorage.setItem('bagalkot_businesses', JSON.stringify(businesses));
  }, [businesses]);

  useEffect(() => {
    if (products.length > 0) localStorage.setItem('bagalkot_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (customers.length > 0) localStorage.setItem('bagalkot_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    if (sales.length > 0) localStorage.setItem('bagalkot_sales', JSON.stringify(sales));
  }, [sales]);

  const handleResetData = async () => {
    localStorage.clear();
    setBusinesses(INITIAL_BUSINESSES);
    setProducts(INITIAL_PRODUCTS);
    setCustomers(INITIAL_CUSTOMERS);
    setSales(INITIAL_SALES);
    navigateWithHistory({ role: null }, 'overview', null);
    setPreSelectedOwnerPhone('');
    alert('Application data reset successfully.');
  };

  // Business CRUD
  const handleAddBusiness = async (newBizData: Omit<Business, 'id' | 'createdAt'>) => {
    const newId = `biz_${Date.now()}`;
    const newBiz: Business = {
      ...newBizData,
      id: newId,
      createdAt: new Date().toISOString()
    };

    setBusinesses(prev => [newBiz, ...prev]);

    const { error } = await supabase.from('businesses').insert([{
      id: newId,
      role: 'owner',
      business_name: newBizData.name,
      owner_name: newBizData.ownerName,
      category: newBizData.category,
      phone: newBizData.phone,
      password: newBizData.pin || '1234',
      locality: newBizData.address,
      udyam_gst: newBizData.gstNumber || '',
      status: newBizData.status
    }]);

    if (error) {
      console.error('Supabase business insert error:', error);
      alert('Supabase registration error: ' + JSON.stringify(error, null, 2));
    }

    return newBiz;
  };

  const handleUpdateBusiness = async (updated: Business) => {
    setBusinesses(prev => prev.map(b => b.id === updated.id ? updated : b));
    const { error } = await supabase.from('businesses').update({
      business_name: updated.name,
      owner_name: updated.ownerName,
      category: updated.category,
      phone: updated.phone,
      password: updated.pin,
      locality: updated.address,
      udyam_gst: updated.gstNumber || '',
      status: updated.status
    }).eq('id', updated.id);

    if (error) {
      console.error('Supabase business update error:', error);
    }
  };

  const handleDeleteBusiness = async (id: string) => {
    setBusinesses(prev => prev.filter(b => b.id !== id));
    const { error } = await supabase.from('businesses').delete().eq('id', id);
    if (error) {
      console.error('Supabase business delete error:', error);
    }
  };

  // Product CRUD
  const handleAddProduct = async (prodData: Omit<Product, 'id'>) => {
    const newProd: Product = {
      ...prodData,
      id: `p_${Date.now()}`
    };
    setProducts(prev => [newProd, ...prev]);
    const { error } = await supabase.from('products').insert([{
      id: newProd.id,
      business_id: newProd.businessId,
      name: newProd.name,
      category: newProd.category,
      unit: newProd.unit,
      price: newProd.unitPrice,
      stock: newProd.stock,
      low_stock_threshold: newProd.lowStockThreshold
    }]);
    if (error) console.error('Supabase product insert error:', error);
  };

  const handleUpdateProduct = async (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    const { error } = await supabase.from('products').update({
      name: updated.name,
      category: updated.category,
      unit: updated.unit,
      price: updated.unitPrice,
      stock: updated.stock,
      low_stock_threshold: updated.lowStockThreshold
    }).eq('id', updated.id);
    if (error) console.error('Supabase product update error:', error);
  };

  const handleDeleteProduct = async (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) console.error('Supabase product delete error:', error);
  };

  // Customer CRUD
  const handleAddCustomer = async (custData: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCust: Customer = {
      ...custData,
      id: `c_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setCustomers(prev => [newCust, ...prev]);
    const { error } = await supabase.from('customers').insert([{
      id: newCust.id,
      business_id: newCust.businessId,
      name: newCust.name,
      phone: newCust.phone,
      address: newCust.address,
      notes: newCust.notes
    }]);
    if (error) console.error('Supabase customer insert error:', error);
  };

  const handleUpdateCustomer = async (updated: Customer) => {
    setCustomers(prev => prev.map(c => c.id === updated.id ? updated : c));
    const { error } = await supabase.from('customers').update({
      name: updated.name,
      phone: updated.phone,
      address: updated.address,
      notes: updated.notes
    }).eq('id', updated.id);
    if (error) console.error('Supabase customer update error:', error);
  };

  const handleDeleteCustomer = async (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
    const { error } = await supabase.from('customers').delete().eq('id', id);
    if (error) console.error('Supabase customer delete error:', error);
  };

  // Sales & Stock
  const handleAddSale = (saleData: Omit<SaleTransaction, 'id' | 'recordId' | 'date'>): SaleTransaction => {
    const saleId = `s_${Date.now()}`;
    const bizSales = sales.filter(s => s.businessId === saleData.businessId);
    const recordId = `REC-2026-${String(bizSales.length + 1).padStart(4, '0')}`;
    const saleDate = new Date().toISOString();
    const balanceDue = saleData.totalAmount - saleData.amountPaid;

    const newSaleTx: SaleTransaction = {
      ...saleData,
      id: saleId,
      recordId,
      date: saleDate,
      paymentsHistory: [
        {
          id: `ph_${saleId}`,
          date: saleDate,
          amount: saleData.amountPaid,
          notes: saleData.paymentStatus === 'Paid' ? 'Paid in full' : 'Initial part payment'
        }
      ]
    };

    setSales(prev => [newSaleTx, ...prev]);

    setProducts(prev => prev.map(p => {
      if (p.businessId === saleData.businessId) {
        const soldItem = saleData.items.find(i => i.productId === p.id);
        if (soldItem && p.unit !== 'service') {
          return { ...p, stock: Math.max(0, p.stock - soldItem.quantity) };
        }
      }
      return p;
    }));

    (async () => {
      try {
        const { error: saleErr } = await supabase.from('sales').insert([{
          id: saleId,
          record_id: recordId,
          business_id: saleData.businessId,
          customer_id: saleData.customerId,
          customer_name: saleData.customerName,
          total_amount: saleData.totalAmount,
          amount_paid: saleData.amountPaid,
          balance_due: balanceDue,
          payment_status: saleData.paymentStatus,
          sale_date: saleDate
        }]);
        if (saleErr) console.error('Supabase sale insert error:', saleErr);

        for (const item of saleData.items) {
          const { error: itemErr } = await supabase.from('sale_items').insert([{
            id: `si_${Date.now()}_${Math.random()}`,
            sale_id: saleId,
            product_id: item.productId,
            product_name: item.productName,
            quantity: item.quantity,
            unit_price: item.unitPrice,
            subtotal: item.total
          }]);
          if (itemErr) console.error('Supabase sale_item insert error:', itemErr);
        }
      } catch (err) {
        console.warn('Supabase sale background insert exception:', err);
      }
    })();

    return newSaleTx;
  };

  const handleUpdateSale = async (updated: SaleTransaction) => {
    setSales(prev => prev.map(s => s.id === updated.id ? updated : s));
    const balanceDue = updated.totalAmount - updated.amountPaid;
    const { error } = await supabase.from('sales').update({
      amount_paid: updated.amountPaid,
      balance_due: balanceDue,
      payment_status: updated.paymentStatus
    }).eq('id', updated.id);
    if (error) console.error('Supabase sale update error:', error);
  };

  const activeBusiness = businesses.find(b => b.id === currentUser.businessId);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-emerald-500 selection:text-white">
      <Navbar
        currentUser={currentUser}
        businesses={businesses}
        onSwitchRole={(u) => {
          setPreSelectedOwnerPhone('');
          navigateWithHistory(u, 'overview', null);
        }}
        onResetData={handleResetData}
      />

      {loading ? (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center bg-slate-950 text-slate-300">
          <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mb-3" />
          <p className="text-sm font-medium">Loading Bagalkot Digital Ledger...</p>
        </div>
      ) : (
        <>
          {currentUser.role === null && (
            <LoginScreen
              businesses={businesses}
              onLogin={(u) => navigateWithHistory(u, 'overview', null)}
              onRegisterBusiness={handleAddBusiness}
              preSelectedPhone={preSelectedOwnerPhone}
            />
          )}

          {currentUser.role === 'public' && (
            <PublicDirectory
              businesses={businesses}
              onBackToHome={() => navigateWithHistory({ role: null }, 'overview', null)}
              onSelectBusinessAsOwner={(bizId) => {
                const biz = businesses.find(b => b.id === bizId);
                if (biz) {
                  setPreSelectedOwnerPhone(biz.phone);
                  navigateWithHistory({ role: null }, 'overview', null);
                }
              }}
            />
          )}

          {currentUser.role === 'admin' && (
            <AdminDashboard
              businesses={businesses}
              onBackToHome={() => navigateWithHistory({ role: null }, 'overview', null)}
              onAddBusiness={handleAddBusiness}
              onUpdateBusiness={handleUpdateBusiness}
              onDeleteBusiness={handleDeleteBusiness}
            />
          )}

          {currentUser.role === 'owner' && (
            <OwnerDashboard
              currentUser={currentUser}
              businesses={businesses}
              products={products}
              customers={customers}
              sales={sales}
              activeTab={activeTab}
              onChangeTab={(tab) => navigateWithHistory(currentUser, tab, receiptSale)}
              onUpdateBusiness={handleUpdateBusiness}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onAddCustomer={handleAddCustomer}
              onUpdateCustomer={handleUpdateCustomer}
              onDeleteCustomer={handleDeleteCustomer}
              onAddSale={handleAddSale}
              onUpdateSale={handleUpdateSale}
              onViewReceipt={(sale) => {
                setReceiptSale(sale);
                navigateWithHistory(currentUser, activeTab, sale);
              }}
              onSwitchRole={(u) => {
                setPreSelectedOwnerPhone('');
                navigateWithHistory(u, 'overview', null);
              }}
            />
          )}
        </>
      )}

      {/* Digital Receipt Modal */}
      {receiptSale && activeBusiness && (
        <ReceiptModal
          business={activeBusiness}
          sale={receiptSale}
          onClose={() => {
            setReceiptSale(null);
            navigateWithHistory(currentUser, activeTab, null);
          }}
        />
      )}
    </div>
  );
}
