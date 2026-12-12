import React from 'react';
import { Store, ShoppingBag, Users, AlertTriangle, TrendingUp, DollarSign, Plus, ArrowRight, CreditCard, Clock } from 'lucide-react';
import { Business, Product, Customer, SaleTransaction } from '../../types';
import { formatINR, formatShortDate } from '../../utils/formatters';

interface OverviewTabProps {
  business: Business;
  products: Product[];
  customers: Customer[];
  sales: SaleTransaction[];
  onNavigateTab: (tab: string) => void;
  onOpenNewSale: () => void;
  onOpenAddProduct: () => void;
  onOpenAddCustomer: () => void;
  onViewReceipt: (sale: SaleTransaction) => void;
  onSettleUdhaar: (sale: SaleTransaction) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  business,
  products,
  customers,
  sales,
  onNavigateTab,
  onOpenNewSale,
  onOpenAddProduct,
  onOpenAddCustomer,
  onViewReceipt,
  onSettleUdhaar
}) => {
  // Calculations
  const todayStr = new Date().toISOString().split('T')[0];
  const currentMonthStr = new Date().toISOString().slice(0, 7); // YYYY-MM

  const todaysSales = sales
    .filter(s => s.date.startsWith(todayStr))
    .reduce((acc, s) => acc + s.amountPaid, 0); // or total amount collected today

  const monthlySales = sales
    .filter(s => s.date.startsWith(currentMonthStr))
    .reduce((acc, s) => acc + s.amountPaid, 0);

  // Total Pending Credit / Udhaar across all sales for this business
  const totalPendingUdhaar = sales.reduce((acc, s) => {
    const due = s.totalAmount - s.amountPaid;
    return acc + (due > 0 ? due : 0);
  }, 0);

  const totalProductsCount = products.length;

  // Low stock items (stock <= lowStockThreshold)
  const lowStockItems = products.filter(p => p.stock <= p.lowStockThreshold && p.unit !== 'service');

  // Top pending credit customers/sales
  const pendingSales = sales.filter(s => (s.totalAmount - s.amountPaid) > 0);

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-2xl p-6 sm:p-8 border border-slate-700/80 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-semibold mb-3">
            <Store className="w-3.5 h-3.5" />
            <span>{business.category} • Bagalkot</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Welcome back, {business.ownerName}
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            Managing <span className="text-emerald-400 font-semibold">{business.name}</span> at {business.address}.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenNewSale}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Record New Sale</span>
          </button>
          <button
            onClick={onOpenAddProduct}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 border border-slate-700"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>+ Add Product</span>
          </button>
          <button
            onClick={onOpenAddCustomer}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 border border-slate-700"
          >
            <Users className="w-4 h-4" />
            <span>+ Add Customer</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Today's Sales</span>
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white font-mono">{formatINR(todaysSales)}</div>
          <p className="text-[11px] text-slate-400 mt-1">Cash & UPI collected today</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Month's Revenue</span>
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white font-mono">{formatINR(monthlySales)}</div>
          <p className="text-[11px] text-slate-400 mt-1">Current calendar month</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Pending Udhaar</span>
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-amber-400 font-mono">{formatINR(totalPendingUdhaar)}</div>
          <p className="text-[11px] text-slate-400 mt-1">Total customer credit due</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Products Count</span>
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white font-mono">{totalProductsCount}</div>
          <p className="text-[11px] text-slate-400 mt-1">Items in active inventory</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Low-Stock Alerts</span>
            <div className="p-2 bg-red-500/10 text-red-400 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-red-400 font-mono">{lowStockItems.length}</div>
          <p className="text-[11px] text-slate-400 mt-1">Items below threshold</p>
        </div>

      </div>

      {/* Two Columns: Low Stock Alerts & Top Pending Credit */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Low Stock Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <span>Low-Stock Inventory Alerts</span>
              </h3>
              <button
                onClick={() => onNavigateTab('inventory')}
                className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-medium"
              >
                <span>View All Inventory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {lowStockItems.length === 0 ? (
              <div className="text-center py-10 bg-slate-800/40 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400">All product stock levels are healthy! No low stock items.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {lowStockItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-slate-800/70 rounded-xl border border-slate-700/60">
                    <div>
                      <div className="font-semibold text-white text-sm">{item.name}</div>
                      <div className="text-xs text-slate-400">Category: {item.category}</div>
                    </div>
                    <div className="text-right">
                      <span className="px-2.5 py-1 bg-red-950 text-red-400 border border-red-800 rounded-full text-xs font-bold font-mono">
                        {item.stock} {item.unit} left
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Top Pending Credit (Udhaar) Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-amber-400" />
                <span>Pending Customer Credit (Udhaar)</span>
              </h3>
              <button
                onClick={() => onNavigateTab('udhaar')}
                className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-medium"
              >
                <span>View All Udhaar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {pendingSales.length === 0 ? (
              <div className="text-center py-10 bg-slate-800/40 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400">No pending customer credits! All accounts are fully settled.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingSales.slice(0, 4).map(sale => {
                  const due = sale.totalAmount - sale.amountPaid;
                  return (
                    <div key={sale.id} className="flex items-center justify-between p-3 bg-slate-800/70 rounded-xl border border-slate-700/60">
                      <div>
                        <div className="font-semibold text-white text-sm">{sale.customerName}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-400" />
                          <span>{sale.recordId} · {formatShortDate(sale.date)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-xs font-bold text-amber-400 font-mono">{formatINR(due)}</div>
                          <div className="text-[10px] text-slate-400">Due</div>
                        </div>
                        <button
                          onClick={() => onSettleUdhaar(sale)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors"
                        >
                          Settle
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
