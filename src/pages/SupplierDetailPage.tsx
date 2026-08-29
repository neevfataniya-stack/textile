import React, { useState, useEffect } from 'react';
import { SupplierProfile, Product, ActivePage } from '../types';
import { api } from '../services/api';
import { ProductCard } from '../components/common/ProductCard';
import { VerificationBadge } from '../components/common/Badge';
import {
  Building2,
  MapPin,
  Calendar,
  Users,
  Star,
  MessageSquare,
  ShieldCheck,
  Send,
  Award,
  Package,
  ArrowLeft,
  Share2,
} from 'lucide-react';

interface SupplierDetailPageProps {
  supplierId: string;
  onNavigate: (page: ActivePage, payload?: any) => void;
  onQuickView: (product: Product) => void;
  onOpenRFQ: (product?: Product) => void;
  onContactSupplier: (supplier: SupplierProfile) => void;
}

export const SupplierDetailPage: React.FC<SupplierDetailPageProps> = ({
  supplierId,
  onNavigate,
  onQuickView,
  onOpenRFQ,
  onContactSupplier,
}) => {
  const [supplier, setSupplier] = useState<SupplierProfile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSupplierProfile();
  }, [supplierId]);

  const fetchSupplierProfile = async () => {
    setLoading(true);
    try {
      const [supRes, prodRes] = await Promise.all([
        api.getSupplier(supplierId),
        api.getProducts({ supplierId }),
      ]);

      if (supRes.success) {
        setSupplier(supRes.supplier);
      }
      if (prodRes.success) {
        setProducts(prodRes.products);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !supplier) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div id="supplier-detail-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Mill Hero Banner Card */}
        <div className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {/* Cover background */}
          <div className="h-44 sm:h-56 w-full bg-slate-800 relative">
            <img
              src={supplier.coverImage || supplier.logo}
              alt=""
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          </div>

          <div className="p-6 relative -mt-16 sm:-mt-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white dark:bg-slate-800 border-4 border-white dark:border-slate-900 overflow-hidden shadow-lg shrink-0">
                <img src={supplier.logo} alt={supplier.companyName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {supplier.companyName}
                  </h1>
                  <VerificationBadge level={supplier.verificationLevel} size="md" />
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {supplier.city}, {supplier.country}
                  </span>
                  <span>•</span>
                  <span>Est. {supplier.yearEstablished}</span>
                  <span>•</span>
                  <span className="text-amber-500 font-bold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {supplier.rating.toFixed(1)} ({supplier.reviewCount} reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
              <button
                onClick={() => onContactSupplier(supplier)}
                className="flex-1 md:flex-initial bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Direct with Mill</span>
              </button>

              <button
                onClick={() => onOpenRFQ()}
                className="flex-1 md:flex-initial border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Send className="w-4 h-4 text-blue-600" />
                <span>Send Custom RFQ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Storefront Overview & Factory Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              About the Mill & Production Capabilities
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {supplier.description}
            </p>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-bold text-slate-900 dark:text-white mb-2">Main Product Specializations:</div>
              <div className="flex flex-wrap gap-2">
                {supplier.mainProducts.map((p, i) => (
                  <span key={i} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-lg">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Audit Metrics */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Factory Audit & Compliance
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-400">Monthly Capacity:</span>
                <span className="font-bold text-slate-900 dark:text-white">{supplier.productionCapacity}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-400">Response Time:</span>
                <span className="font-bold text-emerald-600">{supplier.responseTime}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-400">Workforce:</span>
                <span className="font-bold text-slate-900 dark:text-white">{supplier.employees} Specialists</span>
              </div>
              <div className="py-1.5">
                <span className="text-slate-400 block mb-1.5">Verified Quality Certifications:</span>
                <div className="flex flex-wrap gap-1.5">
                  {supplier.certifications.map((c, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800 flex items-center gap-1"
                    >
                      <Award className="w-3 h-3" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mill's Marketplace Catalog */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Mill Catalog & Available Fabric Rolls ({products.length})
            </h2>
            <p className="text-xs text-slate-500">
              Direct factory pricing with sample cuts and container bulk pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={(p) => onNavigate('product-detail', { productId: p.id })}
                onQuickView={onQuickView}
                onOpenRFQ={onOpenRFQ}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
