import React, { useState } from 'react';
import { Search, MapPin, Phone, Store, ArrowLeft, Building, CheckCircle } from 'lucide-react';
import { Business, BusinessCategory } from '../types';

interface PublicDirectoryProps {
  businesses: Business[];
  onBackToHome: () => void;
  onSelectBusinessAsOwner?: (businessId: string) => void;
}

export const PublicDirectory: React.FC<PublicDirectoryProps> = ({ businesses, onBackToHome, onSelectBusinessAsOwner }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories: string[] = ['All', 'Grocery/Provision', 'Tailoring', 'Stationery', 'Medical', 'Repair Shop', 'Street Vendor', 'Other'];

  const filteredBusinesses = businesses.filter(biz => {
    const matchesSearch = biz.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          biz.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          biz.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || biz.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Header & Back */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white mb-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portal Home</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
              <Store className="w-7 h-7 text-emerald-400" />
              <span>Bagalkot Community Business Directory</span>
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Public registry of verified local shops, artisans, and service providers across Bagalkot, Karnataka.
            </p>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-8 shadow-lg flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by shop name, owner or area..."
              className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Business Grid */}
        {filteredBusinesses.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800">
            <Building className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-300">No businesses found</h3>
            <p className="text-xs text-slate-500 mt-1">Try adjusting your search query or category filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBusinesses.map((biz) => (
              <div 
                key={biz.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-md flex flex-col justify-between hover:border-emerald-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider bg-emerald-950 text-emerald-300 px-2.5 py-0.5 rounded-md border border-emerald-800">
                      {biz.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                      <CheckCircle className="w-3.5 h-3.5" /> {biz.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-white mb-2 leading-snug">
                    {biz.name}
                  </h3>

                  <div className="space-y-2 text-xs text-slate-300 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-medium">Owner:</span>
                      <span className="text-white font-semibold">{biz.ownerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <a href={`tel:${biz.phone}`} className="text-emerald-400 hover:underline font-mono">
                        +91 {biz.phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="text-slate-300">{biz.address}</span>
                    </div>
                    {biz.gstNumber && (
                      <div className="text-[11px] text-slate-400 font-mono bg-slate-950 px-2 py-1 rounded inline-block">
                        GSTIN: {biz.gstNumber}
                      </div>
                    )}
                  </div>
                </div>

                {onSelectBusinessAsOwner && (
                  <div className="pt-3 border-t border-slate-800 flex justify-end">
                    <button
                      onClick={() => onSelectBusinessAsOwner(biz.id)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-200 text-xs font-medium rounded-lg transition-colors shadow-sm"
                    >
                      Manage as Owner
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
