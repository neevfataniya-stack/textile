import React, { useState, useEffect } from 'react';
import { Product, ActivePage } from '../types';
import { ProductCard } from '../components/common/ProductCard';
import { api } from '../services/api';
import {
  SlidersHorizontal,
  Search,
  Filter,
  X,
  Grid,
  List,
  ChevronDown,
  RotateCcw,
  Sparkles,
  Layers,
  Send,
} from 'lucide-react';

interface MarketplacePageProps {
  initialSearch?: string;
  initialCategory?: string;
  onNavigate: (page: ActivePage, payload?: any) => void;
  onQuickView: (product: Product) => void;
  onOpenRFQ: (product?: Product) => void;
}

export const MarketplacePage: React.FC<MarketplacePageProps> = ({
  initialSearch = '',
  initialCategory = '',
  onNavigate,
  onQuickView,
  onOpenRFQ,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [subCategory, setSubCategory] = useState('');
  const [material, setMaterial] = useState('');
  const [country, setCountry] = useState('');
  const [minGsm, setMinGsm] = useState<string>('');
  const [maxGsm, setMaxGsm] = useState<string>('');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [moqMax, setMoqMax] = useState<string>('');
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    fetchProducts();
  }, [category, subCategory, material, country, minGsm, maxGsm, minPrice, maxPrice, moqMax, sortBy]);

  const fetchProducts = async (customQuery?: string) => {
    setLoading(true);
    try {
      const res = await api.getProducts({
        q: customQuery !== undefined ? customQuery : search,
        category: category || undefined,
        subCategory: subCategory || undefined,
        material: material || undefined,
        country: country || undefined,
        minGsm: minGsm || undefined,
        maxGsm: maxGsm || undefined,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        moqMax: moqMax || undefined,
        sort: sortBy,
      });

      if (res.success) {
        setProducts(res.products);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts(search);
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('');
    setSubCategory('');
    setMaterial('');
    setCountry('');
    setMinGsm('');
    setMaxGsm('');
    setMinPrice('');
    setMaxPrice('');
    setMoqMax('');
    setSortBy('newest');
    fetchProducts('');
  };

  const activeFilterCount = [
    category,
    subCategory,
    material,
    country,
    minGsm,
    maxGsm,
    minPrice,
    maxPrice,
    moqMax,
    search,
  ].filter(Boolean).length;

  return (
    <div id="marketplace-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Global Textile Marketplace Catalog
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Browse fabrics, yarns, ready-to-wear apparel and machinery with direct factory pricing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenRFQ()}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Can't find it? Post RFQ</span>
            </button>
          </div>
        </div>

        {/* Top Filter Bar (Search + Quick Sort + Mobile Toggle) */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 mb-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search form */}
          <form onSubmit={handleSearchSubmit} className="flex-1 w-full md:max-w-md relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by fabric name, yarn count, city..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </form>

          {/* Right Controls: Sort by, View Mode & Mobile Filter Trigger */}
          <div className="flex items-center justify-between w-full md:w-auto gap-3">
            {/* Mobile filter button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <Filter className="w-4 h-4 text-blue-600" />
              <span>Filters ({activeFilterCount})</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="sales">Best Selling Volume</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-400'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-400'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-5 shadow-sm sticky top-28">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                  Filter Catalog
                </span>
                {activeFilterCount > 0 && (
                  <button
                    onClick={handleResetFilters}
                    className="text-[11px] text-rose-600 hover:underline flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setSubCategory('');
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none"
                >
                  <option value="">All Categories</option>
                  <option value="Fabrics">Fabrics</option>
                  <option value="Yarn">Yarn</option>
                  <option value="Garments">Garments</option>
                  <option value="Home Textiles">Home Textiles</option>
                  <option value="Textile Accessories">Accessories</option>
                  <option value="Textile Machinery">Machinery</option>
                </select>
              </div>

              {/* Material Filter */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Material Fiber
                </label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none"
                >
                  <option value="">All Materials</option>
                  <option value="Cotton">Cotton</option>
                  <option value="Polyester">Polyester</option>
                  <option value="Viscose">Viscose / Rayon</option>
                  <option value="Silk">Silk</option>
                  <option value="Linen">Linen</option>
                  <option value="Wool">Wool</option>
                  <option value="Blended">Poly-Viscose Blends</option>
                </select>
              </div>

              {/* Country of Origin Filter */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Country of Origin
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none"
                >
                  <option value="">All Global Hubs</option>
                  <option value="India">India (Surat / Tiruppur / Bhilwara)</option>
                  <option value="Turkey">Turkey (Bursa / Istanbul)</option>
                  <option value="Bangladesh">Bangladesh (Dhaka)</option>
                  <option value="Vietnam">Vietnam (Ho Chi Minh)</option>
                  <option value="United States">United States</option>
                </select>
              </div>

              {/* GSM Density Range */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  GSM Range (g/m²)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min (e.g. 100)"
                    value={minGsm}
                    onChange={(e) => setMinGsm(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-mono outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Max (e.g. 350)"
                    value={maxGsm}
                    onChange={(e) => setMaxGsm(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-mono outline-none"
                  />
                </div>
              </div>

              {/* Maximum MOQ Filter */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Max Minimum Order (MOQ)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 500"
                  value={moqMax}
                  onChange={(e) => setMoqMax(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-mono outline-none"
                />
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Wholesale Price (USD)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min $"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-mono outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Max $"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-mono outline-none"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Product Results Grid */}
          <main className="lg:col-span-3">
            {/* Active filters pill list */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs text-slate-400">Active:</span>
                {category && (
                  <span className="inline-flex items-center gap-1 text-xs bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2.5 py-1 rounded-lg">
                    Category: {category}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setCategory('')} />
                  </span>
                )}
                {material && (
                  <span className="inline-flex items-center gap-1 text-xs bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2.5 py-1 rounded-lg">
                    Material: {material}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setMaterial('')} />
                  </span>
                )}
                {country && (
                  <span className="inline-flex items-center gap-1 text-xs bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2.5 py-1 rounded-lg">
                    Origin: {country}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setCountry('')} />
                  </span>
                )}
                {search && (
                  <span className="inline-flex items-center gap-1 text-xs bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2.5 py-1 rounded-lg">
                    Query: "{search}"
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSearch('')} />
                  </span>
                )}
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-rose-600 font-semibold hover:underline ml-2"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Results count */}
            <div className="text-xs font-semibold text-slate-500 mb-4">
              Showing {products.length} verified products matching criteria
            </div>

            {/* Products Listing */}
            {loading ? (
              <div className="py-20 text-center text-slate-400">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-xs">Fetching verified mill catalog...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  No products matched your exact filter combination
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Try broadening your GSM range, selecting "All Categories", or post a custom Request for Quotation (RFQ) directly to mills.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700"
                  >
                    Reset Filters
                  </button>
                  <button
                    onClick={() => onOpenRFQ()}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-5 py-2 rounded-xl"
                  >
                    Post an RFQ Requirement
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                    : 'grid-cols-1'
                }`}
              >
                {products.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onQuickView={onQuickView}
                    onOpenRFQ={onOpenRFQ}
                    onSelectProduct={(prod) => onNavigate('product-detail', { productId: prod.id })}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
