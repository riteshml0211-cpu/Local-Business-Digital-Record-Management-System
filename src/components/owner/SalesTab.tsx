import React, { useState } from 'react';
import { ShoppingCart, Plus, Trash2, CheckCircle, Printer, FileText, Search } from 'lucide-react';
import { Product, Customer, SaleTransaction, SaleItem, Business } from '../../types';
import { formatINR } from '../../utils/formatters';

interface SalesTabProps {
  business: Business;
  products: Product[];
  customers: Customer[];
  sales: SaleTransaction[];
  onAddSale: (sale: Omit<SaleTransaction, 'id' | 'recordId' | 'date'>) => SaleTransaction;
  onViewReceipt: (sale: SaleTransaction) => void;
  isModalOpenProp?: boolean;
}

export const SalesTab: React.FC<SalesTabProps> = ({
  business,
  products,
  customers,
  sales,
  onAddSale,
  onViewReceipt,
  isModalOpenProp = false
}) => {
  const [isCreating, setIsCreating] = useState(isModalOpenProp);
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const [cartItems, setCartItems] = useState<SaleItem[]>([]);
  const [paymentStatus, setPaymentStatus] = useState<'Paid' | 'Partial Credit' | 'Unpaid / Full Credit'>('Paid');
  const [amountPaid, setAmountPaid] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSales = sales.filter(s =>
    s.recordId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.items.some(i => i.productName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddToCart = () => {
    const prod = products.find(p => p.id === selectedProductId);
    if (!prod) {
      alert('Please select a valid product.');
      return;
    }
    if (quantity <= 0) {
      alert('Quantity must be at least 1.');
      return;
    }

    const existingIdx = cartItems.findIndex(i => i.productId === prod.id);
    if (existingIdx > -1) {
      const updated = [...cartItems];
      updated[existingIdx].quantity += quantity;
      updated[existingIdx].total = updated[existingIdx].quantity * updated[existingIdx].unitPrice;
      setCartItems(updated);
    } else {
      setCartItems([
        ...cartItems,
        {
          productId: prod.id,
          productName: prod.name,
          quantity: quantity,
          unitPrice: prod.unitPrice,
          total: quantity * prod.unitPrice
        }
      ]);
    }
    setQuantity(1);
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems(cartItems.filter((_, idx) => idx !== index));
  };

  const grandTotal = cartItems.reduce((acc, item) => acc + item.total, 0);

  // Auto set amount paid when total or payment status changes
  const handlePaymentStatusChange = (status: 'Paid' | 'Partial Credit' | 'Unpaid / Full Credit') => {
    setPaymentStatus(status);
    if (status === 'Paid') {
      setAmountPaid(grandTotal);
    } else if (status === 'Unpaid / Full Credit') {
      setAmountPaid(0);
    }
  };

  const handleSaveSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert('Please add at least one product to the sale.');
      return;
    }

    const cust = customers.find(c => c.id === selectedCustomerId);
    const customerName = cust ? cust.name : 'Walk-in Customer';

    const newSale = onAddSale({
      businessId: business.id,
      customerId: selectedCustomerId || 'c_walkin',
      customerName,
      items: cartItems,
      totalAmount: grandTotal,
      amountPaid: paymentStatus === 'Paid' ? grandTotal : Number(amountPaid),
      paymentStatus,
      paymentsHistory: paymentStatus !== 'Unpaid / Full Credit' ? [
        {
          id: `ph_${Date.now()}`,
          date: new Date().toISOString(),
          amount: paymentStatus === 'Paid' ? grandTotal : Number(amountPaid),
          notes: paymentStatus === 'Paid' ? 'Paid in full' : 'Initial part payment'
        }
      ] : []
    });

    // Reset form
    setCartItems([]);
    setQuantity(1);
    setIsCreating(false);

    // Open receipt modal
    onViewReceipt(newSale);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-emerald-400" />
            <span>Sales Transactions & Digital Invoicing</span>
          </h2>
          <p className="text-xs text-slate-400">Record sales with automatic stock deduction, unique record IDs, and printable receipts.</p>
        </div>

        <button
          onClick={() => {
            setCartItems([]);
            setAmountPaid(0);
            setPaymentStatus('Paid');
            setIsCreating(true);
          }}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Record New Sale</span>
        </button>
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
            placeholder="Search past sales by Record ID (e.g. REC-2026-0001), customer name or product..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
          />
        </div>
      </div>

      {/* Sales Transactions List Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800 text-slate-300 text-xs font-semibold uppercase tracking-wider border-b border-slate-700">
                <th className="py-3 px-4">Record ID & Date</th>
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">Items Summary</th>
                <th className="py-3 px-4 text-right">Grand Total</th>
                <th className="py-3 px-4 text-right">Status</th>
                <th className="py-3 px-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {filteredSales.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No sales recorded yet.
                  </td>
                </tr>
              ) : (
                filteredSales.map((sale) => {
                  const due = sale.totalAmount - sale.amountPaid;
                  return (
                    <tr key={sale.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono">
                        <div className="font-bold text-emerald-400">{sale.recordId}</div>
                        <div className="text-[11px] text-slate-400">{new Date(sale.date).toLocaleDateString('en-IN')}</div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-white">
                        {sale.customerName}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-300 max-w-xs truncate">
                        {sale.items.map(i => `${i.productName} (${i.quantity})`).join(', ')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-white">
                        {formatINR(sale.totalAmount)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold inline-block ${sale.paymentStatus === 'Paid' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-amber-950 text-amber-300 border border-amber-800'}`}>
                          {sale.paymentStatus} {due > 0 ? `(Due: ${formatINR(due)})` : ''}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onViewReceipt(sale)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-200 text-xs font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-sm"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Bill</span>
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

      {/* POS New Sale Modal */}
      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl my-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-emerald-400" />
              <span>Record New Sale (POS)</span>
            </h3>

            <form onSubmit={handleSaveSale} className="space-y-5">
              
              {/* Select Customer */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Select Customer</label>
                <select
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                >
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name} (+91 {c.phone})</option>
                  ))}
                </select>
              </div>

              {/* Add Items Box */}
              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Add Products / Services to Bill</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="">-- Choose Product / Service --</option>
                      {products.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatINR(p.unitPrice)} / {p.unit}) {p.unit !== 'service' ? `[Stock: ${p.stock}]` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-20 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white text-center font-mono"
                      placeholder="Qty"
                    />
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-lg transition-colors shadow-sm"
                    >
                      + Add
                    </button>
                  </div>
                </div>

                {/* Cart Items Table */}
                {cartItems.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-700">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="text-slate-400 border-b border-slate-700">
                          <th className="py-1">Item</th>
                          <th className="py-1 text-center">Qty</th>
                          <th className="py-1 text-right">Price</th>
                          <th className="py-1 text-right">Total</th>
                          <th className="py-1 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700/50">
                        {cartItems.map((item, idx) => (
                          <tr key={idx}>
                            <td className="py-2 text-white font-medium">{item.productName}</td>
                            <td className="py-2 text-center font-mono">{item.quantity}</td>
                            <td className="py-2 text-right font-mono">{formatINR(item.unitPrice)}</td>
                            <td className="py-2 text-right font-mono font-bold text-emerald-400">{formatINR(item.total)}</td>
                            <td className="py-2 text-right">
                              <button
                                type="button"
                                onClick={() => handleRemoveFromCart(idx)}
                                className="text-red-400 hover:text-red-300"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Grand Total & Payment Status */}
              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-4">
                <div className="flex justify-between items-center text-base font-bold text-white">
                  <span>Grand Total Amount:</span>
                  <span className="font-mono text-emerald-400 text-xl">{formatINR(grandTotal)}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Payment Status</label>
                    <select
                      value={paymentStatus}
                      onChange={(e) => handlePaymentStatusChange(e.target.value as any)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Paid">Paid in Full</option>
                      <option value="Partial Credit">Partial Credit (Udhaar)</option>
                      <option value="Unpaid / Full Credit">Unpaid / Full Credit (Udhaar)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Amount Paid Now (₹)</label>
                    <input
                      type="number"
                      min="0"
                      max={grandTotal}
                      value={amountPaid}
                      disabled={paymentStatus === 'Paid'}
                      onChange={(e) => setAmountPaid(Number(e.target.value))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                </div>

                {paymentStatus !== 'Paid' && (
                  <div className="text-xs text-amber-400 font-medium">
                    Balance Due (Udhaar): {formatINR(grandTotal - amountPaid)}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg shadow-md transition-colors"
                >
                  Save Sale & Generate Bill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
