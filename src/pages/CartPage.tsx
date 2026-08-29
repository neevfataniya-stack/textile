import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { ActivePage, CartItem } from '../types';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Building2,
  Tag,
  Check,
} from 'lucide-react';

interface CartPageProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    shippingCost,
    discount,
    appliedCoupon,
    applyCoupon,
    total,
    sellerGroups,
  } = useCart();
  const { formatPrice } = useCurrency();

  const [couponCode, setCouponCode] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCoupon(couponCode.trim().toUpperCase());
    alert(res.message);
  };

  if (items.length === 0) {
    return (
      <div id="cart-page-empty" className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-600 flex items-center justify-center">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Your Sourcing Cart is Empty</h2>
        <p className="text-xs text-slate-500 max-w-sm">
          Explore thousands of verified fabrics, yarns and garments directly from certified mills in Surat, Tiruppur and Bursa.
        </p>
        <button
          onClick={() => onNavigate('marketplace')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2"
        >
          <span>Explore Fabric Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div id="cart-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Sourcing & Sample Cart ({items.length} item{items.length > 1 ? 's' : ''})
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Review your sample orders, wholesale fabric rolls, and volume pricing.
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-rose-600 hover:underline flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Cart</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List Grouped by Supplier (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            {sellerGroups.map((group) => (
              <div
                key={group.supplierId}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm"
              >
                {/* Supplier Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-600" />
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {group.supplierName} ({group.supplierCity}, {group.supplierCountry})
                    </span>
                  </div>
                  <span className="text-[11px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded font-semibold">
                    Direct Mill Fulfillment
                  </span>
                </div>

                {/* Items from this supplier */}
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {group.items.map((item) => {
                    const isBelowMoq = item.quantity < item.product.moq;
                    return (
                      <div key={item.id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-700">
                            <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-tight">
                              {item.product.name}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 mt-1">
                              <span>Color: {item.selectedColor || 'Standard'}</span>
                              <span>•</span>
                              <span>GSM: {item.product.gsm} g/m²</span>
                              <span>•</span>
                              <span className={isBelowMoq ? 'text-amber-600 font-semibold' : 'text-blue-600 font-semibold'}>
                                {isBelowMoq ? `Sample Tier (<${item.product.moq})` : `Wholesale Tier (≥${item.product.moq})`}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1 font-mono">
                              {formatPrice(item.unitPrice)} /{item.product.unit}
                            </div>
                          </div>
                        </div>

                        {/* Quantity controls & total */}
                        <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                          <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 p-1">
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity - (item.quantity > 50 ? 50 : 1))}
                              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.productId, Math.max(1, Number(e.target.value)))}
                              className="w-16 text-center bg-transparent border-none text-xs font-bold font-mono text-slate-900 dark:text-white outline-none"
                            />
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + (item.quantity >= 50 ? 50 : 1))}
                              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <div className="font-bold text-sm text-slate-900 dark:text-white font-mono">
                              {formatPrice(item.totalPrice)}
                            </div>
                            <button
                              onClick={() => removeFromCart(item.productId)}
                              className="text-[11px] text-rose-500 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary & Escrow Checkout (1 Col) */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-sm sticky top-28">
              <h2 className="text-base font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
                Order Summary & Trade Terms
              </h2>

              {/* Promo code form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Promo (TEXTILE10, BULK20)"
                  className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white uppercase outline-none"
                />
                <button
                  type="submit"
                  className="bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors shrink-0"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 font-semibold">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Promo Code {appliedCoupon} Applied!</span>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Gross Order Value:</span>
                  <span className="font-mono font-medium text-slate-900 dark:text-white">{formatPrice(subtotal)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Coupon Discount:</span>
                    <span className="font-mono">-{formatPrice(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-500">
                  <span>Estimated Freight / Sample Courier:</span>
                  <span className="font-mono font-medium text-slate-900 dark:text-white">
                    {shippingCost === 0 ? 'Free Shipping' : formatPrice(shippingCost)}
                  </span>
                </div>

                <div className="flex justify-between text-slate-500">
                  <span>Trade Escrow Fee:</span>
                  <span className="text-emerald-600 font-semibold">0.00 (Platform Covered)</span>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">Estimated Payable:</span>
                  <span className="text-xl font-extrabold text-blue-700 dark:text-blue-400 font-mono">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              {/* Proceed to Checkout CTA */}
              <button
                onClick={() => onNavigate('checkout')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <span>Proceed to Escrow Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Trade Assurance Badge */}
              <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200 dark:border-blue-800 flex items-start gap-2.5 text-[11px] text-blue-900 dark:text-blue-200">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Global Trade Escrow:</strong> Your funds are held securely until pre-shipment quality verification is approved.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
