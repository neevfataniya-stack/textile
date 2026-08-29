import React, { useState } from 'react';
import { Product, SupplierProfile, ActivePage } from '../types';
import { ProductCard } from '../components/common/ProductCard';
import { SupplierCard } from '../components/common/SupplierCard';
import { CATEGORIES_DATA, TEXTILE_CITIES, COUNTRIES_DATA } from '../data/staticContent';
import { useLanguage } from '../context/LanguageContext';
import {
  Search,
  Sparkles,
  Send,
  ShieldCheck,
  Building2,
  Package,
  Globe,
  ArrowRight,
  TrendingUp,
  Award,
  Layers,
  CheckCircle2,
  Lock,
  Truck,
  Scale,
  Users,
  Compass,
} from 'lucide-react';

interface HomePageProps {
  products: Product[];
  suppliers: SupplierProfile[];
  onNavigate: (page: ActivePage, payload?: any) => void;
  onQuickView: (product: Product) => void;
  onOpenRFQ: (product?: Product) => void;
  onContactSupplier: (supplier: SupplierProfile) => void;
  onOpenAIModal: () => void;
  onSearchSubmit: (query: string, category?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  suppliers,
  onNavigate,
  onQuickView,
  onOpenRFQ,
  onContactSupplier,
  onOpenAIModal,
  onSearchSubmit,
}) => {
  const { t } = useLanguage();
  const [heroSearch, setHeroSearch] = useState('');
  const [heroCategory, setHeroCategory] = useState('All Categories');

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const trendingProducts = products.filter((p) => p.isTrending || p.rating >= 4.8).slice(0, 8);
  const topSuppliers = suppliers.slice(0, 4);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(heroSearch, heroCategory === 'All Categories' ? undefined : heroCategory);
    onNavigate('marketplace');
  };

  return (
    <div id="home-page" className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-950 text-white overflow-hidden py-16 lg:py-24 border-b border-slate-800">
        {/* Subtle background overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-6 text-center mx-auto">
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-2 bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>{t('tagline')}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-white leading-tight">
              {t('heroHeadline')}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              {t('heroSub')} Direct factory pricing from Surat, Tiruppur, Bursa, Dhaka and world textile capitals.
            </p>

            {/* Interactive Hero Search Form */}
            <form
              onSubmit={handleHeroSearch}
              className="bg-white/10 dark:bg-slate-900/80 backdrop-blur-xl p-2 rounded-2xl border border-white/20 shadow-2xl flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto"
            >
              <select
                value={heroCategory}
                onChange={(e) => setHeroCategory(e.target.value)}
                className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold px-3.5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
              >
                <option value="All Categories">All Categories</option>
                <option value="Fabrics">Fabrics</option>
                <option value="Yarn">Yarn</option>
                <option value="Garments">Garments</option>
                <option value="Home Textiles">Home Textiles</option>
                <option value="Textile Accessories">Accessories</option>
                <option value="Textile Machinery">Machinery</option>
              </select>

              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="flex-1 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm px-4 py-3 rounded-xl outline-none"
              />

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs tracking-wide px-6 py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </form>

            {/* Quick Sourcing Action Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('marketplace')}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors shadow"
              >
                {t('exploreMarketplace')}
              </button>

              <button
                onClick={() => onOpenRFQ()}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5 text-blue-400" />
                <span>{t('requestQuote')}</span>
              </button>

              <button
                onClick={onOpenAIModal}
                className="bg-indigo-900/50 hover:bg-indigo-900/80 text-indigo-200 border border-indigo-500/30 text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>AI GSM & Fabric Matcher</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-800/80 max-w-4xl mx-auto text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">5,000+</div>
              <div className="text-xs text-slate-400 mt-0.5">Verified Fabrics & Yarns</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">850+</div>
              <div className="text-xs text-slate-400 mt-0.5">Spinning & Weaving Mills</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">18+</div>
              <div className="text-xs text-slate-400 mt-0.5">Global Sourcing Hubs</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">100%</div>
              <div className="text-xs text-slate-400 mt-0.5">Escrow Trade Protected</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAJOR CATEGORIES SHOWCASE */}
      <section className="py-14 max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Complete Textile Hierarchy
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              Explore by Core Category
            </h2>
          </div>
          <button
            onClick={() => onNavigate('categories')}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>View All Sub-Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.slug}
              id={`cat-card-${cat.slug}`}
              onClick={() => {
                onSearchSubmit('', cat.name);
                onNavigate('marketplace');
              }}
              className="group cursor-pointer bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-blue-500/50 hover:shadow-lg transition-all text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3 group-hover:scale-110 transition-transform overflow-hidden shadow-inner">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-blue-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-tight">
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED WHOLESALE & MILL FABRICS */}
      <section className="py-12 bg-white dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  Direct Factory Wholesale
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Featured Verified Fabrics & Products
              </h2>
            </div>
            <button
              onClick={() => onNavigate('marketplace')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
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
      </section>

      {/* 4. DEDICATED WHOLESALE CONTAINER PORTAL BANNER */}
      <section className="py-14 max-w-7xl mx-auto px-4">
        <div className="relative rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-950 p-8 sm:p-12 text-white overflow-hidden shadow-2xl border border-blue-800/40">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="bg-amber-500 text-black text-[11px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider">
              Container Load Wholesale Portal
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Sourcing in Volume? Save Up to 35% on Full Container Loads (FCL / LCL)
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Connect directly with high-capacity weaving and spinning mills in Surat, Tiruppur, Bursa and Dhaka. Access tiered MOQ price ladders, LC payment terms, and automated customs documentation.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('wholesale')}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-1.5"
              >
                <Package className="w-4 h-4" />
                <span>Explore Wholesale Portal</span>
              </button>
              <button
                onClick={() => onOpenRFQ()}
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-6 py-3 rounded-xl transition-all border border-white/20 flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Container RFQ</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TOP VERIFIED SUPPLIERS & FACTORIES */}
      <section className="py-12 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Verified Mills & Manufacturers
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Primary Textile Suppliers Worldwide
              </h2>
            </div>
            <button
              onClick={() => onNavigate('suppliers')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <span>View All 850+ Mills</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topSuppliers.map((supplier) => (
              <SupplierCard
                key={supplier.id}
                supplier={supplier}
                onSelectSupplier={(s) => onNavigate('supplier-detail', { supplierId: s.id })}
                onContactSupplier={onContactSupplier}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. GLOBAL TEXTILE CITIES SPOTLIGHT (Surat, Tiruppur, Bursa, Dhaka) */}
      <section className="py-14 max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Regional Production Centers
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              Source by World Textile Cities
            </h2>
          </div>
          <button
            onClick={() => onNavigate('textile-cities')}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>Explore All Textile Cities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEXTILE_CITIES.slice(0, 4).map((city) => (
            <div
              key={city.slug}
              onClick={() => {
                onSearchSubmit('', undefined);
                onNavigate('marketplace');
              }}
              className="group cursor-pointer bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-blue-500/50 hover:shadow-xl transition-all"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <img
                  src={city.heroImage}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-md flex items-center gap-1">
                  <span>{city.countryFlag}</span>
                  <span className="font-semibold">{city.name}, {city.country}</span>
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                  <div className="text-[11px] text-blue-300 font-semibold">{city.monthlyCapacity}</div>
                  <div className="text-xs font-bold leading-tight line-clamp-1">{city.specialization}</div>
                </div>
              </div>

              <div className="p-4">
                <div className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mb-3">
                  {city.description}
                </div>
                <div className="flex flex-wrap gap-1">
                  {city.keyProducts.slice(0, 2).map((p, i) => (
                    <span key={i} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. HOW IT WORKS (For Buyers & Sellers) */}
      <section className="py-14 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">
              Transparent Global Trade
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              How Global Textile Marketplace Works
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Whether you are an international buyer sourcing container rolls or a local mill expanding exports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3 relative">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                1
              </div>
              <h3 className="text-lg font-bold text-white">1. Discover or Request (RFQ)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Browse 5,000+ ready fabrics or post a detailed RFQ specifying your required GSM, yarn count, weave type, Pantone colors, and MOQ.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3 relative">
              <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                2
              </div>
              <h3 className="text-lg font-bold text-white">2. Receive Direct Mill Quotes</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Verified mills and manufacturers in Surat, Tiruppur, Bursa, and Dhaka provide competitive factory-direct tiered quotations and lab swatch samples.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3 relative">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold text-lg">
                3
              </div>
              <h3 className="text-lg font-bold text-white">3. Escrow Pay & Global Ship</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Pay securely via Trade Escrow (UPI, Swift, Cards). Funds are protected until your pre-shipment fabric inspection test is verified.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TRUST & TRADE ESCROW GUARANTEE */}
      <section className="py-14 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <ShieldCheck className="w-8 h-8 text-blue-600 mx-auto" />
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Escrow Protection</h4>
            <p className="text-xs text-slate-500">Funds held in audited trade escrow until quality confirmation.</p>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <Building2 className="w-8 h-8 text-blue-600 mx-auto" />
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">100% Mill Verified</h4>
            <p className="text-xs text-slate-500">Every supplier is verified for factory premises & tax registration.</p>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <Truck className="w-8 h-8 text-blue-600 mx-auto" />
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Global Door-to-Door Logistics</h4>
            <p className="text-xs text-slate-500">Integrated domestic road express and international air/sea freight.</p>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <Award className="w-8 h-8 text-blue-600 mx-auto" />
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">OEKO-TEX & GOTS Compliant</h4>
            <p className="text-xs text-slate-500">Verified environmental certifications for EU & US retail standards.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
