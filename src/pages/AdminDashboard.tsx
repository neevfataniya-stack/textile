import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import { api } from '../services/api';
import { ActivePage, UserRole } from '../types';
import {
  Shield,
  Users,
  Building2,
  Package,
  TrendingUp,
  DollarSign,
  Check,
  X,
  AlertCircle,
  Tag,
  Scale,
  CheckCircle2,
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { user, switchRole } = useAuth();
  const { formatPrice } = useCurrency();

  const [activeTab, setActiveTab] = useState<'stats' | 'suppliers' | 'products' | 'users' | 'disputes'>('stats');
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Mock KYC & Verification Requests
  const [kycRequests, setKycRequests] = useState([
    {
      id: 'kyc-1',
      companyName: 'Ludhiana Woolen & Knitwear Corp',
      city: 'Ludhiana, India',
      taxId: '03AABCL9876Q1Z2',
      docs: 'GST Certificate, ISO 9001, Factory Land Lease',
      status: 'PENDING',
    },
    {
      id: 'kyc-2',
      companyName: 'Bursa Velvet Weaving Mills',
      city: 'Bursa, Turkey',
      taxId: 'TR-98234710',
      docs: 'OEKO-TEX 100, Chamber of Commerce Registry',
      status: 'PENDING',
    },
  ]);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminAnalytics();
      if (res.success) {
        setAnalytics(res.stats);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveKYC = (id: string) => {
    setKycRequests((prev) => prev.map((k) => (k.id === id ? { ...k, status: 'APPROVED' } : k)));
  };

  const handleRejectKYC = (id: string) => {
    setKycRequests((prev) => prev.map((k) => (k.id === id ? { ...k, status: 'REJECTED' } : k)));
  };

  return (
    <div id="admin-dashboard" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">Global Textile Platform Administration</h1>
                <span className="text-[10px] font-bold bg-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded border border-indigo-400/30">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Full governance over marketplace transactions, mill KYCs, catalog quality, and escrow releases.
              </p>
            </div>
          </div>
        </div>

        {/* Global GMV Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Platform GMV (30 Days)</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              {formatPrice(analytics?.totalVolumeUSD || 3420000)}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Active Verified Mills</div>
            <div className="text-2xl font-extrabold text-blue-600 font-mono">
              {analytics?.activeSuppliers || 854}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Escrow Protected Funds</div>
            <div className="text-2xl font-extrabold text-emerald-600 font-mono">
              {formatPrice(analytics?.escrowHoldingUSD || 925000)}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-1 shadow-sm">
            <div className="text-xs text-slate-400 font-medium">Pending Mill KYC Audits</div>
            <div className="text-2xl font-extrabold text-amber-600 font-mono">
              {kycRequests.filter((k) => k.status === 'PENDING').length}
            </div>
          </div>
        </div>

        {/* Tabs & Controls */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-6 pt-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 whitespace-nowrap transition-colors ${
                activeTab === 'stats'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Platform Health</span>
            </button>

            <button
              onClick={() => setActiveTab('suppliers')}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 whitespace-nowrap transition-colors ${
                activeTab === 'suppliers'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Supplier Verification Queue ({kycRequests.filter((k) => k.status === 'PENDING').length})</span>
            </button>

            <button
              onClick={() => setActiveTab('disputes')}
              className={`flex items-center gap-2 px-5 py-3 text-xs font-bold border-b-2 whitespace-nowrap transition-colors ${
                activeTab === 'disputes'
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Trade Escrow & Disputes</span>
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'stats' ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-3">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">Top Export Corridors</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Surat, India → USA / Europe (Synthetic / Jacquard):</span>
                        <span className="font-bold font-mono">$1,450,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Tiruppur, India → UK / UAE (Organic Cotton Knits):</span>
                        <span className="font-bold font-mono">$890,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Bursa, Turkey → EU / USA (Luxury Home Textiles):</span>
                        <span className="font-bold font-mono">$620,000</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-3">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">Platform Governance Status</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Database & APIs:</span>
                        <span className="text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Healthy
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">AI Sourcing Engine:</span>
                        <span className="text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Online (Gemini 2.5)
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Escrow Security Audits:</span>
                        <span className="text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Passed
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeTab === 'suppliers' ? (
              <div className="space-y-4">
                {kycRequests.map((k) => (
                  <div
                    key={k.id}
                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">{k.companyName}</h4>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            k.status === 'APPROVED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : k.status === 'REJECTED'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {k.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Location: {k.city} • Tax ID: {k.taxId}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                        Submitted Audit Docs: {k.docs}
                      </div>
                    </div>

                    {k.status === 'PENDING' && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleApproveKYC(k.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg text-xs flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve Mill</span>
                        </button>
                        <button
                          onClick={() => handleRejectKYC(k.id)}
                          className="border border-rose-300 text-rose-600 hover:bg-rose-50 px-4 py-2 rounded-lg text-xs flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center text-slate-400 text-xs">
                All escrow disbursements currently cleared. No unresolved quality disputes.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
