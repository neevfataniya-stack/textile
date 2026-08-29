import React from 'react';
import { Product } from '../../types';
import { useCurrency } from '../../context/CurrencyContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { VerificationBadge } from './Badge';
import { Heart, Eye, ShoppingCart, Send, Star, MapPin, Scale } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  onOpenRFQ?: (product: Product) => void;
  onSelectProduct?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onOpenRFQ,
  onSelectProduct,
}) => {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist, addToCompare } = useWishlist();

  const isLiked = isInWishlist(product.id);

  const getCountryFlag = (country: string) => {
    switch (country.toLowerCase()) {
      case 'india':
        return '🇮🇳';
      case 'turkey':
        return '🇹🇷';
      case 'bangladesh':
        return '🇧🇩';
      case 'vietnam':
        return '🇻🇳';
      case 'united states':
      case 'usa':
        return '🇺🇸';
      case 'china':
        return '🇨🇳';
      case 'italy':
        return '🇮🇹';
      default:
        return '🌐';
    }
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:shadow-xl transition-all duration-200 overflow-hidden"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={product.images[0] || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80'}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80';
          }}
        />

        {/* Category & Tags overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
          <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider">
            {product.category}
          </span>
          {product.isFeatured && (
            <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
              FEATURED
            </span>
          )}
          {product.isTrending && (
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
              TRENDING
            </span>
          )}
        </div>

        {/* Quick Action Floating Buttons */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 z-10">
          <button
            id={`btn-wishlist-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Wishlist"
            className={`p-2 rounded-full backdrop-blur-md shadow-md transition-colors ${
              isLiked
                ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400'
                : 'bg-white/90 text-slate-700 hover:text-rose-600 dark:bg-slate-900/90 dark:text-slate-200'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>

          <button
            id={`btn-quickview-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(product);
            }}
            aria-label="Quick View"
            className="p-2 rounded-full bg-white/90 text-slate-700 hover:text-blue-600 backdrop-blur-md shadow-md dark:bg-slate-900/90 dark:text-slate-200"
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            id={`btn-compare-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              addToCompare(product);
            }}
            title="Add to Spec Comparison"
            className="p-2 rounded-full bg-white/90 text-slate-700 hover:text-indigo-600 backdrop-blur-md shadow-md dark:bg-slate-900/90 dark:text-slate-200"
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        {/* Origin Pill at bottom of image */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-md">
          <span>{getCountryFlag(product.countryOfOrigin)}</span>
          <span className="font-medium text-[11px]">{product.supplierCity}, {product.countryOfOrigin}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4">
        {/* Supplier row */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
            {product.supplierName}
          </span>
          <VerificationBadge level={product.verificationLevel} size="sm" />
        </div>

        {/* Product Title */}
        <h3
          onClick={() => onSelectProduct?.(product)}
          className="font-semibold text-slate-900 dark:text-white text-base leading-snug line-clamp-2 hover:text-blue-600 cursor-pointer mb-2"
        >
          {product.name}
        </h3>

        {/* Specs Pill Summary (GSM, Width, Material) */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 mb-3">
          {product.gsm && (
            <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-mono">
              {product.gsm} GSM
            </span>
          )}
          {product.material && (
            <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
              {product.material}
            </span>
          )}
          {product.width && (
            <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
              {product.width}
            </span>
          )}
        </div>

        {/* Rating & Orders */}
        <div className="flex items-center gap-2 mb-3 text-xs">
          <div className="flex items-center text-amber-500">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="ml-1 font-bold text-slate-800 dark:text-slate-200">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500 dark:text-slate-400">
            {product.salesCount.toLocaleString()} {product.unit} sold
          </span>
        </div>

        {/* Pricing & MOQ Section */}
        <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-end justify-between">
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Wholesale (MOQ: {product.moq} {product.unit})
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-blue-700 dark:text-blue-400">
                {formatPrice(product.wholesalePrice)}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">/{product.unit}</span>
            </div>
            <div className="text-[10px] text-slate-400">
              Sample: {formatPrice(product.retailPrice)}/{product.unit}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-3.5">
          <button
            id={`btn-rfq-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenRFQ?.(product);
            }}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <Send className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>RFQ Quote</span>
          </button>

          <button
            id={`btn-cart-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, product.moq);
            }}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Order MOQ</span>
          </button>
        </div>
      </div>
    </div>
  );
};
