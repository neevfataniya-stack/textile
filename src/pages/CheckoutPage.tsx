import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { ActivePage, CartItem } from '../types';
import {
  ShieldCheck,
  CreditCard,
  Building2,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface CheckoutPageProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { items, subtotal, shippingCost, discount, total, clearCart } = useCart();
  const { formatPrice } = useCurrency();
  const { user } = useAuth();

  // Form State
  const [name, setName] = useState(user?.name || 'Rajesh Malhotra');
  const [company, setCompanyName] = useState(user?.companyName || 'Malhotra Garments Pvt Ltd');
  const [email, setEmail] = useState(user?.email || 'sourcing@malhotragarments.com');
  const [phone, setPhone] = useState('+91 98251 12345');

  // Address
  const [street, setStreet] = useState('Plot 45, Ring Road Industrial Area');
  const [city, setCity] = useState('Mumbai');
  const [state, setState] = useState('Maharashtra');
  const [country, setCountry] = useState('India');
  const [zip, setZip] = useState('400001');

  // Payment
  const [paymentMethod, setPaymentMethod] = useState<'ESCROW_UPI' | 'ESCROW_CARD' | 'LETTER_OF_CREDIT' | 'SWIFT_WIRE'>('ESCROW_UPI');
  const [shippingMethod, setShippingMethod] = useState('Express Road Freight');
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState<any>(null);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);

    try {
      const res = await api.createOrder({
        items: items.map((i) => ({
          productId: i.productId,
          productName: i.product.name,
          productImage: i.product.images[0],
          supplierId: i.product.supplierId,
          supplierName: i.product.supplierName,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
          totalPrice: i.totalPrice,
          unit: i.product.unit,
          selectedColor: i.selectedColor,
          status: 'PENDING',
        })),
        shippingAddress: {
          fullName: name,
          address: street,
          city,
          state,
          country,
          postalCode: zip,
        },
        paymentMethod,
        subtotal,
        tax: 0,
        shippingCost,
        discount,
        totalAmount: total,
        currency: 'USD',
      });

      if (res.success) {
        setOrderComplete(res.order);
        clearCart();
      }
    } catch (err: any) {
      alert(err.message || 'Error processing order');
    } finally {
      setLoading(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2 max-w-md">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Trade Order Placed Successfully!
          </h1>
          <p className="text-xs text-slate-500">
            Order Reference: <span className="font-mono font-bold text-slate-900 dark:text-white">{orderComplete.orderNumber || orderComplete.id}</span>
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
            Your payment is safely held in <strong>Global Textile Trade Escrow</strong>. Mills have received production dispatch instructions.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => onNavigate('buyer-dashboard')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl text-xs"
          >
            Go to Buyer Dashboard & Tracking
          </button>
          <button
            onClick={() => onNavigate('marketplace')}
            className="border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold px-5 py-2.5 rounded-xl text-xs"
          >
            Continue Sourcing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="checkout-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Global Trade Escrow Checkout
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete your order with protected payment and mill quality assurance.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Form: Delivery & Payment Details (2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Buyer Contact & Company */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>Buyer & Business Contact</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Company / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Destination */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-600" />
                <span>Delivery Warehouse / Factory Destination</span>
              </h2>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Street Address & Building *
                  </label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      State / Province *
                    </label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Country *
                    </label>
                    <input
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Postal / ZIP *
                    </label>
                    <input
                      type="text"
                      required
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Trade Escrow Payment Method</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  onClick={() => setPaymentMethod('ESCROW_UPI')}
                  className={`p-4 rounded-xl border-2 cursor-pointer flex items-center gap-3 transition-colors ${
                    paymentMethod === 'ESCROW_UPI'
                      ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <input type="radio" name="pay" checked={paymentMethod === 'ESCROW_UPI'} readOnly />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">UPI / Net Banking (Instant Escrow)</div>
                    <div className="text-[10px] text-slate-400">Zero fees • Immediate mill confirmation</div>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod('ESCROW_CARD')}
                  className={`p-4 rounded-xl border-2 cursor-pointer flex items-center gap-3 transition-colors ${
                    paymentMethod === 'ESCROW_CARD'
                      ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <input type="radio" name="pay" checked={paymentMethod === 'ESCROW_CARD'} readOnly />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">International Business Card / Visa / MC</div>
                    <div className="text-[10px] text-slate-400">Global multi-currency checkout</div>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod('LETTER_OF_CREDIT')}
                  className={`p-4 rounded-xl border-2 cursor-pointer flex items-center gap-3 transition-colors ${
                    paymentMethod === 'LETTER_OF_CREDIT'
                      ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <input type="radio" name="pay" checked={paymentMethod === 'LETTER_OF_CREDIT'} readOnly />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">Letter of Credit (LC at Sight)</div>
                    <div className="text-[10px] text-slate-400">For orders &gt; $5,000 container loads</div>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod('SWIFT_WIRE')}
                  className={`p-4 rounded-xl border-2 cursor-pointer flex items-center gap-3 transition-colors ${
                    paymentMethod === 'SWIFT_WIRE'
                      ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <input type="radio" name="pay" checked={paymentMethod === 'SWIFT_WIRE'} readOnly />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">SWIFT Bank Wire</div>
                    <div className="text-[10px] text-slate-400">Direct international trade transfer</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Summary (1 Col) */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm sticky top-28">
              <h2 className="text-base font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
                Order Review ({items.length} items)
              </h2>

              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white line-clamp-1">{item.product.name}</div>
                      <div className="text-[11px] text-slate-400">
                        {item.quantity} {item.product.unit} × {formatPrice(item.unitPrice)}
                      </div>
                    </div>
                    <div className="font-mono font-bold text-slate-900 dark:text-white">
                      {formatPrice(item.totalPrice)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal:</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount:</span>
                    <span className="font-mono">-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Freight Delivery:</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">
                    {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">Total Amount:</span>
                  <span className="text-xl font-extrabold text-blue-700 dark:text-blue-400 font-mono">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Lock className="w-4 h-4" />
                <span>{loading ? 'Securing Funds in Escrow...' : `Pay & Authorize Order (${formatPrice(total)})`}</span>
              </button>

              <div className="text-[10px] text-slate-400 text-center leading-relaxed">
                By placing this order, you authorize Global Textile Trade Escrow terms and mill manufacturing agreements.
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
