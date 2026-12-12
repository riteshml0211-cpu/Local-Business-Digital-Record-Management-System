import React, { useState } from 'react';
import { CreditCard, Search, DollarSign, CheckCircle, Clock, FileText } from 'lucide-react';
import { SaleTransaction, Business } from '../../types';
import { formatINR, formatShortDate } from '../../utils/formatters';

interface UdhaarTabProps {
  business: Business;
  sales: SaleTransaction[];
  onUpdateSale: (updated: SaleTransaction) => void;
  onViewReceipt: (sale: SaleTransaction) => void;
}

export const UdhaarTab: React.FC<UdhaarTabProps> = ({ business, sales, onUpdateSale, onViewReceipt }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [settleSale, setSettleSale] = useState<SaleTransaction | null>(null);
  const [repaymentAmount, setRepaymentAmount] = useState<number>(0);
  const [repaymentNote, setRepaymentNote] = useState('Cash repayment received');

  const pendingSales = sales.filter(s => {
    const due = s.totalAmount - s.amountPaid;
    const matchesSearch = s.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.recordId.toLowerCase().includes(searchTerm.toLowerCase());
    return due > 0 && matchesSearch;
  });

  const totalPendingUdhaar = pendingSales.reduce((acc, s) => acc + (s.totalAmount - s.amountPaid), 0);

  const handleOpenSettle = (sale: SaleTransaction) => {
    setSettleSale(sale);
    setRepaymentAmount(sale.totalAmount - sale.amountPaid);
    setRepaymentNote('Balance payment settled');
  };

  const handleSettleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settleSale) return;

    const due = settleSale.totalAmount - settleSale.amountPaid;
    if (repaymentAmount <= 0 || repaymentAmount > due) {
      alert(`Repayment amount must be between ₹ 1 and ₹ ${due}`);
      return;
    }

    const newAmountPaid = settleSale.amountPaid + repaymentAmount;
    const isFullyPaid = newAmountPaid >= settleSale.totalAmount;

    const updatedSale: SaleTransaction = {
      ...settleSale,
      amountPaid: newAmountPaid,
      paymentStatus: isFullyPaid ? 'Paid' : 'Partial Credit',
      paymentsHistory: [
        ...(settleSale.paymentsHistory || []),
        {
          id: `ph_${Date.now()}`,
          date: new Date().toISOString(),
          amount: repaymentAmount,
          notes: repaymentNote.trim() || 'Repayment'
        }
      ]
    };

    onUpdateSale(updatedSale);
    setSettleSale(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Total Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full text-xs font-semibold mb-2">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Credit & Udhaar Recovery</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Pending Customer Payments Tracker
          </h2>
          <p className="text-slate-300 text-xs mt-1">
            Track and settle outstanding customer credit balances in real time.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-amber-500/40 rounded-xl p-4 text-center shrink-0">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Pending Udhaar</div>
          <div className="text-2xl font-bold text-amber-400 font-mono mt-1">{formatINR(totalPendingUdhaar)}</div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search pending dues by customer name or record ID..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Pending Sales Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800 text-slate-300 text-xs font-semibold uppercase tracking-wider border-b border-slate-700">
                <th className="py-3 px-4">Record ID & Date</th>
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4 text-right">Total Amount</th>
                <th className="py-3 px-4 text-right">Already Paid</th>
                <th className="py-3 px-4 text-right">Balance Due</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {pendingSales.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                    <p className="text-base font-semibold text-slate-300">Fantastic! No pending customer credit.</p>
                    <p className="text-xs text-slate-500 mt-1">All accounts are fully paid and settled.</p>
                  </td>
                </tr>
              ) : (
                pendingSales.map((sale) => {
                  const due = sale.totalAmount - sale.amountPaid;
                  return (
                    <tr key={sale.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono">
                        <div className="font-bold text-amber-400">{sale.recordId}</div>
                        <div className="text-[11px] text-slate-400">{formatShortDate(sale.date)}</div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-white">
                        {sale.customerName}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-medium text-slate-200">
                        {formatINR(sale.totalAmount)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-medium text-emerald-400">
                        {formatINR(sale.amountPaid)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-amber-400">
                        {formatINR(due)}
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          onClick={() => onViewReceipt(sale)}
                          title="View Bill"
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors inline-flex items-center"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleOpenSettle(sale)}
                          className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1 shadow-sm"
                        >
                          <DollarSign className="w-3.5 h-3.5" />
                          <span>Record Payment</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Settle Due Modal */}
      {settleSale && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2">Record Customer Repayment</h3>
            <p className="text-xs text-slate-400 mb-4">
              Customer: <span className="text-white font-semibold">{settleSale.customerName}</span> (ID: {settleSale.recordId})
            </p>

            <div className="bg-slate-800 p-3 rounded-xl mb-4 text-xs space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>Total Bill Amount:</span>
                <span className="font-mono">{formatINR(settleSale.totalAmount)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Paid So Far:</span>
                <span className="font-mono text-emerald-400">{formatINR(settleSale.amountPaid)}</span>
              </div>
              <div className="flex justify-between font-bold text-amber-400 pt-1 border-t border-slate-700">
                <span>Remaining Balance Due:</span>
                <span className="font-mono">{formatINR(settleSale.totalAmount - settleSale.amountPaid)}</span>
              </div>
            </div>

            <form onSubmit={handleSettleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Repayment Amount Received (₹) *</label>
                <input
                  type="number"
                  min="1"
                  max={settleSale.totalAmount - settleSale.amountPaid}
                  required
                  value={repaymentAmount}
                  onChange={(e) => setRepaymentAmount(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Payment Notes / Mode</label>
                <input
                  type="text"
                  value={repaymentNote}
                  onChange={(e) => setRepaymentNote(e.target.value)}
                  placeholder="e.g. Cash / UPI / Google Pay"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setSettleSale(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-lg shadow-md transition-colors"
                >
                  Confirm & Update Balance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
