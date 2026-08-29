import React, { useState } from 'react';
import { SupplierProfile, ActivePage } from '../types';
import { SupplierCard } from '../components/common/SupplierCard';
import { Building2, Search, Filter, MapPin, Award, CheckCircle2 } from 'lucide-react';

interface SuppliersPageProps {
  suppliers: SupplierProfile[];
  onNavigate: (page: ActivePage, payload?: any) => void;
  onContactSupplier: (supplier: SupplierProfile) => void;
}

export const SuppliersPage: React.FC<SuppliersPageProps> = ({
  suppliers,
  onNavigate,
  onContactSupplier,
}) => {
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [level, setLevel] = useState('');

  const filtered = suppliers.filter((s) => {
    const matchesSearch =
      s.companyName.toLowerCase().includes(search.toLowerCase()) ||
      s.city.toLowerCase().includes(search.toLowerCase()) ||
      s.mainProducts.some((p) => p.toLowerCase().includes(search.toLowerCase()));
    const matchesCountry = country ? s.country === country : true;
    const matchesLevel = level ? s.verificationLevel === level : true;
    return matchesSearch && matchesCountry && matchesLevel;
  });

  return (
    <div id="suppliers-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Verified Global Supply Chain
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Textile Mills & Direct Factory Directory
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mt-1">
            Connect with audited weaving mills, knitwear manufacturers, dyeing units, and yarn spinners across Surat, Tiruppur, Bursa, and Dhaka.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by mill name, city, or product..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          <div>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
            >
              <option value="">All Countries & Production Hubs</option>
              <option value="India">India (Surat / Tiruppur / Bhilwara)</option>
              <option value="Turkey">Turkey (Bursa / Istanbul)</option>
              <option value="Bangladesh">Bangladesh (Dhaka)</option>
              <option value="Vietnam">Vietnam (Ho Chi Minh)</option>
              <option value="United States">United States</option>
            </select>
          </div>

          <div>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
            >
              <option value="">All Verification Tiers</option>
              <option value="ENTERPRISE">Enterprise Mill (ISO + Factory Inspected)</option>
              <option value="VERIFIED_PLUS">Verified Plus (Premises & Tax Audited)</option>
              <option value="VERIFIED">Verified Supplier (GST / Tax Checked)</option>
            </select>
          </div>
        </div>

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((supplier) => (
            <SupplierCard
              key={supplier.id}
              supplier={supplier}
              onSelectSupplier={(s) => onNavigate('supplier-detail', { supplierId: s.id })}
              onContactSupplier={onContactSupplier}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
