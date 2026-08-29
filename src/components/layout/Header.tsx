import React, { useState } from 'react';
import { ActivePage } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useCurrency } from '../../context/CurrencyContext';
import { useLanguage, LANGUAGES } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import {
  Search,
  ShoppingCart,
  Heart,
  Globe,
  Sparkles,
  Send,
  User,
  Shield,
  Layers,
  Building2,
  Package,
  BookOpen,
  Menu,
  X,
  ChevronDown,
  Scale,
  LogOut,
  SlidersHorizontal,
} from 'lucide-react';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, payload?: any) => void;
  onOpenRFQModal: () => void;
  onOpenAIModal: () => void;
  onOpenAuthModal: () => void;
  onOpenCompareModal: () => void;
  onSearchSubmit: (query: string, category?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  onOpenRFQModal,
  onOpenAIModal,
  onOpenAuthModal,
  onOpenCompareModal,
  onSearchSubmit,
}) => {
  const { user, switchRole, logout } = useAuth();
  const { currentCurrency, rates, setCurrency } = useCurrency();
  const { currentLanguage, setLanguage, t } = useLanguage();
  const { itemCount } = useCart();
  const { wishlist, comparedProducts } = useWishlist();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery, selectedCategory === 'All Categories' ? undefined : selectedCategory);
    onNavigate('marketplace');
  };

  const getDashboardPage = (): ActivePage => {
    if (!user) return 'home';
    if (user.role === 'ADMIN') return 'admin-dashboard';
    if (user.role === 'SELLER' || user.role === 'MANUFACTURER') return 'seller-dashboard';
    return 'buyer-dashboard';
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 w-full bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      {/* 1. TOP ANNOUNCEMENT & UTILITY BAR */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-1.5 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Tagline & Global Trust */}
          <div className="flex items-center gap-3">
            <span className="font-semibold text-white tracking-wide flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {t('tagline')}
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-slate-400">
              India & International B2B/B2C Digital Textile Ecosystem
            </span>
          </div>

          {/* Right: Currency, Language & 1-Click Role Switcher */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Currency Selector */}
            <div className="relative">
              <button
                id="btn-currency-selector"
                onClick={() => {
                  setCurrencyMenuOpen(!currencyMenuOpen);
                  setLangMenuOpen(false);
                  setRoleMenuOpen(false);
                }}
                className="flex items-center gap-1 hover:text-white px-2 py-0.5 rounded transition-colors"
              >
                <span>{rates[currentCurrency]?.flag || '🌐'}</span>
                <span className="font-medium">{currentCurrency}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {currencyMenuOpen && (
                <div className="absolute right-0 mt-1 w-44 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-slate-200 dark:border-slate-800 py-1 z-50 text-slate-800 dark:text-slate-200">
                  {Object.values(rates).map((c) => (
                    <button
                      key={c.code}
                      onClick={() => {
                        setCurrency(c.code);
                        setCurrencyMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 ${
                        currentCurrency === c.code ? 'font-bold text-blue-600 dark:text-blue-400' : ''
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{c.flag}</span>
                        <span>{c.code} ({c.symbol})</span>
                      </span>
                      <span className="text-[10px] text-slate-400">{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                id="btn-language-selector"
                onClick={() => {
                  setLangMenuOpen(!langMenuOpen);
                  setCurrencyMenuOpen(false);
                  setRoleMenuOpen(false);
                }}
                className="flex items-center gap-1 hover:text-white px-2 py-0.5 rounded transition-colors"
              >
                <span>{currentLanguage.flag}</span>
                <span className="font-medium">{currentLanguage.name}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-1 w-40 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-slate-200 dark:border-slate-800 py-1 z-50 text-slate-800 dark:text-slate-200">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 ${
                        currentLanguage.code === l.code ? 'font-bold text-blue-600 dark:text-blue-400' : ''
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{l.flag}</span>
                        <span>{l.name}</span>
                      </span>
                      <span className="text-[10px] text-slate-400">{l.nativeName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 1-Click Role Switcher Demo Pill */}
            <div className="relative">
              <button
                id="btn-role-switcher"
                onClick={() => {
                  setRoleMenuOpen(!roleMenuOpen);
                  setCurrencyMenuOpen(false);
                  setLangMenuOpen(false);
                }}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full transition-colors"
                title="Switch demo persona instantly"
              >
                <span>Role: {user?.role || 'BUYER'}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {roleMenuOpen && (
                <div className="absolute right-0 mt-1 w-56 bg-white dark:bg-slate-900 rounded-lg shadow-xl border border-slate-200 dark:border-slate-800 py-1 z-50 text-slate-800 dark:text-slate-200">
                  <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-bold text-slate-400">
                    Switch Test User Persona
                  </div>
                  <button
                    onClick={() => {
                      switchRole('BUYER');
                      setRoleMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold">Buyer (Rajesh Malhotra)</div>
                      <div className="text-[10px] text-slate-500">Apparel sourcing manager, Mumbai</div>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      switchRole('SELLER');
                      setRoleMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold">Seller / Mill (Surat Jacquard)</div>
                      <div className="text-[10px] text-slate-500">Fabric weaver & exporter, Surat</div>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      switchRole('MANUFACTURER');
                      setRoleMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold">Manufacturer (Tiruppur Knits)</div>
                      <div className="text-[10px] text-slate-500">OEM garment manufacturing, Tiruppur</div>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      switchRole('ADMIN');
                      setRoleMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between text-indigo-600 dark:text-indigo-400"
                  >
                    <div>
                      <div className="font-semibold flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        Admin Portal (Super Admin)
                      </div>
                      <div className="text-[10px] text-slate-500">Platform moderation, verification & analytics</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER (Logo, Search, Action Buttons) */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <div
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 via-indigo-700 to-blue-950 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-950 dark:text-white uppercase leading-none block font-display">
              GLOBAL TEXTILE
            </span>
            <span className="text-[10px] font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">
              MARKETPLACE
            </span>
          </div>
        </div>

        {/* Global Search Bar with Category Dropdown */}
        <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-2xl items-center relative">
          <div className="flex w-full rounded-xl border-2 border-blue-600/30 focus-within:border-blue-600 bg-slate-50 dark:bg-slate-900 transition-colors shadow-sm overflow-hidden">
            {/* Category select inside search */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold px-3 py-2.5 border-r border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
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
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 5,000+ fabrics, yarn counts, Surat/Tiruppur mills, GSM..."
              className="flex-1 bg-transparent px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none"
            />

            <button
              type="submit"
              aria-label="Search"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 flex items-center justify-center transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* AI Advisor Button */}
          <button
            id="btn-open-ai-advisor"
            onClick={onOpenAIModal}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-indigo-500/10 to-blue-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-500/20 px-3 py-2 rounded-lg transition-colors"
            title="Textile Fabric & GSM AI Assistant"
          >
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>AI Advisor</span>
          </button>

          {/* RFQ Sourcing Button */}
          <button
            id="btn-header-rfq"
            onClick={onOpenRFQModal}
            className="flex items-center gap-1.5 text-xs font-semibold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 px-3 py-2 rounded-lg transition-colors"
          >
            <Send className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Request Quote</span>
          </button>

          {/* Compare Button */}
          {comparedProducts.length > 0 && (
            <button
              id="btn-header-compare"
              onClick={onOpenCompareModal}
              className="relative p-2 text-slate-700 dark:text-slate-200 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title="Compare Products"
            >
              <Scale className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {comparedProducts.length}
              </span>
            </button>
          )}

          {/* Wishlist Button */}
          <button
            id="btn-header-wishlist"
            onClick={() => onNavigate('buyer-dashboard')}
            className="relative p-2 text-slate-700 dark:text-slate-200 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            id="btn-header-cart"
            onClick={() => onNavigate('cart')}
            className="relative p-2 text-slate-700 dark:text-slate-200 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>

          {/* User Account / Dashboard Link */}
          {user ? (
            <button
              id="btn-header-dashboard"
              onClick={() => onNavigate(getDashboardPage())}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                {user.name.charAt(0)}
              </div>
              <div className="hidden md:block text-left">
                <div className="text-xs font-semibold text-slate-900 dark:text-white leading-none">
                  {user.name.split(' ')[0]}
                </div>
                <div className="text-[10px] text-blue-600 dark:text-blue-400 capitalize">
                  {user.role.toLowerCase()}
                </div>
              </div>
            </button>
          ) : (
            <button
              id="btn-header-login"
              onClick={onOpenAuthModal}
              className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Sign In
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            id="btn-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 3. NAVIGATION SECONDARY MEGA-BAR */}
      <div className="hidden lg:block bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 text-xs font-medium">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <nav className="flex items-center space-x-1 overflow-x-auto py-2">
            <button
              onClick={() => onNavigate('marketplace')}
              className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 ${
                activePage === 'marketplace'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>All Fabrics & Catalog</span>
            </button>

            <button
              onClick={() => onNavigate('categories')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activePage === 'categories'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              Categories
            </button>

            <button
              onClick={() => onNavigate('suppliers')}
              className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1 ${
                activePage === 'suppliers'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Suppliers & Mills</span>
            </button>

            <button
              onClick={() => onNavigate('manufacturers')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activePage === 'manufacturers'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              Manufacturers
            </button>

            <button
              onClick={() => onNavigate('wholesale')}
              className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1 ${
                activePage === 'wholesale'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <Package className="w-3.5 h-3.5 text-amber-600" />
              <span>Wholesale Portal</span>
            </button>

            <button
              onClick={() => onNavigate('rfq')}
              className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1 ${
                activePage === 'rfq'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <Send className="w-3.5 h-3.5 text-blue-600" />
              <span>RFQ Leads</span>
            </button>

            <button
              onClick={() => onNavigate('textile-cities')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activePage === 'textile-cities'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              Textile Cities (Surat, Tiruppur)
            </button>

            <button
              onClick={() => onNavigate('global-sourcing')}
              className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1 ${
                activePage === 'global-sourcing'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Global Sourcing Hubs</span>
            </button>

            <button
              onClick={() => onNavigate('knowledge')}
              className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1 ${
                activePage === 'knowledge'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Knowledge Base</span>
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('seller-dashboard')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Sell on Marketplace →
            </button>
          </div>
        </div>
      </div>

      {/* 4. MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search textile marketplace..."
              className="flex-1 bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-l-lg text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 rounded-r-lg"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 text-xs font-medium pt-2">
            <button
              onClick={() => {
                onNavigate('marketplace');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              All Fabrics & Catalog
            </button>
            <button
              onClick={() => {
                onNavigate('categories');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              Categories
            </button>
            <button
              onClick={() => {
                onNavigate('suppliers');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              Suppliers & Mills
            </button>
            <button
              onClick={() => {
                onNavigate('manufacturers');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              Manufacturers
            </button>
            <button
              onClick={() => {
                onNavigate('wholesale');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              Wholesale Portal
            </button>
            <button
              onClick={() => {
                onNavigate('rfq');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              RFQ Sourcing
            </button>
            <button
              onClick={() => {
                onNavigate('textile-cities');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              Textile Cities
            </button>
            <button
              onClick={() => {
                onNavigate('global-sourcing');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              Global Sourcing
            </button>
            <button
              onClick={() => {
                onNavigate('knowledge');
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-slate-50 dark:bg-slate-800"
            >
              Knowledge Base
            </button>
            <button
              onClick={() => {
                onNavigate(getDashboardPage());
                setMobileMenuOpen(false);
              }}
              className="text-left p-2.5 rounded bg-blue-50 text-blue-700 dark:bg-blue-950 font-bold"
            >
              My Dashboard ({user?.role})
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
