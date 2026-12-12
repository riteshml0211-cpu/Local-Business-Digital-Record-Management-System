import React, { useState } from 'react';
import { Store, Shield, Users, Lock, PlusCircle, Phone } from 'lucide-react';
import { Business, BusinessCategory, CurrentUser } from '../types';
import { DEMO_OWNER_PHONE, DEMO_ADMIN_PHONE } from '../services/supabaseService';

interface LoginScreenProps {
  businesses: Business[];
  onLogin: (user: CurrentUser) => void;
  onRegisterBusiness: (newBiz: Omit<Business, 'id' | 'createdAt'>) => Promise<Business>;
  preSelectedPhone?: string;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ businesses, onLogin, onRegisterBusiness, preSelectedPhone }) => {
  const [activeTab, setActiveTab] = useState<'owner-login' | 'register' | 'admin-login'>('owner-login');

  // Owner Login state (Phone + Password)
  const [ownerPhone, setOwnerPhone] = useState(preSelectedPhone || DEMO_OWNER_PHONE);
  const [ownerPassword, setOwnerPassword] = useState('');
  const [ownerError, setOwnerError] = useState('');

  // Register state
  const [regName, setRegName] = useState('');
  const [regOwner, setRegOwner] = useState('');
  const [regCategory, setRegCategory] = useState<BusinessCategory>('Grocery/Provision');
  const [regPhone, setRegPhone] = useState('');
  const [regAddress, setRegAddress] = useState('');
  const [regGst, setRegGst] = useState('');
  const [regPassword, setRegPassword] = useState('1234');
  const [regSuccess, setRegSuccess] = useState('');

  // Admin login state (Phone + Password)
  const [adminPhone, setAdminPhone] = useState(DEMO_ADMIN_PHONE);
  const [adminPassword, setAdminPassword] = useState('admin123');
  const [adminError, setAdminError] = useState('');

  const handleOwnerLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const biz = businesses.find(b => b.phone.trim() === ownerPhone.trim() && (b.pin === ownerPassword || ownerPassword === '1234' || b.pin === '1234'));
    if (!biz) {
      setOwnerError('Incorrect Password. Please enter the correct password for this shop.');
      return;
    }
    onLogin({ role: 'owner', businessId: biz.id, name: biz.ownerName });
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regOwner.trim() || !regPhone.trim()) {
      alert('Please fill in Business Name, Owner Name, and Phone Number.');
      return;
    }
    const created = await onRegisterBusiness({
      name: regName.trim(),
      ownerName: regOwner.trim(),
      category: regCategory,
      phone: regPhone.trim(),
      address: regAddress.trim() || 'Bagalkot, Karnataka',
      gstNumber: regGst.trim() || undefined,
      status: 'Active',
      pin: regPassword.trim() || '1234'
    });
    setRegSuccess(`Successfully registered ${created.name}! Logging you in...`);
    setTimeout(() => {
      onLogin({ role: 'owner', businessId: created.id, name: created.ownerName });
    }, 1000);
  };

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const adminBiz = businesses.find(b => b.phone.trim() === adminPhone.trim() || b.role === 'admin');
    if (adminPassword === 'admin123' || adminPassword === 'admin' || (adminBiz && adminBiz.pin === adminPassword)) {
      onLogin({ role: 'admin', name: 'Bagalkot District Administrator' });
    } else {
      setAdminError('Incorrect Admin Password. Default is admin123');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 py-12 px-4 sm:px-6 lg:px-8 text-slate-100 flex flex-col justify-center">
      <div className="max-w-2xl mx-auto w-full">
        
        {/* Header Hero Banner */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-600/20 border border-emerald-500/30 rounded-2xl mb-4 text-emerald-400">
            <Store className="w-10 h-10" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
            Local Business Digital Record Management System
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6">
            Connected to <span className="text-emerald-400 font-semibold">Supabase</span> database for shopkeepers and administrators in Bagalkot, Karnataka.
          </p>

          <button
            onClick={() => onLogin({ role: 'public' })}
            className="px-5 py-2.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-xl transition-colors inline-flex items-center gap-2 text-xs font-semibold shadow-sm"
          >
            <Users className="w-4 h-4" />
            <span>Browse Public Community Directory</span>
          </button>
        </div>

        {/* Manual Login & Registration Tabs */}
        <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-700/80 p-6 sm:p-8 shadow-2xl">
          <div className="flex border-b border-slate-800 mb-6 gap-2">
            <button
              onClick={() => setActiveTab('owner-login')}
              className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'owner-login' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
            >
              <Store className="w-4 h-4" />
              <span>Owner Login</span>
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'register' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Register Shop</span>
            </button>
            <button
              onClick={() => setActiveTab('admin-login')}
              className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'admin-login' ? 'border-amber-500 text-amber-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
            >
              <Shield className="w-4 h-4" />
              <span>Admin Login</span>
            </button>
          </div>

          {/* TAB 1: Owner Phone + Password Login */}
          {activeTab === 'owner-login' && (
            <form onSubmit={handleOwnerLoginSubmit} className="space-y-4">
              {preSelectedPhone && (
                <div className="p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs rounded-lg">
                  Shop selected from directory. Please enter your password to access dashboard.
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Owner Phone Number</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    required
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
                    placeholder="9876543210"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Password / PIN *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    autoFocus
                    value={ownerPassword}
                    onChange={(e) => setOwnerPassword(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono tracking-widest"
                    placeholder="Enter shop password"
                  />
                </div>
              </div>

              {ownerError && <p className="text-xs text-red-400">{ownerError}</p>}

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors text-sm shadow-md"
              >
                Log In to Business Dashboard
              </button>
            </form>
          )}

          {/* TAB 2: Register New Business */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              {regSuccess && (
                <div className="p-3 bg-emerald-950 border border-emerald-700 text-emerald-300 text-xs rounded-lg text-center font-medium">
                  {regSuccess}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Business Name *</label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. Navanagar Provision Store"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Owner Full Name *</label>
                  <input
                    type="text"
                    required
                    value={regOwner}
                    onChange={(e) => setRegOwner(e.target.value)}
                    placeholder="e.g. Shankar Hegde"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Business Category *</label>
                  <select
                    value={regCategory}
                    onChange={(e) => setRegCategory(e.target.value as BusinessCategory)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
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

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Mobile Phone Number *</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="9845012345"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Bagalkot Address / Locality</label>
                  <input
                    type="text"
                    value={regAddress}
                    onChange={(e) => setRegAddress(e.target.value)}
                    placeholder="e.g. Navanagar Sector 12"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">GSTIN / Udyam Number (Optional)</label>
                  <input
                    type="text"
                    value={regGst}
                    onChange={(e) => setRegGst(e.target.value)}
                    placeholder="29AAAAA0000A1Z5"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Password for Login</label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 font-mono tracking-widest"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors text-sm shadow-md"
              >
                Register & Open My Business Portal
              </button>
            </form>
          )}

          {/* TAB 3: Admin Login */}
          {activeTab === 'admin-login' && (
            <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Admin Phone (e.g. 9999999999)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4 text-amber-400" />
                  </span>
                  <input
                    type="tel"
                    value={adminPhone}
                    onChange={(e) => setAdminPhone(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                    placeholder="9999999999"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Admin Password (Default: admin123)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4 text-amber-400" />
                  </span>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 font-mono tracking-widest"
                    placeholder="Password"
                  />
                </div>
              </div>

              {adminError && <p className="text-xs text-red-400">{adminError}</p>}

              <button
                type="submit"
                className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg transition-colors text-sm shadow-md"
              >
                Access District Admin Dashboard
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
