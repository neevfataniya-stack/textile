import React, { useState, useEffect } from 'react';
import { RFQItem, ActivePage } from '../types';
import { api } from '../services/api';
import { useCurrency } from '../context/CurrencyContext';
import { useAuth } from '../context/AuthContext';
import {
  Send,
  Calendar,
  Layers,
  MapPin,
  Clock,
  CheckCircle2,
  DollarSign,
  Plus,
  Search,
  Filter,
  FileText,
} from 'lucide-react';

interface RFQPageProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
  onOpenRFQ: () => void;
}

export const RFQPage: React.FC<RFQPageProps> = ({ onNavigate, onOpenRFQ }) => {
  const { formatPrice } = useCurrency();
  const { user } = useAuth();
  const [rfqs, setRfqs] = useState<RFQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [search, setSearch] = useState('');

  // Quote Submission Modal state
  const [selectedRFQ, setSelectedRFQ] = useState<RFQItem | null>(null);
  const [quotePrice, setQuotePrice] = useState<number>(0);
  const [quoteLeadDays, setQuoteLeadDays] = useState<number>(14);
  const [quoteNotes, setQuoteNotes] = useState('');
  const [quoteLoading, setQuoteLoading] = useState(false);

  useEffect(() => {
    fetchRFQs();
  }, [categoryFilter]);

  const fetchRFQs = async () => {
    setLoading(true);
    try {
      const res = await api.getRFQs({ category: categoryFilter || undefined });
      if (res.success) {
        setRfqs(res.rfqs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenQuoteModal = (rfq: RFQItem) => {
    setSelectedRFQ(rfq);
    setQuotePrice(rfq.targetPrice || 5.0);
    setQuoteNotes(`We are ready to manufacture and supply ${rfq.quantity} ${rfq.unit} conforming to your exact GSM and composition requirements.`);
  };

  const handleSendQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRFQ) return;
    setQuoteLoading(true);

    try {
      const res = await api.submitQuote(selectedRFQ.id, {
        unitPrice: Number(quotePrice),
        leadTimeDays: Number(quoteLeadDays),
        notes: quoteNotes,
      });

      if (res.success) {
        alert('Your factory quote was submitted to the buyer successfully!');
        setSelectedRFQ(null);
        fetchRFQs();
      }
    } catch (err: any) {
      alert(err.message || 'Error submitting quote');
    } finally {
      setQuoteLoading(false);
    }
  };

  const filteredRfqs = rfqs.filter((r) =>
    r.productName?.toLowerCase().includes(search.toLowerCase()) ||
    r.buyerCountry?.toLowerCase().includes(search.toLowerCase()) ||
    r.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div id="rfq-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Live Sourcing Leads & Tenders
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Global Textile Request for Quotation (RFQ) Exchange
            </h1>
            <p className="text-sm text-slate-500 max-w-2xl mt-1">
              Connect directly between international apparel buyers seeking custom weaves, GSM densities and spinning mills ready to quote.
            </p>
          </div>

          <button
            onClick={onOpenRFQ}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Post New Sourcing RFQ</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search RFQs by keyword, country, or fabric..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          <div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
            >
              <option value="">All Categories</option>
              <option value="Fabrics">Fabrics</option>
              <option value="Yarn">Yarn</option>
              <option value="Garments">Garments</option>
              <option value="Home Textiles">Home Textiles</option>
            </select>
          </div>
        </div>

        {/* RFQ Cards Grid */}
        {loading ? (
          <div className="py-20 text-center text-slate-400">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs">Loading open sourcing RFQs...</p>
          </div>
        ) : filteredRfqs.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4">
            <FileText className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">No Open RFQs found</h3>
            <p className="text-xs text-slate-500">Be the first to post a custom fabric requirement.</p>
            <button
              onClick={onOpenRFQ}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-xl"
            >
              Post an RFQ Now
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRfqs.map((rfq) => (
              <div
                key={rfq.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm flex flex-col justify-between hover:border-blue-500/50 transition-all"
              >
                <div className="space-y-3">
                  {/* Top Status & Category Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                      {rfq.category}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Delivery: {rfq.deliveryDate ? new Date(rfq.deliveryDate).toLocaleDateString() : 'Target Schedule'}
                    </span>
                  </div>

                  {/* Title & Buyer */}
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {rfq.productName}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Buyer from {rfq.buyerCountry} ({rfq.buyerCompany})</span>
                  </div>

                  {/* Specs Matrix */}
                  <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Required Volume:</span>
                      <span className="font-bold text-slate-900 dark:text-white font-mono">{rfq.quantity?.toLocaleString()} {rfq.unit}</span>
                    </div>
                    {rfq.targetPrice && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Target Unit Price:</span>
                        <span className="font-bold text-blue-600 font-mono">{formatPrice(rfq.targetPrice)} /{rfq.unit}</span>
                      </div>
                    )}
                    {rfq.specifications?.gsm && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Target GSM:</span>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{rfq.specifications.gsm} g/m²</span>
                      </div>
                    )}
                    {rfq.destinationCountry && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Shipment Port:</span>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{rfq.destinationCountry}</span>
                      </div>
                    )}
                  </div>

                  {/* Requirements excerpt */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {rfq.additionalRequirements || 'Standard international inspection required prior to dispatch.'}
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">
                    <strong>{rfq.quotesCount || 0}</strong> quotes received
                  </span>

                  <button
                    onClick={() => handleOpenQuoteModal(rfq)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Quote</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal for Supplier to Submit Quote */}
        {selectedRFQ && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Submit Direct Mill Quotation
                </h3>
                <button
                  onClick={() => setSelectedRFQ(null)}
                  className="text-slate-400 hover:text-slate-600 text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="text-xs text-slate-500 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">{selectedRFQ.productName}</div>
                <div>Volume Requested: {selectedRFQ.quantity?.toLocaleString()} {selectedRFQ.unit}</div>
              </div>

              <form onSubmit={handleSendQuote} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Quoted Price / {selectedRFQ.unit} (USD) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={quotePrice}
                      onChange={(e) => setQuotePrice(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Production Lead Time (Days) *
                    </label>
                    <input
                      type="number"
                      required
                      value={quoteLeadDays}
                      onChange={(e) => setQuoteLeadDays(Number(e.target.value))}
                      placeholder="e.g. 14"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Quotation Notes & Mill Terms *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={quoteNotes}
                    onChange={(e) => setQuoteNotes(e.target.value)}
                    placeholder="Include fabric sample dispatch details, lab dip timelines, and packaging..."
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRFQ(null)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={quoteLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-2 rounded-lg"
                  >
                    {quoteLoading ? 'Sending...' : 'Send Mill Quote to Buyer'}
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
