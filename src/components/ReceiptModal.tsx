import React from 'react';
import { X, Printer, Store, CheckCircle, Clock } from 'lucide-react';
import { Business, SaleTransaction } from '../types';
import { formatINR, formatDate } from '../utils/formatters';

interface ReceiptModalProps {
  business: Business;
  sale: SaleTransaction;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ business, sale, onClose }) => {
  const balanceDue = sale.totalAmount - sale.amountPaid;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 print:p-0 print:bg-white">
      <div className="bg-slate-900 text-slate-100 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl print:bg-white print:text-slate-900 print:border-none print:shadow-none print:w-full print:max-w-none">
        
        {/* Header (Hidden on print) */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 print:hidden">
          <h3 className="font-bold text-lg text-white">Digital Sale Receipt & Bill</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Receipt</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Bill Container */}
        <div className="py-4 space-y-4 print:text-slate-900">
          
          {/* Shop Header */}
          <div className="text-center pb-4 border-b border-dashed border-slate-700 print:border-slate-300">
            <div className="inline-flex p-2 bg-emerald-600 text-white rounded-xl mb-2 print:hidden">
              <Store className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-extrabold text-white print:text-slate-900">{business.name}</h2>
            <p className="text-xs text-slate-400 print:text-slate-600 mt-0.5">{business.address}</p>
            <p className="text-xs text-slate-400 print:text-slate-600">Phone: +91 {business.phone} {business.gstNumber ? `| GSTIN: ${business.gstNumber}` : ''}</p>
          </div>

          {/* Bill Meta */}
          <div className="grid grid-cols-2 text-xs gap-2 py-2 border-b border-slate-800 print:border-slate-300">
            <div>
              <span className="text-slate-400 print:text-slate-600">Receipt ID:</span>
              <span className="font-bold text-white print:text-slate-900 font-mono ml-1">{sale.recordId}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 print:text-slate-600">Date:</span>
              <span className="font-medium text-slate-200 print:text-slate-800 ml-1">{formatDate(sale.date)}</span>
            </div>
            <div>
              <span className="text-slate-400 print:text-slate-600">Customer:</span>
              <span className="font-bold text-white print:text-slate-900 ml-1">{sale.customerName}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 print:text-slate-600">Status:</span>
              <span className={`font-semibold ml-1 px-2 py-0.5 rounded text-[11px] ${sale.paymentStatus === 'Paid' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800 print:bg-emerald-50 print:text-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800 print:bg-amber-50 print:text-amber-800'}`}>
                {sale.paymentStatus}
              </span>
            </div>
          </div>

          {/* Items Table */}
          <div className="py-2">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 print:border-slate-300 print:text-slate-600">
                  <th className="py-2">Item Description</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Price</th>
                  <th className="py-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 print:divide-slate-200">
                {sale.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-2 text-white print:text-slate-900 font-medium">{item.productName}</td>
                    <td className="py-2 text-center font-mono text-slate-300 print:text-slate-700">{item.quantity}</td>
                    <td className="py-2 text-right font-mono text-slate-300 print:text-slate-700">{formatINR(item.unitPrice)}</td>
                    <td className="py-2 text-right font-mono text-white print:text-slate-900 font-semibold">{formatINR(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Payments Summary */}
          <div className="pt-3 border-t border-slate-800 print:border-slate-300 space-y-1.5 text-xs">
            <div className="flex justify-between font-bold text-sm text-white print:text-slate-900">
              <span>Grand Total:</span>
              <span className="font-mono">{formatINR(sale.totalAmount)}</span>
            </div>
            <div className="flex justify-between text-slate-300 print:text-slate-700">
              <span>Amount Paid:</span>
              <span className="font-mono text-emerald-400 print:text-emerald-700">{formatINR(sale.amountPaid)}</span>
            </div>
            <div className="flex justify-between text-slate-300 print:text-slate-700">
              <span>Balance Due (Udhaar):</span>
              <span className={`font-mono font-bold ${balanceDue > 0 ? 'text-amber-400 print:text-amber-700' : 'text-slate-400 print:text-slate-600'}`}>
                {formatINR(balanceDue)}
              </span>
            </div>
          </div>

          {/* Payment History */}
          {sale.paymentsHistory && sale.paymentsHistory.length > 0 && (
            <div className="pt-3 border-t border-dashed border-slate-800 print:border-slate-300">
              <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Payment / Repayment Log</h4>
              <div className="space-y-1">
                {sale.paymentsHistory.map((ph) => (
                  <div key={ph.id} className="flex justify-between text-[11px] text-slate-300 print:text-slate-700 bg-slate-800/50 print:bg-slate-50 px-2 py-1 rounded">
                    <span>{formatDate(ph.date)} ({ph.notes})</span>
                    <span className="font-mono font-medium text-emerald-400 print:text-emerald-800">{formatINR(ph.amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer note */}
          <div className="text-center pt-4 border-t border-slate-800 print:border-slate-300 text-[11px] text-slate-400 print:text-slate-600">
            <p>Thank you for shopping locally in Bagalkot! Powered by Bagalkot Digital Ledger.</p>
          </div>

        </div>

        {/* Close Button (Hidden on print) */}
        <div className="pt-4 border-t border-slate-800 flex justify-end print:hidden">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg transition-colors"
          >
            Close Receipt
          </button>
        </div>

      </div>
    </div>
  );
};
