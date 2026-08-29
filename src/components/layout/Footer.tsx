import React from 'react';
import { ActivePage } from '../../types';
import { Layers, ShieldCheck, Globe, Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
  onOpenRFQModal: () => void;
  onOpenAIModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenRFQModal, onOpenAIModal }) => {
  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 border-t border-slate-800 text-sm">
      {/* 1. Global Newsletter & Direct Sourcing Banner */}
      <div className="border-b border-slate-800/80 bg-slate-900/60 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-blue-400 font-semibold text-xs uppercase tracking-wider">
              Weekly Global Textile Sourcing Bulletin
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">
              Get Tiered Fabric Mill Pricing & Global Trade Insights
            </h3>
            <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
              Stay ahead with Surat, Tiruppur, Bursa & Dhaka mill price indices, new fabric certifications, and bulk discount leads.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing to Global Textile Trade Bulletin!');
            }}
            className="flex w-full sm:w-auto max-w-md gap-2"
          >
            <input
              type="email"
              required
              placeholder="Enter your corporate or sourcing email..."
              className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 flex-1"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg text-xs tracking-wide shrink-0 transition-colors flex items-center gap-1.5"
            >
              <span>Subscribe</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* 2. Main Multi-Column Links Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Col 1: Brand & Contact */}
        <div className="lg:col-span-2 space-y-4">
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-white uppercase leading-none block">
                GLOBAL TEXTILE
              </span>
              <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase">
                MARKETPLACE
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            The world’s dedicated digital B2B & B2C textile ecosystem connecting verified spinning mills, weaving factories, garment manufacturers, wholesalers, and fashion brands worldwide.
          </p>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
              <span>International Trade Towers, Surat & Mumbai Hub, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-500 shrink-0" />
              <span>+91 98201 44556 / +1 (800) 555-TEXTILE</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-500 shrink-0" />
              <span>trade@globaltextilemarketplace.com</span>
            </div>
          </div>

          {/* Trust points */}
          <div className="flex items-center gap-4 pt-2 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Trade Escrow Protection
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              100% Mill Verified
            </span>
          </div>
        </div>

        {/* Col 2: Marketplace Categories */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
            Major Categories
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => onNavigate('marketplace')}
                className="hover:text-white transition-colors"
              >
                Woven & Knitted Fabrics
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('marketplace')}
                className="hover:text-white transition-colors"
              >
                Spun & Filament Yarn
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('marketplace')}
                className="hover:text-white transition-colors"
              >
                Ready-to-Wear Garments
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('marketplace')}
                className="hover:text-white transition-colors"
              >
                Luxury Home Textiles
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('marketplace')}
                className="hover:text-white transition-colors"
              >
                Textile Accessories & Trims
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('marketplace')}
                className="hover:text-white transition-colors"
              >
                Industrial Weaving Machinery
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('wholesale')}
                className="text-amber-400 hover:text-amber-300 font-medium transition-colors"
              >
                Container Load Wholesale →
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Key Textile Cities */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
            Top Textile Cities
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => onNavigate('textile-cities')}
                className="hover:text-white transition-colors flex items-center justify-between w-full"
              >
                <span>Surat, India</span>
                <span className="text-[10px] text-slate-500">Jacquard / Saree</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('textile-cities')}
                className="hover:text-white transition-colors flex items-center justify-between w-full"
              >
                <span>Tiruppur, India</span>
                <span className="text-[10px] text-slate-500">Cotton Knitwear</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('textile-cities')}
                className="hover:text-white transition-colors flex items-center justify-between w-full"
              >
                <span>Bhilwara, India</span>
                <span className="text-[10px] text-slate-500">Suiting & Denim</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('textile-cities')}
                className="hover:text-white transition-colors flex items-center justify-between w-full"
              >
                <span>Panipat, India</span>
                <span className="text-[10px] text-slate-500">Shoddy & Blankets</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('textile-cities')}
                className="hover:text-white transition-colors flex items-center justify-between w-full"
              >
                <span>Bursa, Turkey</span>
                <span className="text-[10px] text-slate-500">Velvet & Home</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('textile-cities')}
                className="hover:text-white transition-colors flex items-center justify-between w-full"
              >
                <span>Dhaka, Bangladesh</span>
                <span className="text-[10px] text-slate-500">RMG Export</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('textile-cities')}
                className="hover:text-white transition-colors flex items-center justify-between w-full"
              >
                <span>Ho Chi Minh, Vietnam</span>
                <span className="text-[10px] text-slate-500">Activewear</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Trade Services & AI Tools */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
            B2B Services & Tools
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={onOpenRFQModal}
                className="hover:text-white text-blue-400 font-medium transition-colors flex items-center gap-1"
              >
                <span>Post an RFQ Requirement</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </li>
            <li>
              <button
                onClick={onOpenAIModal}
                className="hover:text-white text-indigo-400 font-medium transition-colors flex items-center gap-1"
              >
                <span>AI GSM & Fabric Matcher</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('suppliers')}
                className="hover:text-white transition-colors"
              >
                Find Verified Manufacturers
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('knowledge')}
                className="hover:text-white transition-colors"
              >
                Textile Knowledge Guides
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('blog')}
                className="hover:text-white transition-colors"
              >
                Global Trade News & Reports
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('seller-dashboard')}
                className="hover:text-white transition-colors"
              >
                Mill / Factory Registration
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('help')}
                className="hover:text-white transition-colors"
              >
                Buyer Protection & Escrow
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* 3. Bottom Bar with Copyright & Global Payments */}
      <div className="border-t border-slate-900 bg-slate-950 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 Global Textile Marketplace Inc. All rights reserved. “Connect. Source. Trade. Grow.”
          </div>

          {/* Payment & Security icons */}
          <div className="flex items-center flex-wrap gap-2 text-[11px]">
            <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-slate-300 font-mono">
              UPI / Razorpay
            </span>
            <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-slate-300 font-mono">
              Visa / Mastercard 3DS
            </span>
            <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-slate-300 font-mono">
              Swift / RTGS Escrow
            </span>
            <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-slate-300 font-mono">
              OEKO-TEX & GOTS Verified
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
