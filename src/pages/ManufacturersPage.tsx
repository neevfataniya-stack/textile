import React from 'react';
import { SupplierProfile, ActivePage } from '../types';
import { SupplierCard } from '../components/common/SupplierCard';
import { Factory, ShieldCheck, Award, Layers, Users } from 'lucide-react';

interface ManufacturersPageProps {
  suppliers: SupplierProfile[];
  onNavigate: (page: ActivePage, payload?: any) => void;
  onContactSupplier: (supplier: SupplierProfile) => void;
}

export const ManufacturersPage: React.FC<ManufacturersPageProps> = ({
  suppliers,
  onNavigate,
  onContactSupplier,
}) => {
  const manufacturers = suppliers.filter(
    (s) =>
      s.businessType === 'Manufacturer' ||
      s.businessType === 'Mill' ||
      s.verificationLevel === 'MANUFACTURER_VERIFIED' ||
      s.verificationLevel === 'PREMIUM_SUPPLIER'
  );

  return (
    <div id="manufacturers-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            OEM & ODM Garment Factories
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Global Textile Manufacturers & Contract Production
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mt-1">
            Find certified garment cut-and-sew facilities, spinning plants, and industrial dyeing units ready for private label manufacturing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {manufacturers.map((m) => (
            <SupplierCard
              key={m.id}
              supplier={m}
              onSelectSupplier={(s) => onNavigate('supplier-detail', { supplierId: s.id })}
              onContactSupplier={onContactSupplier}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
