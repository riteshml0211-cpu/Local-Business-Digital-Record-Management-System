import React from 'react';
import { Store, Shield, Users, LogOut, MapPin } from 'lucide-react';
import { CurrentUser, Business } from '../types';

interface NavbarProps {
  currentUser: CurrentUser;
  businesses: Business[];
  onSwitchRole: (user: CurrentUser) => void;
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentUser, businesses, onSwitchRole, onResetData }) => {
  const currentBusiness = businesses.find(b => b.id === currentUser.businessId);

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSwitchRole({ role: null })}>
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-inner font-bold text-xl text-white">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-base sm:text-lg tracking-tight leading-tight flex items-center gap-2">
              <span>Bagalkot Digital Ledger</span>
              <span className="hidden md:inline-block text-xs font-normal bg-emerald-900/80 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-700/50">
                Karnataka
              </span>
            </div>
            <div className="text-xs text-slate-400 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-400" />
              <span>Small Business & Community Portal</span>
            </div>
          </div>
        </div>

        {/* Current Active Context / User State */}
        <div className="flex items-center gap-3">
          {currentUser.role === 'owner' && currentBusiness && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-300 font-medium">{currentBusiness.name}</span>
            </div>
          )}

          {currentUser.role === 'admin' && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700 text-xs">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-amber-300 font-medium">District Administrator Portal</span>
            </div>
          )}

          {currentUser.role === 'public' && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700 text-xs">
              <Users className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-blue-300 font-medium">Public Community Directory</span>
            </div>
          )}

          {/* Logout / Switch Role Button */}
          {currentUser.role !== null && (
            <button
              onClick={() => onSwitchRole({ role: null })}
              className="px-3 py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 rounded-lg transition-colors text-xs font-medium flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit Portal</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
