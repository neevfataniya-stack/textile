import React from 'react';
import { VerificationLevel } from '../../types';
import { ShieldCheck, CheckCircle2, Award, Building2, Sparkles } from 'lucide-react';

interface BadgeProps {
  level?: VerificationLevel;
  className?: string;
  size?: 'sm' | 'md';
}

export const VerificationBadge: React.FC<BadgeProps> = ({ level, className = '', size = 'sm' }) => {
  if (!level) return null;

  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1';

  switch (level) {
    case 'PREMIUM_SUPPLIER':
      return (
        <span
          id="badge-premium-supplier"
          className={`inline-flex items-center gap-1 font-semibold rounded-full bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700/50 ${sizeClass} ${className}`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          Premium Supplier
        </span>
      );
    case 'MANUFACTURER_VERIFIED':
      return (
        <span
          id="badge-manufacturer-verified"
          className={`inline-flex items-center gap-1 font-semibold rounded-full bg-blue-100 text-blue-900 border border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-700/50 ${sizeClass} ${className}`}
        >
          <Building2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          Mill / Manufacturer
        </span>
      );
    case 'BUSINESS_VERIFIED':
      return (
        <span
          id="badge-business-verified"
          className={`inline-flex items-center gap-1 font-semibold rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700/50 ${sizeClass} ${className}`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          Business Verified
        </span>
      );
    case 'VERIFIED_SELLER':
      return (
        <span
          id="badge-verified-seller"
          className={`inline-flex items-center gap-1 font-semibold rounded-full bg-teal-100 text-teal-900 border border-teal-300 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-700/50 ${sizeClass} ${className}`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          Verified Seller
        </span>
      );
    default:
      return (
        <span
          id="badge-new-seller"
          className={`inline-flex items-center gap-1 font-medium rounded-full bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 ${sizeClass} ${className}`}
        >
          <Award className="w-3.5 h-3.5 text-slate-500" />
          New Seller
        </span>
      );
  }
};
