import React, { useState } from 'react';
import { Shield, Store, Users, CheckCircle, XCircle, Plus, Edit2, Trash2, Search, MapPin, Phone, ArrowLeft, Printer } from 'lucide-react';
import { Business, BusinessCategory, CurrentUser } from '../types';

interface AdminDashboardProps {
  businesses: Business[];
  onBackToHome: () => void;
  onAddBusiness: (biz: Omit<Business, 'id' | 'createdAt'>) => void;
  onUpdateBusiness: (biz: Business) => void;
  onDeleteBusiness: (bizId: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  businesses,
  onBackToHome,
  onAddBusiness,
  onUpdateBusiness,
  onDeleteBusiness
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBiz, setEditingBiz] = useState<Business | null>(null);

  // Form state for add/edit
  const [name, setName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [category, setCategory] = useState<BusinessCategory>('Grocery/Provision');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');
  const [pin, setPin] = useState('1234');

  const categories: string[] = ['All', 'Grocery/Provision', 'Tailoring', 'Stationery', 'Medical', 'Repair Shop', 'Street Vendor', 'Other'];

  // Stats
  const totalBusinesses = businesses.length;
  const activeBusinesses = businesses.filter(b => b.status === 'Active').length;
  const inactiveBusinesses = totalBusinesses - activeBusinesses;

  const categoryBreakdown = categories.filter(c => c !== 'All').map(cat => ({
    category: cat,
    count: businesses.filter(b => b.category === cat).length
  }));

  const filteredBusinesses = businesses.filter(biz => {
    const matchesSearch = biz.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          biz.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          biz.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || biz.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleOpenAdd = () => {
    setEditingBiz(null);
    setName('');
    setOwnerName('');
    setCategory('Grocery/Provision');
    setPhone('');
    setAddress('');
    setGstNumber('');
    setStatus('Active');
    setPin('1234');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (biz: Business) => {
    setEditingBiz(biz);
    setName(biz.name);
    setOwnerName(biz.ownerName);
    setCategory(biz.category);
    setPhone(biz.phone);
    setAddress(biz.address);
    setGstNumber(biz.gstNumber || '');
    setStatus(biz.status);
    setPin(biz.pin || '1234');
    setIsModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !ownerName.trim() || !phone.trim()) {
      alert('Please fill in Name, Owner, and Phone.');
      return;
    }

    if (editingBiz) {
      onUpdateBusiness({
        ...editingBiz,
        name: name.trim(),
        ownerName: ownerName.trim(),
        category,
        phone: phone.trim(),
        address: address.trim(),
        gstNumber: gstNumber.trim() || undefined,
        status,
        pin
      });
    } else {
      onAddBusiness({
        name: name.trim(),
        ownerName: ownerName.trim(),
        category,
        phone: phone.trim(),
        address: address.trim() || 'Bagalkot, Karnataka',
        gstNumber: gstNumber.trim() || undefined,
        status,
        pin
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white mb-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Exit Admin Portal</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
              <Shield className="w-8 h-8 text-amber-400" />
              <span>Community Administrator Dashboard</span>
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              District-wide monitoring, verification, and directory management for Bagalkot local businesses.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-2 border border-slate-700 shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Print Directory Report</span>
            </button>
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-2 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Register New Business</span>
            </button>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Registered Businesses</p>
              <h3 className="text-3xl font-bold text-white mt-1 font-mono">{totalBusinesses}</h3>
            </div>
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
              <Store className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Active & Verified Shops</p>
              <h3 className="text-3xl font-bold text-emerald-400 mt-1 font-mono">{activeBusinesses}</h3>
            </div>
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Inactive / Closed</p>
              <h3 className="text-3xl font-bold text-slate-400 mt-1 font-mono">{inactiveBusinesses}</h3>
            </div>
            <div className="p-3 bg-slate-800 text-slate-400 rounded-xl border border-slate-700">
              <XCircle className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Category Breakdown Chips */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-8 shadow-sm">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Breakdown by Business Category</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {categoryBreakdown.map((cb) => (
              <div key={cb.category} className="bg-slate-800/80 rounded-lg p-3 border border-slate-700 text-center">
                <div className="text-lg font-bold text-white font-mono">{cb.count}</div>
                <div className="text-[11px] text-slate-400 mt-0.5 truncate">{cb.category}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-6 shadow-md flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search directory by name, owner, area..."
              className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-amber-600 text-white shadow-sm' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Directory Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800 text-slate-300 text-xs font-semibold uppercase tracking-wider border-b border-slate-700">
                  <th className="py-3 px-4">Business Name & Category</th>
                  <th className="py-3 px-4">Owner Name</th>
                  <th className="py-3 px-4">Contact Phone</th>
                  <th className="py-3 px-4">Bagalkot Locality / Address</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm">
                {filteredBusinesses.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      No businesses found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredBusinesses.map((biz) => (
                    <tr key={biz.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-white">{biz.name}</div>
                        <div className="text-xs text-amber-400 font-medium">{biz.category}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-200 font-medium">
                        {biz.ownerName}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-emerald-400">
                        +91 {biz.phone}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-300 max-w-xs truncate">
                        {biz.address}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${biz.status === 'Active' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                          {biz.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEdit(biz)}
                          title="Edit Business"
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors inline-flex items-center"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to remove ${biz.name} from the district directory?`)) {
                              onDeleteBusiness(biz.id);
                            }
                          }}
                          title="Delete Business"
                          className="p-1.5 bg-red-950/40 hover:bg-red-900/60 text-red-400 rounded-lg transition-colors inline-flex items-center border border-red-900/50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal for Add / Edit Business */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl">
              <h3 className="text-lg font-bold text-white mb-4">
                {editingBiz ? 'Edit Registered Business' : 'Register New Business'}
              </h3>

              <form onSubmit={handleSubmitForm} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Business Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Owner Name *</label>
                    <input
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as BusinessCategory)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="Grocery/Provision">Grocery/Provision</option>
                      <option value="Tailoring">Tailoring</option>
                      <option value="Stationery">Stationery</option>
                      <option value="Medical">Medical</option>
                      <option value="Repair Shop">Repair Shop</option>
                      <option value="Street Vendor">Street Vendor</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as 'Active' | 'Inactive')}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Bagalkot Address / Locality</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">GSTIN / Udyam (Optional)</label>
                    <input
                      type="text"
                      value={gstNumber}
                      onChange={(e) => setGstNumber(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 font-mono uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Owner PIN</label>
                    <input
                      type="text"
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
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
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-md"
                  >
                    {editingBiz ? 'Save Changes' : 'Register Business'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
