import React, { useState } from 'react';
import { Users, Search, Plus, Edit2, Trash2, Phone, MapPin, History, FileText, CheckCircle } from 'lucide-react';
import { Customer, SaleTransaction } from '../../types';
import { formatINR, formatShortDate } from '../../utils/formatters';

interface CustomersTabProps {
  customers: Customer[];
  sales: SaleTransaction[];
  onAddCustomer: (cust: Omit<Customer, 'id' | 'createdAt'>) => void;
  onUpdateCustomer: (cust: Customer) => void;
  onDeleteCustomer: (custId: string) => void;
  isAddModalOpenProp?: boolean;
}

export const CustomersTab: React.FC<CustomersTabProps> = ({
  customers,
  sales,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
  isAddModalOpenProp = false
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(isAddModalOpenProp);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // History Modal state
  const [historyCustomer, setHistoryCustomer] = useState<Customer | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm) ||
    c.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingCustomer(null);
    setName('');
    setPhone('');
    setAddress('');
    setNotes('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: Customer) => {
    setEditingCustomer(c);
    setName(c.name);
    setPhone(c.phone);
    setAddress(c.address);
    setNotes(c.notes);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert('Please fill in Customer Name and Phone Number.');
      return;
    }

    if (editingCustomer) {
      onUpdateCustomer({
        ...editingCustomer,
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        notes: notes.trim()
      });
    } else {
      onAddCustomer({
        businessId: customers[0]?.businessId || 'biz_1',
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim() || 'Bagalkot',
        notes: notes.trim()
      });
    }
    setIsModalOpen(false);
  };

  // Helper to calculate customer financial metrics from sales
  const getCustomerMetrics = (customerId: string, customerName: string) => {
    const custSales = sales.filter(s => s.customerId === customerId || s.customerName.toLowerCase() === customerName.toLowerCase());
    const totalPurchases = custSales.reduce((acc, s) => acc + s.totalAmount, 0);
    const totalPending = custSales.reduce((acc, s) => {
      const due = s.totalAmount - s.amountPaid;
      return acc + (due > 0 ? due : 0);
    }, 0);
    return { totalPurchases, totalPending, salesCount: custSales.length };
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-400" />
            <span>Customer Directory & Udhaar Ledger</span>
          </h2>
          <p className="text-xs text-slate-400">Manage regular customers, contact numbers, pending credit balances, and purchase history.</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Customer</span>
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
            placeholder="Search customers by name, phone number or address..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800 text-slate-300 text-xs font-semibold uppercase tracking-wider border-b border-slate-700">
                <th className="py-3 px-4">Customer Name & Notes</th>
                <th className="py-3 px-4">Phone Number</th>
                <th className="py-3 px-4">Address / Landmark</th>
                <th className="py-3 px-4 text-right">Total Purchases</th>
                <th className="py-3 px-4 text-right">Pending Credit (Udhaar)</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No customers found.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((c) => {
                  const { totalPurchases, totalPending } = getCustomerMetrics(c.id, c.name);

                  return (
                    <tr key={c.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-white">{c.name}</div>
                        {c.notes && <div className="text-xs text-slate-400 italic mt-0.5">{c.notes}</div>}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-emerald-400">
                        +91 {c.phone}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-300">
                        {c.address}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-medium text-slate-200">
                        {formatINR(totalPurchases)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold">
                        <span className={totalPending > 0 ? 'text-amber-400' : 'text-slate-400'}>
                          {formatINR(totalPending)}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          onClick={() => setHistoryCustomer(c)}
                          title="View Purchase History"
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors inline-flex items-center"
                        >
                          <History className="w-4 h-4 text-emerald-400" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(c)}
                          title="Edit Customer"
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors inline-flex items-center"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete customer ${c.name}?`)) {
                              onDeleteCustomer(c.id);
                            }
                          }}
                          title="Delete Customer"
                          className="p-1.5 bg-red-950/40 hover:bg-red-900/60 text-red-400 rounded-lg transition-colors inline-flex items-center border border-red-900/50"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Modal for Add/Edit Customer */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">
              {editingCustomer ? 'Edit Customer Details' : 'Add New Customer'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Bagalkot"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Mobile Phone Number *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9880123456"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Address / Landmark in Bagalkot</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Navanagar Sector 38"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Notes / Credit Terms (Optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="e.g. Clears credit balance every 15 days"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-md"
                >
                  {editingCustomer ? 'Save Changes' : 'Add Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Customer Purchase History Modal */}
      {historyCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">{historyCustomer.name} - Purchase History</h3>
                <p className="text-xs text-slate-400">Phone: +91 {historyCustomer.phone} · {historyCustomer.address}</p>
              </div>
              <button
                onClick={() => setHistoryCustomer(null)}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg"
              >
                Close
              </button>
            </div>

            <div className="space-y-3">
              {sales.filter(s => s.customerId === historyCustomer.id || s.customerName.toLowerCase() === historyCustomer.name.toLowerCase()).length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">No purchase transactions recorded for this customer yet.</div>
              ) : (
                sales
                  .filter(s => s.customerId === historyCustomer.id || s.customerName.toLowerCase() === historyCustomer.name.toLowerCase())
                  .map(sale => {
                    const due = sale.totalAmount - sale.amountPaid;
                    return (
                      <div key={sale.id} className="bg-slate-800/70 border border-slate-700 rounded-xl p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-mono font-bold text-emerald-400 text-xs">{sale.recordId}</span>
                          <span className="text-xs text-slate-400">{formatShortDate(sale.date)}</span>
                        </div>
                        <div className="text-xs text-slate-300 mb-2">
                          Items: {sale.items.map(i => `${i.productName} (x${i.quantity})`).join(', ')}
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-slate-700/60 text-xs font-medium">
                          <span>Total: <strong className="text-white font-mono">{formatINR(sale.totalAmount)}</strong></span>
                          <span>Paid: <strong className="text-emerald-400 font-mono">{formatINR(sale.amountPaid)}</strong></span>
                          <span>Due: <strong className={due > 0 ? 'text-amber-400 font-mono' : 'text-slate-400 font-mono'}>{formatINR(due)}</strong></span>
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
