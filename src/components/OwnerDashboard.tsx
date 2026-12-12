import React, { useState } from 'react';
import { LayoutDashboard, ShoppingCart, ShoppingBag, Users, CreditCard, FileText, Store, LogOut, Menu, X, ArrowLeft } from 'lucide-react';
import { Business, Product, Customer, SaleTransaction, CurrentUser } from '../types';
import { OverviewTab } from './owner/OverviewTab';
import { ProfileTab } from './owner/ProfileTab';
import { InventoryTab } from './owner/InventoryTab';
import { CustomersTab } from './owner/CustomersTab';
import { SalesTab } from './owner/SalesTab';
import { UdhaarTab } from './owner/UdhaarTab';
import { ReportsTab } from './owner/ReportsTab';

interface OwnerDashboardProps {
  currentUser: CurrentUser;
  businesses: Business[];
  products: Product[];
  customers: Customer[];
  sales: SaleTransaction[];
  activeTab: string;
  onChangeTab: (tab: string) => void;
  onUpdateBusiness: (b: Business) => void;
  onAddProduct: (p: Omit<Product, 'id'>) => void;
  onUpdateProduct: (p: Product) => void;
  onDeleteProduct: (id: string) => void;
  onAddCustomer: (c: Omit<Customer, 'id' | 'createdAt'>) => void;
  onUpdateCustomer: (c: Customer) => void;
  onDeleteCustomer: (id: string) => void;
  onAddSale: (s: Omit<SaleTransaction, 'id' | 'recordId' | 'date'>) => SaleTransaction;
  onUpdateSale: (s: SaleTransaction) => void;
  onViewReceipt: (sale: SaleTransaction) => void;
  onSwitchRole: (user: CurrentUser) => void;
}

export const OwnerDashboard: React.FC<OwnerDashboardProps> = ({
  currentUser,
  businesses,
  products,
  customers,
  sales,
  activeTab,
  onChangeTab,
  onUpdateBusiness,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
  onAddSale,
  onUpdateSale,
  onViewReceipt,
  onSwitchRole
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filter products, customers, sales for current business
  const businessId = currentUser.businessId || businesses[0]?.id || 'biz_1';
  const currentBusiness = businesses.find(b => b.id === businessId) || businesses[0];

  const bizProducts = products.filter(p => p.businessId === currentBusiness.id);
  const bizCustomers = customers.filter(c => c.businessId === currentBusiness.id);
  const bizSales = sales.filter(s => s.businessId === currentBusiness.id);

  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'sales', label: 'Sales & POS Invoicing', icon: ShoppingCart },
    { id: 'inventory', label: 'Product & Stock', icon: ShoppingBag },
    { id: 'customers', label: 'Customer Directory', icon: Users },
    { id: 'udhaar', label: 'Pending Udhaar Tracker', icon: CreditCard },
    { id: 'reports', label: 'Search & Reports', icon: FileText },
    { id: 'profile', label: 'Business Profile', icon: Store }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      
      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 p-4 shrink-0">
        <div className="mb-6 px-3 py-2 bg-slate-800/80 rounded-xl border border-slate-700/60">
          <div className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">Active Shop</div>
          <div className="font-bold text-white text-sm truncate mt-0.5">{currentBusiness.name}</div>
          <div className="text-xs text-slate-400">{currentBusiness.category}</div>
        </div>

        <nav className="space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${isActive ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-slate-800">
          <button
            onClick={() => onSwitchRole({ role: null })}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-900/50 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Switch / Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Navigation bar */}
      <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between sticky top-16 z-40">
        <div className="flex items-center gap-2 truncate">
          {activeTab !== 'overview' && (
            <button
              onClick={() => onChangeTab('overview')}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
              title="Back to Overview"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div className="truncate">
            <div className="text-[10px] text-emerald-400 font-semibold uppercase">Active Shop</div>
            <div className="font-bold text-white text-sm truncate">{currentBusiness.name}</div>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 bg-slate-800 text-slate-200 rounded-lg"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 space-y-1 z-40 sticky top-28">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onChangeTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${isActive ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Content Viewport */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full">
        {activeTab !== 'overview' && (
          <div className="hidden md:flex items-center gap-2 mb-6">
            <button
              onClick={() => onChangeTab('overview')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-medium rounded-lg transition-colors shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>← Back to Overview</span>
            </button>
          </div>
        )}

        {activeTab === 'overview' && (
          <OverviewTab
            business={currentBusiness}
            products={bizProducts}
            customers={bizCustomers}
            sales={bizSales}
            onNavigateTab={onChangeTab}
            onOpenNewSale={() => onChangeTab('sales')}
            onOpenAddProduct={() => onChangeTab('inventory')}
            onOpenAddCustomer={() => onChangeTab('customers')}
            onViewReceipt={onViewReceipt}
            onSettleUdhaar={() => onChangeTab('udhaar')}
          />
        )}

        {activeTab === 'sales' && (
          <SalesTab
            business={currentBusiness}
            products={bizProducts}
            customers={bizCustomers}
            sales={bizSales}
            onAddSale={onAddSale}
            onViewReceipt={onViewReceipt}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryTab
            products={bizProducts}
            onAddProduct={onAddProduct}
            onUpdateProduct={onUpdateProduct}
            onDeleteProduct={onDeleteProduct}
          />
        )}

        {activeTab === 'customers' && (
          <CustomersTab
            customers={bizCustomers}
            sales={bizSales}
            onAddCustomer={onAddCustomer}
            onUpdateCustomer={onUpdateCustomer}
            onDeleteCustomer={onDeleteCustomer}
          />
        )}

        {activeTab === 'udhaar' && (
          <UdhaarTab
            business={currentBusiness}
            sales={bizSales}
            onUpdateSale={onUpdateSale}
            onViewReceipt={onViewReceipt}
          />
        )}

        {activeTab === 'reports' && (
          <ReportsTab
            business={currentBusiness}
            sales={bizSales}
            onViewReceipt={onViewReceipt}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileTab
            business={currentBusiness}
            onUpdateBusiness={onUpdateBusiness}
          />
        )}
      </main>

    </div>
  );
};
