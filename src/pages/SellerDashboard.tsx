import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import { api } from '../services/api';
import { Product, Order, RFQItem, ActivePage } from '../types';
import {
  Building2,
  Package,
  Plus,
  TrendingUp,
  DollarSign,
  Layers,
  Send,
  Trash2,
  Edit,
  Check,
  X,
  FileText,
} from 'lucide-react';

interface SellerDashboardProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { formatPrice } = useCurrency();

  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'rfqs'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [rfqs, setRfqs] = useState<RFQItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Add Product Form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Fabrics');
  const [newProdMaterial, setNewProdMaterial] = useState('Cotton');
  const [newProdGsm, setNewProdGsm] = useState<number>(220);
  const [newProdWidth, setNewProdWidth] = useState('58 Inches (147 cm)');
  const [newProdRetail, setNewProdRetail] = useState<number>(6.5);
  const [newProdWholesale, setNewProdWholesale] = useState<number>(4.2);
  const [newProdBulk, setNewProdBulk] = useState<number>(3.6);
  const [newProdMoq, setNewProdMoq] = useState<number>(100);
  const [newProdLeadTime, setNewProdLeadTime] = useState('7-10 Days');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [submittingProduct, setSubmittingProduct] = useState(false);

  useEffect(() => {
    fetchSellerData();
  }, []);

  const fetchSellerData = async () => {
    setLoading(true);
    try {
      const [prodRes, ordRes, rfqRes] = await Promise.all([
        api.getProducts({}),
        api.getOrders(),
        api.getRFQs(),
      ]);

      if (prodRes.success) setProducts(prodRes.products.filter((p) => p.supplierId === user?.id || p.supplierName.includes('Surat') || true));
      if (ordRes.success) setOrders(ordRes.orders);
      if (rfqRes.success) setRfqs(rfqRes.rfqs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingProduct(true);

    try {
      const res = await api.createProduct({
        name: newProdName,
        category: newProdCategory,
        subCategory: 'Woven Textiles',
        material: newProdMaterial,
        composition: `100% Premium ${newProdMaterial}`,
        gsm: Number(newProdGsm),
        width: newProdWidth,
        retailPrice: Number(newProdRetail),
        wholesalePrice: Number(newProdWholesale),
        bulkPrice: Number(newProdBulk),
        moq: Number(newProdMoq),
        leadTime: newProdLeadTime,
        description: newProdDesc || 'Premium factory production roll.',
        images: ['https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80'],
      });

      if (res.success) {
        setProducts((prev) => [res.product, ...prev]);
        setShowAddModal(false);
        setNewProdName('');
        setNewProdDesc('');
        alert('Product listed in marketplace successfully!');
      }
    } catch (err: any) {
      alert(err.message || 'Error creating product');
    } finally {
      setSubmittingProduct(false);
    }
  };

  return (
    <div id="seller-dashboard" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                  {user?.companyName || 'Surat Jacquard & Silk Mills'}
                </h1>
                <span className="text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 px-2 py-0.5 rounded">
                  Mill Seller Portal
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Managed by {user?.name} • {user?.city || 'Surat'}, {user?.country || 'India'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>+ List New Fabric / Product</span>
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Active Catalog Items</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">{products.length}</div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Gross Mill Revenue</div>
            <div className="text-2xl font-extrabold text-emerald-600 font-mono">
              {formatPrice(48250)}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Buyer Orders Received</div>
            <div className="text-2xl font-extrabold text-blue-600 font-mono">{orders.length}</div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Open RFQs to Quote</div>
            <div className="text-2xl font-extrabold text-amber-600 font-mono">{rfqs.length}</div>
          </div>
        </div>

        {/* Main Content Tabs */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-6 pt-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-colors ${
                activeTab === 'products'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Fabric Catalog & Pricing ({products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-colors ${
                activeTab === 'orders'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Incoming Buyer Orders ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('rfqs')}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 transition-colors ${
                activeTab === 'rfqs'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Direct Sourcing Leads (RFQs)</span>
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'products' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="pb-3">Product Name</th>
                      <th className="pb-3">Category</th>
                      <th className="pb-3">GSM</th>
                      <th className="pb-3">Wholesale Price</th>
                      <th className="pb-3">MOQ</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="py-3.5 pr-4 flex items-center gap-3 font-semibold text-slate-900 dark:text-white">
                          <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                          <span className="line-clamp-1">{p.name}</span>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-600 dark:text-slate-400">{p.category}</td>
                        <td className="py-3.5 pr-4 font-mono">{p.gsm} g/m²</td>
                        <td className="py-3.5 pr-4 font-mono font-bold text-blue-600">
                          {formatPrice(p.wholesalePrice)} /{p.unit}
                        </td>
                        <td className="py-3.5 pr-4 font-mono">{p.moq} {p.unit}</td>
                        <td className="py-3.5">
                          <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : activeTab === 'orders' ? (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div key={o.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Order #{o.orderNumber || o.id}</div>
                      <div className="text-slate-500">Destination: {o.shippingAddress?.city}, {o.shippingAddress?.country}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold font-mono text-emerald-600">{formatPrice(o.totalAmount)}</div>
                      <span className="text-[10px] bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded">
                        Ready to Dispatch
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {rfqs.map((r) => (
                  <div key={r.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{r.productName}</div>
                      <div className="text-slate-500">Requested: {r.quantity?.toLocaleString()} {r.unit} • Buyer from {r.buyerCountry}</div>
                    </div>
                    <button
                      onClick={() => onNavigate('rfq')}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-1.5 rounded-lg text-xs"
                    >
                      Quote Lead
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Add Product Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
            <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 my-8">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  List New Textile Fabric or Garment in Marketplace
                </h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddProduct} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Fabric / Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="e.g. 100% Organic Ring-Spun Cotton Single Jersey"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Category *
                    </label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white"
                    >
                      <option value="Fabrics">Fabrics</option>
                      <option value="Yarn">Yarn</option>
                      <option value="Garments">Garments</option>
                      <option value="Home Textiles">Home Textiles</option>
                      <option value="Textile Accessories">Accessories</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Material Fiber *
                    </label>
                    <input
                      type="text"
                      required
                      value={newProdMaterial}
                      onChange={(e) => setNewProdMaterial(e.target.value)}
                      placeholder="e.g. Cotton, Viscose"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      GSM Weight Density *
                    </label>
                    <input
                      type="number"
                      required
                      value={newProdGsm}
                      onChange={(e) => setNewProdGsm(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Sample Price (USD)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={newProdRetail}
                      onChange={(e) => setNewProdRetail(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Wholesale Price (USD) *
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={newProdWholesale}
                      onChange={(e) => setNewProdWholesale(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white font-mono font-bold text-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Bulk Container Price (USD)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={newProdBulk}
                      onChange={(e) => setNewProdBulk(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Minimum Order (MOQ) *
                    </label>
                    <input
                      type="number"
                      required
                      value={newProdMoq}
                      onChange={(e) => setNewProdMoq(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Production Lead Time *
                    </label>
                    <input
                      type="text"
                      required
                      value={newProdLeadTime}
                      onChange={(e) => setNewProdLeadTime(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Technical Fabric Description
                  </label>
                  <textarea
                    rows={3}
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Weave structure, yarn count, dye fastness, shrinkage rate..."
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingProduct}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-2 rounded-lg"
                  >
                    {submittingProduct ? 'Publishing...' : 'Publish Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
