import React, { useState } from 'react';
import { Product } from '../../types';
import { useCurrency } from '../../context/CurrencyContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { VerificationBadge } from '../common/Badge';
import { X, Heart, ShoppingCart, Send, Star, ShieldCheck, MapPin, Check } from 'lucide-react';

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onOpenRFQ?: (product: Product) => void;
  onViewFullDetail?: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  isOpen,
  onClose,
  product,
  onOpenRFQ,
  onViewFullDetail,
}) => {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.color?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(product?.moq || 100);
  const [added, setAdded] = useState(false);

  if (!isOpen || !product) return null;

  const isLiked = isInWishlist(product.id);

  const calculateUnitPrice = (qty: number) => {
    if (qty >= 5000 && product.bulkPrice) return product.bulkPrice;
    if (qty >= product.moq) return product.wholesalePrice;
    return product.retailPrice;
  };

  const currentUnitPrice = calculateUnitPrice(quantity);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div
        id="quickview-modal-dialog"
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Images */}
          <div className="p-6 bg-slate-50 dark:bg-slate-950/50 flex flex-col items-center justify-center">
            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 mb-3 shadow-inner">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto w-full pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImage === i ? 'border-blue-600 scale-95' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Purchase Form */}
          <div className="p-6 flex flex-col justify-between max-h-[80vh] overflow-y-auto">
            <div>
              {/* Supplier info */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {product.supplierName} ({product.supplierCity}, {product.countryOfOrigin})
                </span>
                <VerificationBadge level={product.verificationLevel} size="sm" />
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-2">
                {product.name}
              </h2>

              {/* Rating & Sales */}
              <div className="flex items-center gap-3 text-xs mb-4">
                <div className="flex items-center text-amber-500 font-semibold">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </div>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500">{product.salesCount.toLocaleString()} {product.unit} sold</span>
              </div>

              {/* Tiered Price Table */}
              <div className="bg-slate-100 dark:bg-slate-800/60 rounded-xl p-3 mb-4">
                <div className="text-[11px] font-semibold uppercase text-slate-400 mb-1.5">
                  Tiered Volume Pricing
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <div className="text-slate-400 text-[10px]">Sample (1-{product.moq - 1})</div>
                    <div className="font-bold text-slate-900 dark:text-white">{formatPrice(product.retailPrice)}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
                    <div className="text-blue-600 dark:text-blue-400 text-[10px] font-semibold">Wholesale (≥{product.moq})</div>
                    <div className="font-bold text-blue-700 dark:text-blue-300">{formatPrice(product.wholesalePrice)}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <div className="text-slate-400 text-[10px]">Bulk Container (≥5000)</div>
                    <div className="font-bold text-emerald-600">{formatPrice(product.bulkPrice || product.wholesalePrice * 0.9)}</div>
                  </div>
                </div>
              </div>

              {/* Key Specs */}
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 mb-4 bg-slate-50 dark:bg-slate-800/30 p-3 rounded-lg">
                <div><span className="text-slate-400">Composition:</span> {product.composition}</div>
                <div><span className="text-slate-400">GSM / Weight:</span> {product.gsm} g/m²</div>
                <div><span className="text-slate-400">Width:</span> {product.width}</div>
                <div><span className="text-slate-400">Lead Time:</span> {product.leadTime}</div>
              </div>

              {/* Color Selector */}
              {product.color && product.color.length > 0 && (
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Select Pantone / Color
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.color.map((col) => (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors ${
                          selectedColor === col
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                            : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity input */}
              <div className="mb-4">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Order Quantity ({product.unit})
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                    className="w-32 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white font-mono"
                  />
                  <div className="text-xs text-slate-500">
                    Calculated Total: <span className="font-bold text-slate-900 dark:text-white">{formatPrice(currentUnitPrice * quantity)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-3 px-4 rounded-xl transition-colors shadow-sm"
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add {quantity} {product.unit} to Cart</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onOpenRFQ?.(product);
                  }}
                  className="flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold py-3 px-4 rounded-xl transition-colors"
                >
                  <Send className="w-4 h-4 text-blue-600" />
                  <span>Custom RFQ</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  onClick={() => {
                    onClose();
                    onViewFullDetail?.(product);
                  }}
                  className="text-blue-600 hover:underline font-semibold"
                >
                  View Complete Specification Sheet →
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="text-slate-500 hover:text-rose-600 flex items-center gap-1"
                >
                  <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                  <span>{isLiked ? 'Saved' : 'Save for Later'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
