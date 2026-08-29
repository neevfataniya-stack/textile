import React from 'react';
import { useWishlist } from '../../context/WishlistContext';
import { useCurrency } from '../../context/CurrencyContext';
import { useCart } from '../../context/CartContext';
import { X, Trash2, ShoppingCart, Star, Check, ExternalLink } from 'lucide-react';
import { VerificationBadge } from '../common/Badge';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct?: (product: any) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  const { comparedProducts, removeFromCompare, clearCompare } = useWishlist();
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();

  if (!isOpen || comparedProducts.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div
        id="compare-modal-dialog"
        className="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Side-by-Side Product Comparison ({comparedProducts.length}/4)
            </h3>
            <p className="text-xs text-slate-500">
              Compare yarn count, GSM, wholesale pricing, certifications, and mill origins
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={clearCompare}
              className="text-xs text-rose-600 hover:underline flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="flex-1 overflow-x-auto p-6">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="p-3 w-44 font-bold text-slate-400 uppercase text-[10px]">Specifications</th>
                {comparedProducts.map((p) => (
                  <th key={p.id} className="p-3 w-64 min-w-[200px] align-top">
                    <div className="relative group">
                      <button
                        onClick={() => removeFromCompare(p.id)}
                        className="absolute top-1 right-1 p-1 bg-white/80 dark:bg-slate-800/80 rounded-full text-slate-400 hover:text-rose-600 shadow"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-2">
                        <img src={p.images[0]} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="font-bold text-slate-900 dark:text-white line-clamp-2 mb-1">
                        {p.name}
                      </div>
                      <div className="text-[10px] text-slate-500 mb-2">
                        {p.supplierName} ({p.countryOfOrigin})
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              <tr>
                <td className="p-3 font-semibold text-slate-500">Wholesale Price</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 font-bold text-blue-600 dark:text-blue-400 text-sm">
                    {formatPrice(p.wholesalePrice)} <span className="text-xs text-slate-400 font-normal">/{p.unit}</span>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">Sample Price</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 text-slate-700 dark:text-slate-300">
                    {formatPrice(p.retailPrice)} /{p.unit}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">MOQ (Min Order)</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 font-semibold text-slate-900 dark:text-white">
                    {p.moq} {p.unit}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">GSM / Density</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 font-mono font-bold text-slate-800 dark:text-slate-200">
                    {p.gsm} g/m²
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">Composition</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 text-slate-700 dark:text-slate-300">
                    {p.composition}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">Fabric Width</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 text-slate-700 dark:text-slate-300">
                    {p.width}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">Production Lead Time</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 text-slate-700 dark:text-slate-300">
                    {p.leadTime}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">Certifications</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 text-emerald-600 font-medium">
                    {p.certifications?.join(', ') || 'Standard Compliance'}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">Rating</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3">
                    <div className="flex items-center text-amber-500 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-current mr-1" />
                      {p.rating.toFixed(1)} ({p.reviewCount})
                    </div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-slate-500">Action</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3">
                    <button
                      onClick={() => {
                        addToCart(p, p.moq);
                      }}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Order MOQ</span>
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
