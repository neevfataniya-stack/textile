import React, { useState, useEffect } from 'react';
import { Product, SupplierProfile, ActivePage, Review } from '../types';
import { api } from '../services/api';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { VerificationBadge } from '../components/common/Badge';
import {
  Star,
  ShieldCheck,
  Truck,
  Heart,
  Send,
  ShoppingCart,
  Building2,
  MapPin,
  Award,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  ArrowRight,
  Scale,
  MessageSquare,
  Package,
} from 'lucide-react';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: ActivePage, payload?: any) => void;
  onOpenRFQ: (product?: Product) => void;
  onContactSupplier: (supplier: SupplierProfile) => void;
  onQuickView: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onNavigate,
  onOpenRFQ,
  onContactSupplier,
  onQuickView,
}) => {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist, addToCompare } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [supplier, setSupplier] = useState<SupplierProfile | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('Standard');
  const [quantity, setQuantity] = useState(100);
  const [destCountry, setDestCountry] = useState('United States');
  const [shippingRates, setShippingRates] = useState<any[]>([]);
  const [shippingLoading, setShippingLoading] = useState(false);

  // Review Form state
  const [newRating, setNewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    api.getProduct(productId)
      .then((res) => {
        if (res.success && res.product) {
          setProduct(res.product);
          setSupplier(res.supplier);
          setReviews(res.reviews || []);
          setRelatedProducts(res.relatedProducts || []);
          setQuantity(res.product.moq || 100);
          setSelectedColor(res.product.color?.[0] || 'Standard');
          calculateShippingRates(res.product.countryOfOrigin, 'United States');
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [productId]);

  const calculateShippingRates = async (origin: string, dest: string) => {
    setShippingLoading(true);
    try {
      const res = await api.calculateShipping({
        originCountry: origin,
        destinationCountry: dest,
        weightKg: 50,
      });
      if (res.success) {
        setShippingRates(res.rates);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setShippingLoading(false);
    }
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setDestCountry(val);
    if (product) {
      calculateShippingRates(product.countryOfOrigin, val);
    }
  };

  if (loading) {
    return (
      <div className="py-32 text-center text-slate-400">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm">Loading product specification sheet...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Product Not Found</h2>
        <button onClick={() => onNavigate('marketplace')} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-semibold">
          Return to Marketplace
        </button>
      </div>
    );
  }

  const isLiked = isInWishlist(product.id);

  const calculateUnitPrice = (qty: number) => {
    if (qty >= 5000 && product.bulkPrice) return product.bulkPrice;
    if (qty >= product.moq) return product.wholesalePrice;
    return product.retailPrice;
  };

  const currentUnitPrice = calculateUnitPrice(quantity);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const res = await api.submitReview({
        targetType: 'PRODUCT',
        targetId: product.id,
        rating: newRating,
        title: newReviewTitle,
        comment: newReviewComment,
      });
      if (res.success) {
        setReviews((prev) => [res.review, ...prev]);
        setNewReviewTitle('');
        setNewReviewComment('');
      }
    } catch (err: any) {
      alert(err.message || 'Error submitting review');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div id="product-detail-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('marketplace')} className="hover:underline">Marketplace</button>
          <span>/</span>
          <button onClick={() => onNavigate('marketplace')} className="hover:underline">{product.category}</button>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-medium truncate max-w-xs">{product.name}</span>
        </div>

        {/* Top Split Section: Images + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          {/* Left: Gallery (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-inner">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2.5 rounded-full backdrop-blur-md shadow transition-colors ${
                    isLiked ? 'bg-rose-50 text-rose-600' : 'bg-white/90 text-slate-700 hover:text-rose-600'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={() => addToCompare(product)}
                  title="Compare Product"
                  className="p-2.5 rounded-full bg-white/90 text-slate-700 hover:text-indigo-600 backdrop-blur-md shadow transition-colors"
                >
                  <Scale className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Thumbnail Row */}
            {product.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImage === i ? 'border-blue-600 scale-95 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Center/Right: Product Sourcing & Ordering Info (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              {/* Supplier Header Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div
                  onClick={() => supplier && onNavigate('supplier-detail', { supplierId: supplier.id })}
                  className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{product.supplierName} ({product.supplierCity}, {product.countryOfOrigin})</span>
                </div>
                <VerificationBadge level={product.verificationLevel} size="md" />
              </div>

              {/* Product Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
                {product.name}
              </h1>

              {/* Rating & Orders */}
              <div className="flex items-center gap-3 text-xs mt-2">
                <div className="flex items-center text-amber-500 font-bold">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  {product.rating.toFixed(1)} ({product.reviewCount} customer reviews)
                </div>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 font-medium">
                  {product.salesCount.toLocaleString()} {product.unit} exported
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Ready Factory Stock
                </span>
              </div>

              {/* Tiered Price Matrix Box */}
              <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Tiered Volume Pricing Ladder (Direct Factory Rates)
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <div className="text-xs text-slate-500">Sample Cut (1-{product.moq - 1} {product.unit})</div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                      {formatPrice(product.retailPrice)} <span className="text-xs font-normal text-slate-400">/{product.unit}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/80 border-2 border-blue-600">
                    <div className="text-xs text-blue-700 dark:text-blue-300 font-semibold">Wholesale (≥{product.moq} {product.unit})</div>
                    <div className="text-xl font-extrabold text-blue-700 dark:text-blue-300 mt-1">
                      {formatPrice(product.wholesalePrice)} <span className="text-xs font-normal text-blue-600">/{product.unit}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800">
                    <div className="text-xs text-emerald-800 dark:text-emerald-300 font-semibold">Container Bulk (≥5,000 {product.unit})</div>
                    <div className="text-lg font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                      {formatPrice(product.bulkPrice || product.wholesalePrice * 0.9)} <span className="text-xs font-normal text-emerald-600">/{product.unit}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Color & Pantone Picker */}
              {product.color && product.color.length > 0 && (
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Available Pantone Colors / Shades:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.color.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`text-xs px-3.5 py-1.5 rounded-lg border font-medium transition-colors ${
                          selectedColor === c
                            ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector & Real-Time Calculation */}
              <div className="mt-5 p-4 rounded-xl bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Order Quantity ({product.unit})
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                      className="w-36 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white font-mono font-bold"
                    />
                    <span className="text-xs text-slate-500 font-medium">Min MOQ: {product.moq}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-500">Order Subtotal:</div>
                  <div className="text-2xl font-extrabold text-blue-700 dark:text-blue-400 font-mono">
                    {formatPrice(currentUnitPrice * quantity)}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    ({formatPrice(currentUnitPrice)} / {product.unit})
                  </div>
                </div>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  addToCart(product, quantity, selectedColor);
                  onNavigate('cart');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add {quantity} {product.unit} to Cart</span>
              </button>

              <button
                onClick={() => onOpenRFQ(product)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3.5 px-6 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors border border-slate-700"
              >
                <Send className="w-4 h-4 text-blue-400" />
                <span>Request Custom Mill RFQ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Technical Specification Matrix */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Full Technical Specifications Sheet</span>
            </h3>
            <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
              Lab Tested Compliance
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
              <div className="text-slate-400 font-medium">Composition</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">{product.composition}</div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
              <div className="text-slate-400 font-medium">GSM Weight Density</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">{product.gsm} g/m²</div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
              <div className="text-slate-400 font-medium">Fabric Width</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">{product.width}</div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
              <div className="text-slate-400 font-medium">Weave / Fabric Type</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">{product.fabricType}</div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
              <div className="text-slate-400 font-medium">Finish & Processing</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">{product.finish}</div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
              <div className="text-slate-400 font-medium">Production Lead Time</div>
              <div className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">{product.leadTime}</div>
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl space-y-2 text-xs">
            <div className="font-bold text-slate-900 dark:text-white">Product Description & Recommended Applications:</div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{product.description}</p>
          </div>
        </div>

        {/* Live Shipping & Freight Estimator */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-600" />
              <span>International & Domestic Freight Rates</span>
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Destination:</span>
              <select
                value={destCountry}
                onChange={handleCountryChange}
                className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 outline-none"
              >
                <option value="United States">United States (Air/Ocean Freight)</option>
                <option value="India">India (Domestic Road Cargo)</option>
                <option value="United Arab Emirates">UAE (Dubai Port Hub)</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany / EU</option>
                <option value="Australia">Australia</option>
              </select>
            </div>
          </div>

          {shippingLoading ? (
            <div className="py-6 text-center text-xs text-slate-400">Calculating freight lines...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {shippingRates.map((rate, i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white text-xs">{rate.name}</span>
                    <span className="font-mono font-bold text-blue-600 text-sm">{formatPrice(rate.costUSD)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span>Carrier: {rate.carrierName}</span>
                    <span>•</span>
                    <span className="text-emerald-600 font-medium">Est. {rate.estimatedDays}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{rate.notes}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Customer Reviews Section */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-current" />
              <span>Verified Buyer Reviews ({reviews.length})</span>
            </h3>
          </div>

          {/* Add Review Form */}
          <form onSubmit={handleReviewSubmit} className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl space-y-3">
            <div className="font-bold text-slate-900 dark:text-white text-xs">Write a Review for this Fabric:</div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Rating:</span>
              <div className="flex gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    onClick={() => setNewRating(star)}
                    className={`w-4 h-4 cursor-pointer ${star <= newRating ? 'fill-current' : 'text-slate-300'}`}
                  />
                ))}
              </div>
            </div>
            <input
              type="text"
              required
              value={newReviewTitle}
              onChange={(e) => setNewReviewTitle(e.target.value)}
              placeholder="Headline (e.g. Excellent GSM density and colorfastness)"
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
            <textarea
              rows={2}
              required
              value={newReviewComment}
              onChange={(e) => setNewReviewComment(e.target.value)}
              placeholder="Share details about hand feel, shrinkage, stitch quality, or mill responsiveness..."
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={submittingReview}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg text-xs"
            >
              {submittingReview ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>

          {/* Reviews List */}
          <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
            {reviews.map((r) => (
              <div key={r.id} className="pt-4 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">{r.userName}</span>
                    <span className="text-slate-400">({r.userCountry})</span>
                    {r.verifiedPurchase && (
                      <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex text-amber-500">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">{r.title}</div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{r.comment}</p>
                <div className="text-[10px] text-slate-400">{new Date(r.createdAt).toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
