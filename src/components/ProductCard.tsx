import React, { useState } from 'react';
import { Star, ShoppingBag, Eye, Check, Tag, Zap, Video, Store } from 'lucide-react';
import { Product } from '../types';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(({
  product,
  onAddToCart,
  onBuyNow,
  onQuickView
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setIsAddedRecently(true);
    setTimeout(() => {
      setIsAddedRecently(false);
    }, 1500);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBuyNow(product);
  };

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 80;

  return (
    <div
      id={`product-card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onQuickView(product)}
      className="group relative bg-white rounded-xl sm:rounded-2xl border border-stone-200/90 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] hover:border-amber-700/30 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer p-2 sm:p-2.5"
    >
      {/* 1. MAXIMIZED PRODUCT HERO IMAGE (Occupies ~68-70% of total card area) */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-lg sm:rounded-xl overflow-hidden bg-stone-100/70 border border-stone-200/60 shadow-inner flex items-center justify-center">
        <SafeImage
          src={product.image}
          alt={product.name}
          category={product.category}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Minimalist Top-Left Discount Pill & Condition */}
        <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 flex flex-col gap-1 z-10 items-start">
          <div className="flex items-center gap-1">
            <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[8px] sm:text-[9px] font-extrabold tracking-tight shadow-xs flex items-center gap-0.5">
              <Tag className="w-2.5 h-2.5" />
              <span>{discountPercent}% OFF</span>
            </span>
            {product.condition && product.condition !== 'Brand New' && (
              <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[8px] font-extrabold tracking-tight shadow-xs">
                {product.condition}
              </span>
            )}
          </div>
          {product.badge && product.badge !== '80% OFF' && (
            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-full bg-stone-900/80 backdrop-blur-xs text-white text-[8px] font-semibold tracking-tight shadow-xs">
              {product.badge}
            </span>
          )}
        </div>

        {/* Demo Video Indicator if available */}
        {product.videoUrl && (
          <div className="absolute top-1.5 right-8 sm:top-2 sm:right-9 px-1.5 py-0.5 rounded-full bg-purple-600/90 text-white text-[8px] font-bold flex items-center gap-0.5 shadow-xs z-10 animate-pulse">
            <Video className="w-2.5 h-2.5" />
            <span>Video</span>
          </div>
        )}

        {/* Minimalist Quick View Button */}
        <button
          id={`quick-view-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className={`absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-6 h-6 sm:w-6.5 sm:h-6.5 rounded-full bg-white/95 backdrop-blur-sm text-stone-600 hover:text-orange-600 hover:bg-white shadow-xs flex items-center justify-center transition-all duration-200 cursor-pointer ${
            isHovered ? 'opacity-100 scale-100' : 'opacity-80 sm:opacity-0 sm:scale-95'
          }`}
          title="Quick View"
        >
          <Eye className="w-3 h-3" />
        </button>

        {/* Subtle Category Micro-Pill */}
        <div className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-xs text-white text-[8px] font-medium tracking-wide">
          {product.category.replace('-', ' ')}
        </div>

        {/* Vendor ID watermark on bottom right */}
        {product.vendorId && (
          <div className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 px-1.5 py-0.5 rounded bg-stone-900/80 backdrop-blur-xs text-orange-400 text-[8px] font-mono font-bold flex items-center gap-0.5">
            <Store className="w-2.5 h-2.5" />
            <span>{product.vendorId}</span>
          </div>
        )}
      </div>

      {/* 2. COMPACT & MINIMALIST TYPOGRAPHY DIRECTLY BELOW IMAGE */}
      <div className="flex-1 flex flex-col justify-between pt-1.5 sm:pt-2 text-left">
        <div>
          {/* Micro Rating & Seller Row */}
          <div className="flex items-center justify-between mb-0.5 text-[8px] sm:text-[9px] text-stone-500">
            <div className="flex items-center gap-1">
              <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-stone-800">{product.rating}</span>
              <span className="text-stone-400">({product.reviewsCount})</span>
            </div>
            <span className="text-emerald-700 font-bold uppercase tracking-wider">
              {product.sellerName ? `🏪 ${product.sellerName.slice(0, 14)}` : 'In Stock'}
            </span>
          </div>

          {/* Sleek, Shorter Title */}
          <h3 className="text-[11px] sm:text-xs font-bold text-stone-900 group-hover:text-orange-600 transition-colors font-['Outfit'] line-clamp-1 leading-tight">
            {product.name}
          </h3>

          {/* Tiny Muted Specs / Subtext */}
          <p className="text-[9px] sm:text-[10px] text-stone-400 line-clamp-1 font-normal leading-tight mt-0.5">
            {product.shortDesc}
          </p>
        </div>

        {/* 3. SLEEK PRICE & SLIM BOTTOM ACTION BUTTONS */}
        <div className="pt-1.5 mt-1 border-t border-stone-100 flex flex-col gap-1.5">
          {/* Clean Price Display */}
          <div className="flex items-baseline justify-between gap-1">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-xs sm:text-[13px] font-extrabold text-stone-950 font-['Outfit']">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-[8px] sm:text-[9px] text-stone-400 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <span className="text-[8px] font-bold text-emerald-700 bg-emerald-50 px-1 py-0.2 rounded">
              Save ₹{(product.originalPrice ? product.originalPrice - product.price : 0).toLocaleString('en-IN')}
            </span>
          </div>

          {/* Ultra-Slim Dual Button Row */}
          <div className="grid grid-cols-2 gap-1 sm:gap-1.5">
            {/* 1. Slim Add to Cart Button */}
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={handleAddToCart}
              className={`h-6.5 sm:h-7 py-0.5 px-1 sm:px-1.5 rounded-md font-semibold text-[9px] sm:text-[10px] flex items-center justify-center gap-1 transition-all duration-150 cursor-pointer border ${
                isAddedRecently
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-700 hover:text-stone-900 border-stone-200/90 active:scale-95'
              }`}
            >
              {isAddedRecently ? (
                <>
                  <Check className="w-2.5 h-2.5 text-white" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-2.5 h-2.5 text-stone-600" />
                  <span className="hidden sm:inline">Add</span>
                  <span className="sm:hidden">Cart</span>
                </>
              )}
            </button>

            {/* 2. Slim Buy Now Button */}
            <button
              id={`buy-now-btn-${product.id}`}
              onClick={handleBuyNow}
              className="h-6.5 sm:h-7 py-0.5 px-1 sm:px-1.5 rounded-md font-semibold text-[9px] sm:text-[10px] flex items-center justify-center gap-0.5 sm:gap-1 transition-all duration-150 cursor-pointer bg-stone-900 hover:bg-orange-600 text-white shadow-xs active:scale-95"
            >
              <Zap className="w-2.5 h-2.5 text-orange-400 fill-orange-400" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

