import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import { api } from '../services/api';
import { Order, RFQItem, ActivePage } from '../types';
import {
  Package,
  FileText,
  Clock,
  CheckCircle2,
  Truck,
  Heart,
  MessageSquare,
  ChevronRight,
  ShieldCheck,
  Building2,
  ExternalLink,
} from 'lucide-react';

interface BuyerDashboardProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
  onOpenRFQ: () => void;
}

export const BuyerDashboard: React.FC<BuyerDashboardProps> = ({ onNavigate, onOpenRFQ }) => {
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState<'orders' | 'rfqs'>('orders');

  const [orders, setOrders] = useState<Order[]>([]);
  const [rfqs, setRfqs] = useState<RFQItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBuyerData();
  }, []);

  const fetchBuyerData = async () => {
    setLoading(true);
    try {
      const [ordersRes, rfqsRes] = await Promise.all([
        api.getOrders(),
        api.getRFQs(),
      ]);

      if (ordersRes.success) setOrders(ordersRes.orders);
      if (rfqsRes.success) setRfqs(rfqsRes.rfqs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="buyer-dashboard" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* User Banner */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
              {user?.name?.charAt(0) || 'B'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
                <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded">
                  Buyer Account
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {user?.companyName || 'Fashion Brand / Importer'} • {user?.city}, {user?.country}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenRFQ}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
            >
              + Post New Sourcing RFQ
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Total Orders Placed</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">{orders.length}</div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Active RFQs</div>
            <div className="text-2xl font-extrabold text-blue-600 font-mono">{rfqs.length}</div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Escrow Protected Spend</div>
            <div className="text-2xl font-extrabold text-emerald-600 font-mono">
              {formatPrice(orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Trade Assurance</div>
            <div className="text-sm font-bold text-emerald-600 flex items-center gap-1 mt-1">
              <ShieldCheck className="w-4 h-4" /> 100% Protected
            </div>
          </div>
        </div>

        {/* Tabs & Main Content */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {/* Tab Navigation */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-6 pt-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-colors ${
                activeTab === 'orders'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Orders & Fabric Shipments ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('rfqs')}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-colors ${
                activeTab === 'rfqs'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>My Sourcing RFQs ({rfqs.length})</span>
            </button>
          </div>

          {/* Tab Body */}
          <div className="p-6">
            {activeTab === 'orders' ? (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs">
                    No orders placed yet. Explore the marketplace catalog to order samples or wholesale rolls.
                  </div>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-700">
                        <div>
                          <span className="font-mono font-bold text-xs text-slate-900 dark:text-white">
                            Order #{order.orderNumber || order.id}
                          </span>
                          <span className="text-slate-400 text-xs ml-2">
                            • Placed on {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-semibold px-2.5 py-0.5 rounded">
                            {order.orderStatus}
                          </span>
                          <span className="text-xs bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold px-2.5 py-0.5 rounded">
                            Payment: {order.paymentStatus}
                          </span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs">
                            <div>
                              <span className="font-semibold text-slate-900 dark:text-white">{item.productName}</span>
                              <span className="text-slate-400 ml-2">({item.supplierName})</span>
                            </div>
                            <div className="font-mono text-slate-700 dark:text-slate-300">
                              {item.quantity} {item.unit} × {formatPrice(item.unitPrice)}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs">
                        <span className="text-slate-500">
                          Destination: {order.shippingAddress?.city}, {order.shippingAddress?.country}
                        </span>
                        <span className="font-mono font-extrabold text-blue-600 dark:text-blue-400 text-sm">
                          Total: {formatPrice(order.totalAmount)}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              /* RFQ List */
              <div className="space-y-4">
                {rfqs.map((rfq) => (
                  <div
                    key={rfq.id}
                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">{rfq.productName}</h3>
                      <span className="text-xs bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded font-semibold">
                        {rfq.quotesCount || 0} Mill Quotes
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">
                      Volume: {rfq.quantity?.toLocaleString()} {rfq.unit} • Category: {rfq.category} • Delivery: {rfq.deliveryDate ? new Date(rfq.deliveryDate).toLocaleDateString() : 'Immediate'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
