import React from 'react';
import { SupplierProfile } from '../../types';
import { VerificationBadge } from './Badge';
import { Building2, MapPin, Calendar, Users, Star, MessageSquare, ExternalLink, Award } from 'lucide-react';

interface SupplierCardProps {
  supplier: SupplierProfile;
  onSelectSupplier?: (supplier: SupplierProfile) => void;
  onContactSupplier?: (supplier: SupplierProfile) => void;
}

export const SupplierCard: React.FC<SupplierCardProps> = ({
  supplier,
  onSelectSupplier,
  onContactSupplier,
}) => {
  return (
    <div
      id={`supplier-card-${supplier.id}`}
      className="group relative flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:shadow-xl transition-all duration-200 overflow-hidden"
    >
      {/* Banner / Header Image */}
      <div className="relative h-28 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img
          src={supplier.coverImage || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80'}
          alt={supplier.companyName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Established Year & Type badge */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <span className="bg-black/60 backdrop-blur-md text-white text-[11px] font-medium px-2 py-0.5 rounded">
            Est. {supplier.yearEstablished}
          </span>
          <span className="bg-blue-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded">
            {supplier.businessType}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 p-4 pt-0 relative">
        {/* Logo overlapping banner */}
        <div className="flex items-end justify-between -mt-8 mb-3">
          <div className="w-16 h-16 rounded-xl border-2 border-white dark:border-slate-900 bg-white dark:bg-slate-800 overflow-hidden shadow-md">
            <img
              src={supplier.logo || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&auto=format&fit=crop&q=80'}
              alt={supplier.companyName}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&auto=format&fit=crop&q=80';
              }}
            />
          </div>
          <VerificationBadge level={supplier.verificationLevel} size="md" />
        </div>

        {/* Title */}
        <h3
          onClick={() => onSelectSupplier?.(supplier)}
          className="font-bold text-slate-900 dark:text-white text-base hover:text-blue-600 cursor-pointer line-clamp-1 mb-1"
        >
          {supplier.companyName}
        </h3>

        {/* Location & Response Rate */}
        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-2.5">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            {supplier.city}, {supplier.country}
          </span>
          <span>•</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">
            {supplier.responseRate} response ({supplier.responseTime})
          </span>
        </div>

        {/* Short bio */}
        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mb-3 leading-relaxed">
          {supplier.description}
        </p>

        {/* Main Products Tags */}
        <div className="flex flex-wrap gap-1 mb-3.5">
          {supplier.mainProducts.slice(0, 3).map((prod, i) => (
            <span
              key={i}
              className="text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded"
            >
              {prod}
            </span>
          ))}
          {supplier.mainProducts.length > 3 && (
            <span className="text-[11px] text-slate-400 py-0.5">
              +{supplier.mainProducts.length - 3} more
            </span>
          )}
        </div>

        {/* Certifications row */}
        {supplier.certifications && supplier.certifications.length > 0 && (
          <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 mb-3">
            <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="truncate">{supplier.certifications.join(', ')}</span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center mb-3.5 text-xs">
          <div>
            <div className="text-slate-400 text-[10px]">Monthly Cap</div>
            <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">{supplier.productionCapacity}</div>
          </div>
          <div>
            <div className="text-slate-400 text-[10px]">Staff</div>
            <div className="font-semibold text-slate-800 dark:text-slate-200">{supplier.employees}</div>
          </div>
          <div>
            <div className="text-slate-400 text-[10px]">Rating</div>
            <div className="font-semibold text-amber-600 flex items-center justify-center gap-0.5">
              <Star className="w-3 h-3 fill-current" />
              {supplier.rating.toFixed(1)}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto grid grid-cols-2 gap-2">
          <button
            id={`btn-contact-supplier-${supplier.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onContactSupplier?.(supplier);
            }}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
            <span>Chat Mill</span>
          </button>

          <button
            id={`btn-view-supplier-${supplier.id}`}
            onClick={() => onSelectSupplier?.(supplier)}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          >
            <span>View Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
