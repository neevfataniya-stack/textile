import React, { useState } from 'react';
import { Product, ActivePage } from '../types';
import { ProductCard } from '../components/common/ProductCard';
import { useCurrency } from '../context/CurrencyContext';
import { Package, Truck, ShieldCheck, Scale, ArrowRight, Send, Layers, CheckCircle2 } from 'lucide-react';

interface WholesalePageProps {
  products: Product[];
  onNavigate: (page: ActivePage, payload?: any) => void;
  onQuickView: (product: Product) => void;
  onOpenRFQ: (product?: Product) => void;
}

export const WholesalePage: React.FC<WholesalePageProps> = ({
  products,
  onNavigate,
  onQuickView,
  onOpenRFQ,
}) => {
  const { formatPrice } = useCurrency();
  const [containerType, setContainerType] = useState<'20ft' | '40ft_hq'>('20ft');
  const [estimatedMeters, setEstimatedMeters] = useState(25000);
  const [avgPricePerMeter, setAvgPricePerMeter] = useState(4.5);

  const totalCost = estimatedMeters * avgPricePerMeter;
  const containerSavings = totalCost * 0.28; // 28% wholesale container discount

  const wholesaleProducts = products.filter((p) => (p.bulkPrice || p.moq >= 200));

  return (
    <div id="wholesale-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Wholesale Container Hero */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 p-8 sm:p-12 text-white border border-blue-900/60 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="bg-amber-500 text-slate-950 text-[11px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">
              Container Load Wholesale Trade
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Direct Mill Sourcing for Importers & Large Fashion Brands
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Consolidate full container loads (20ft / 40ft HQ) directly from certified spinning and weaving mills in India, Turkey, Bangladesh and Vietnam. Enjoy Letters of Credit (LC) payment terms and full pre-shipment quality assurance.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onOpenRFQ()}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Post Container Load RFQ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Container Volume Savings Estimator */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Interactive ROI Tool
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Container Volume Cost & Savings Estimator
            </h2>
            <p className="text-xs text-slate-500">
              Calculate projected factory direct savings when procuring via 20ft or 40ft HQ ocean containers versus standard retail distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Container Capacity Size
              </label>
              <select
                value={containerType}
                onChange={(e) => {
                  const val = e.target.value as '20ft' | '40ft_hq';
                  setContainerType(val);
                  setEstimatedMeters(val === '20ft' ? 25000 : 55000);
                }}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
              >
                <option value="20ft">20ft Ocean Container (~25,000 to 30,000 Meters)</option>
                <option value="40ft_hq">40ft HQ High-Cube Container (~55,000 to 65,000 Meters)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Estimated Volume ({containerType === '20ft' ? 'Meters / Yards' : 'Meters / Yards'})
              </label>
              <input
                type="number"
                value={estimatedMeters}
                onChange={(e) => setEstimatedMeters(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white font-mono"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Target Fabric Price / Meter (USD)
              </label>
              <input
                type="number"
                step="0.1"
                value={avgPricePerMeter}
                onChange={(e) => setAvgPricePerMeter(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white font-mono"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-200 dark:border-blue-800 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Total Factory Order Value</div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
                {formatPrice(totalCost)}
              </div>
            </div>

            <div>
              <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">Projected Direct Mill Savings</div>
              <div className="text-2xl font-extrabold text-emerald-600 font-mono mt-1">
                {formatPrice(containerSavings)} (28%)
              </div>
            </div>

            <div className="flex items-center justify-center">
              <button
                onClick={() => onOpenRFQ()}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-3 rounded-xl transition-colors shadow-sm"
              >
                Inquire Container Roll Quotes
              </button>
            </div>
          </div>
        </div>

        {/* Featured Wholesale Bulk Products */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Container & High MOQ Fabric Lots Ready to Ship
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wholesaleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onOpenRFQ={onOpenRFQ}
                onSelectProduct={(p) => onNavigate('product-detail', { productId: p.id })}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
