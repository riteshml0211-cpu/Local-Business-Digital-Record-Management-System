import React, { useState } from 'react';
import { FileText, Calendar, Search, Printer, TrendingUp, DollarSign, CreditCard } from 'lucide-react';
import { SaleTransaction, Business } from '../../types';
import { formatINR, formatShortDate } from '../../utils/formatters';

interface ReportsTabProps {
  business: Business;
  sales: SaleTransaction[];
  onViewReceipt: (sale: SaleTransaction) => void;
}

export const ReportsTab: React.FC<ReportsTabProps> = ({ business, sales, onViewReceipt }) => {
  const [reportType, setReportType] = useState<'daily' | 'monthly' | 'search'>('daily');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState<string>(new Date().toISOString().slice(0, 7));
  const [searchQuery, setSearchQuery] = useState('');

  // Daily filter
  const dailySales = sales.filter(s => s.date.startsWith(selectedDate));
  const dailyCollected = dailySales.reduce((acc, s) => acc + s.amountPaid, 0);
  const dailyTotal = dailySales.reduce((acc, s) => acc + s.totalAmount, 0);
  const dailyCredit = dailyTotal - dailyCollected;

  // Monthly filter
  const monthlySales = sales.filter(s => s.date.startsWith(selectedMonth));
  const monthlyCollected = monthlySales.reduce((acc, s) => acc + s.amountPaid, 0);
  const monthlyTotal = monthlySales.reduce((acc, s) => acc + s.totalAmount, 0);
  const monthlyCredit = monthlyTotal - monthlyCollected;

  // Search filter
  const searchResults = sales.filter(s =>
    s.recordId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.items.some(i => i.productName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-emerald-400" />
            <span>Search & Summary Financial Reports</span>
          </h2>
          <p className="text-xs text-slate-400">Generate daily ledgers, monthly performance summaries, and export professional reports.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-2 border border-slate-700 shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Report Mode Tabs */}
      <div className="flex border-b border-slate-800 gap-2">
        <button
          onClick={() => setReportType('daily')}
          className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${reportType === 'daily' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          Daily Summary Report
        </button>
        <button
          onClick={() => setReportType('monthly')}
          className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${reportType === 'monthly' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          Monthly Summary Report
        </button>
        <button
          onClick={() => setReportType('search')}
          className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${reportType === 'search' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          Advanced Sales Search
        </button>
      </div>

      {/* DAILY REPORT VIEW */}
      {reportType === 'daily' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-4 shadow-md">
            <label className="text-xs font-medium text-slate-300">Select Date:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400 uppercase font-medium">Transactions Today</div>
              <div className="text-2xl font-bold text-white font-mono mt-1">{dailySales.length}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400 uppercase font-medium">Cash / UPI Collected</div>
              <div className="text-2xl font-bold text-emerald-400 font-mono mt-1">{formatINR(dailyCollected)}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400 uppercase font-medium">Credit Given Today</div>
              <div className="text-2xl font-bold text-amber-400 font-mono mt-1">{formatINR(dailyCredit)}</div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-slate-800 font-bold text-white text-sm">
              Itemized Sales for {selectedDate}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-800 text-slate-300 uppercase tracking-wider border-b border-slate-700">
                    <th className="py-3 px-4">Record ID</th>
                    <th className="py-3 px-4">Customer Name</th>
                    <th className="py-3 px-4">Items Sold</th>
                    <th className="py-3 px-4 text-right">Total</th>
                    <th className="py-3 px-4 text-right">Paid</th>
                    <th className="py-3 px-4 text-right">Bill</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {dailySales.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">No transactions on this date.</td>
                    </tr>
                  ) : (
                    dailySales.map(s => (
                      <tr key={s.id} className="hover:bg-slate-800/50">
                        <td className="py-3 px-4 font-mono font-bold text-emerald-400">{s.recordId}</td>
                        <td className="py-3 px-4 font-semibold text-white">{s.customerName}</td>
                        <td className="py-3 px-4 text-slate-300">{s.items.map(i => `${i.productName} (x${i.quantity})`).join(', ')}</td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatINR(s.totalAmount)}</td>
                        <td className="py-3 px-4 text-right font-mono text-emerald-400">{formatINR(s.amountPaid)}</td>
                        <td className="py-3 px-4 text-right">
                          <button onClick={() => onViewReceipt(s)} className="text-emerald-400 hover:underline">View Bill</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MONTHLY REPORT VIEW */}
      {reportType === 'monthly' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-4 shadow-md">
            <label className="text-xs font-medium text-slate-300">Select Month:</label>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400 uppercase font-medium">Total Monthly Revenue</div>
              <div className="text-2xl font-bold text-white font-mono mt-1">{formatINR(monthlyTotal)}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400 uppercase font-medium">Total Collected</div>
              <div className="text-2xl font-bold text-emerald-400 font-mono mt-1">{formatINR(monthlyCollected)}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="text-xs text-slate-400 uppercase font-medium">Total Pending Credit</div>
              <div className="text-2xl font-bold text-amber-400 font-mono mt-1">{formatINR(monthlyCredit)}</div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
            <h3 className="text-sm font-bold text-white mb-4">Monthly Transactions Ledger ({selectedMonth})</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-800 text-slate-300 uppercase tracking-wider border-b border-slate-700">
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Record ID</th>
                    <th className="py-3 px-4">Customer Name</th>
                    <th className="py-3 px-4 text-right">Total</th>
                    <th className="py-3 px-4 text-right">Paid</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {monthlySales.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">No transactions recorded in {selectedMonth}.</td>
                    </tr>
                  ) : (
                    monthlySales.map(s => (
                      <tr key={s.id} className="hover:bg-slate-800/50">
                        <td className="py-3 px-4 text-slate-300">{formatShortDate(s.date)}</td>
                        <td className="py-3 px-4 font-mono font-bold text-emerald-400">{s.recordId}</td>
                        <td className="py-3 px-4 font-semibold text-white">{s.customerName}</td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatINR(s.totalAmount)}</td>
                        <td className="py-3 px-4 text-right font-mono text-emerald-400">{formatINR(s.amountPaid)}</td>
                        <td className="py-3 px-4 text-right">
                          <span className={`px-2 py-0.5 rounded text-[11px] ${s.paymentStatus === 'Paid' ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'}`}>
                            {s.paymentStatus}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ADVANCED SEARCH VIEW */}
      {reportType === 'search' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across all sales records by ID, customer or product..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-800 text-slate-300 uppercase tracking-wider border-b border-slate-700">
                    <th className="py-3 px-4">Record ID & Date</th>
                    <th className="py-3 px-4">Customer Name</th>
                    <th className="py-3 px-4">Items</th>
                    <th className="py-3 px-4 text-right">Total</th>
                    <th className="py-3 px-4 text-right">Status</th>
                    <th className="py-3 px-4 text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {searchResults.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">No matching sales records found.</td>
                    </tr>
                  ) : (
                    searchResults.map(s => (
                      <tr key={s.id} className="hover:bg-slate-800/50">
                        <td className="py-3 px-4 font-mono">
                          <span className="font-bold text-emerald-400">{s.recordId}</span>
                          <div className="text-[10px] text-slate-400">{formatShortDate(s.date)}</div>
                        </td>
                        <td className="py-3 px-4 font-semibold text-white">{s.customerName}</td>
                        <td className="py-3 px-4 text-slate-300">{s.items.map(i => `${i.productName} (x${i.quantity})`).join(', ')}</td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-white">{formatINR(s.totalAmount)}</td>
                        <td className="py-3 px-4 text-right">
                          <span className={`px-2 py-0.5 rounded text-[11px] ${s.paymentStatus === 'Paid' ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'}`}>
                            {s.paymentStatus}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button onClick={() => onViewReceipt(s)} className="text-emerald-400 hover:underline">View Bill</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
