import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Check, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Zap, 
  Tag, 
  Sliders, 
  Cpu, 
  Layers, 
  Maximize2, 
  HardDrive, 
  Wind, 
  Tv, 
  Sparkles,
  ArrowRight,
  Eye,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color?: string) => void;
  onBuyNow: (product: Product, quantity: number, color?: string) => void;
  onSelectProduct?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  onSelectProduct
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!isOpen || !product) return null;

  const images = product.gallery && product.gallery.length > 0 ? [product.image, ...product.gallery] : [product.image];
  const activeColor = selectedColor || (product.colors[0]?.name || '');

  const handleAdd = () => {
    onAddToCart(product, quantity, activeColor);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
  };

  const handleDirectBuy = () => {
    onBuyNow(product, quantity, activeColor);
    onClose();
  };

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 80;

  // Filter 3 distinct recommendation layers (2 items per layer = Left & Right / दाएँ और बाएँ)
  const otherProducts = PRODUCTS.filter(p => p.id !== product.id);
  
  // Layer 1: Matching Accessories & Frequently Bought Together (2 items)
  const layer1Products = otherProducts.slice(0, 2);
  
  // Layer 2: Related & Alternative Tech in similar categories (2 items)
  const layer2Products = otherProducts.slice(2, 4);
  
  // Layer 3: Trending Customer Favorites & Top Deals (2 items)
  const layer3Products = otherProducts.slice(4, 6);

  const handleSwitchProduct = (newProd: Product) => {
    setSelectedImageIndex(0);
    setSelectedColor('');
    setQuantity(1);
    if (onSelectProduct) {
      onSelectProduct(newProd);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="bg-[#12161f] border border-slate-700/80 rounded-2xl w-full max-w-5xl text-white shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 my-4 max-h-[92vh] flex flex-col">
        
        {/* Top Header Bar with Amazon Gallery Style Banner */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#161c28] border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
            <h3 className="text-base sm:text-lg font-bold font-['Outfit'] text-white">
              प्रोडक्ट गैलरी (Product Gallery & Official 80% Deals)
            </h3>
          </div>
          
          <button
            id="product-detail-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto flex-1 divide-y divide-slate-800/80">
          
          {/* ========================================================= */}
          {/* 1. TOP MAIN STAGE: GALLERY + SPECS + BUY / ADD BUTTONS */}
          {/* ========================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-12 p-5 sm:p-7 gap-6">
            
            {/* Left Column: Visual Media Gallery with Multi-Thumbnails */}
            <div className="md:col-span-6 flex flex-col justify-between">
              <div>
                {/* Main Preview Image with Navigation */}
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-inner mb-3 flex items-center justify-center group">
                  <img
                    src={images[selectedImageIndex] || product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  
                  {/* Left / Right Nav Arrows */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
                        }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImageIndex((prev) => (prev + 1) % images.length);
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    <span className="px-3 py-1 rounded-md bg-red-600 text-white text-xs font-extrabold shadow-md flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" />
                      FLAT {discountPercent}% OFF
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-black/70 backdrop-blur-sm text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                      ✓ 8K Commercial Studio Shot
                    </span>
                  </div>
                </div>

                {/* Gallery Thumbnails Strip (Like Amazon App Screenshots) */}
                {images.length > 1 && (
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                          selectedImageIndex === idx 
                            ? 'border-orange-500 scale-105 shadow-md shadow-orange-500/20' 
                            : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Trust Badges */}
              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-800/80 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Free Express Doorstep Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>2-Year Brand Replacement Guarantee</span>
                </div>
              </div>
            </div>

            {/* Right Column: Title, 80% Pricing Breakdown, Specs & Action Buttons */}
            <div className="md:col-span-6 flex flex-col justify-between space-y-4">
              <div>
                {/* Category & Star Rating */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                    {product.category.replace('-', ' ')}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <div className="flex items-center text-amber-400">
                      <Star className="w-4 h-4 fill-amber-400" />
                    </div>
                    <strong className="text-white">{product.rating}</strong>
                    <span className="text-slate-500">({product.reviewsCount} reviews)</span>
                  </div>
                </div>

                {/* Product Title */}
                <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] leading-snug mb-3">
                  {product.name}
                </h2>

                {/* Price Display: Real UPI Amount (₹) + Crossed Out MRP */}
                <div className="bg-[#151c27] p-3.5 rounded-xl border border-slate-800 mb-3">
                  <div className="flex items-baseline gap-3 flex-wrap mb-1">
                    <span className="text-2xl sm:text-3xl font-extrabold text-orange-400 font-['Outfit']">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-slate-500 line-through">
                        MRP ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                      बचत: ₹{(product.originalPrice ? product.originalPrice - product.price : 0).toLocaleString('en-IN')} (80% Chhoot)
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    * Google Pay / PhonePe par keval <strong>₹{product.price.toLocaleString('en-IN')}</strong> hi katega.
                  </p>
                </div>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                  {product.description}
                </p>

                {/* Color Selection */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mb-3">
                    <span className="text-xs font-semibold text-slate-300 block mb-1.5">
                      Selected Finish: <strong className="text-white">{activeColor}</strong>
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      {product.colors.map((c) => (
                        <button
                          key={c.name}
                          onClick={() => setSelectedColor(c.name)}
                          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                            activeColor === c.name
                              ? 'border-orange-500 bg-orange-500/10 text-white shadow-xs'
                              : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-white/20"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Enhanced Technical Specs Dashboard */}
                <div className="bg-[#161c28] rounded-xl p-4 border border-slate-700/50 shadow-inner space-y-3">
                  <div className="flex items-center gap-2 text-orange-400 mb-1">
                    <Sliders className="w-4 h-4" />
                    <h4 className="text-sm font-bold font-['Outfit']">Detailed Specifications</h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.specs.processorOrSensor && (
                      <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">Processor / RAM</p>
                        <p className="text-xs text-white font-medium">{product.specs.processorOrSensor}</p>
                      </div>
                    )}
                    <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">Connectivity</p>
                      <p className="text-xs text-white font-medium">{product.specs.connectivity}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">Battery & Power</p>
                      <p className="text-xs text-white font-medium">{product.specs.batteryOrPower}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">Warranty</p>
                      <p className="text-xs text-white font-medium">{product.specs.warranty}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS: Add to Cart & Buy Now */}
              <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {/* Quantity */}
                <div className="flex items-center justify-between sm:justify-start border border-slate-700 rounded-xl bg-slate-900 p-1 shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 text-sm font-bold text-white min-w-[28px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer text-sm font-bold"
                  >
                    +
                  </button>
                </div>

                {/* 1. Add to Cart */}
                <button
                  id="modal-add-to-cart-btn"
                  onClick={handleAdd}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                    isAdded
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border-slate-700 active:scale-95'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-orange-400" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                {/* 2. Direct Buy Now (UPI) */}
                <button
                  id="modal-direct-buy-now-btn"
                  onClick={handleDirectBuy}
                  className="flex-1 py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white shadow-lg shadow-orange-950/40 active:scale-95 cursor-pointer"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>Buy Now • ₹{(product.price * quantity).toLocaleString('en-IN')}</span>
                </button>
              </div>

            </div>

          </div>

          {/* ========================================================= */}
          {/* 2. MIDDLE SECTION: REALISTIC TECHNICAL INFOGRAPHICS CARDS */}
          {/* (Matching user uploaded Amazon Product Gallery screenshots) */}
          {/* ========================================================= */}
          <div className="p-5 sm:p-7 bg-[#0e131d]">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <h3 className="text-base font-bold font-['Outfit'] text-white">
                Technical Highlights & Architectural Blueprints
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {/* Infographic 1: Architecture & Dimensions */}
              <div className="bg-[#151b26] border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-sky-400 mb-2">
                  <Maximize2 className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Product Dimensions</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-2">
                  Precision engineered chassis with balanced weight distribution and ergonomic tilt angles.
                </p>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-emerald-400">
                  {product.specs.processorOrSensor?.slice(0, 40) || 'Compact Studio Form Factor'}
                </div>
              </div>

              {/* Infographic 2: Smart Storage & Memory */}
              <div className="bg-[#151b26] border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-amber-400 mb-2">
                  <HardDrive className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Smart Storage & Speed</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-2">
                  Ultra-fast NVMe/UFS 4.0 data lanes with zero lag and high thermal endurance.
                </p>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-amber-300">
                  Tool-Free Rapid Expansion
                </div>
              </div>

              {/* Infographic 3: Cooling & Airflow */}
              <div className="bg-[#151b26] border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-teal-400 mb-2">
                  <Wind className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Stay Cool Airflow</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-2">
                  Optimized multi-vent dissipation to sustain maximum performance under pressure.
                </p>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-teal-300">
                  Low Heat • 80-Plus Eco Efficiency
                </div>
              </div>

              {/* Infographic 4: Diverse Connectors */}
              <div className="bg-[#151b26] border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-purple-400 mb-2">
                  <Tv className="w-4 h-4" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Diverse Connectors</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-2">
                  {product.specs.connectivity.slice(0, 75)}...
                </p>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-purple-300">
                  Universal Plug & Play Compatibility
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 3. LOWER SECTION: 3 LAYERS / 3 LINES OF RELATED PRODUCTS */}
          {/* (दाएँ और बाएँ 3 लेयर में सामान - Frequently Bought / Similar / Trending) */}
          {/* ========================================================= */}
          <div className="p-5 sm:p-7 bg-[#12161f] space-y-6">
            
            <div className="border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
                <Layers className="w-4 h-4" />
                <span>3 लेयर प्रोडक्ट्स (दाएँ और बाएँ 3 लाइनों में हमारे टॉप सामान)</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
                More Matching Gadgets & Recommended 80% Off Deals
              </h3>
            </div>

            {/* ---------------------------------------------------- */}
            {/* LAYER / LINE 1: Frequently Bought Together (दाएँ और बाएँ) */}
            {/* ---------------------------------------------------- */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs sm:text-sm font-bold text-slate-200 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  लाइन 1: अक्सर साथ खरीदे जाने वाले सामान (Frequently Bought Together)
                </h4>
                <span className="text-[11px] text-orange-400 font-bold">FLAT 80% OFF</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {layer1Products.map((p) => (
                  <div
                    key={p.id}
                    className="bg-[#161c28] border border-slate-800 hover:border-slate-700 rounded-xl p-3.5 flex gap-3.5 items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover bg-slate-900 border border-slate-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="px-1.5 py-0.2 rounded bg-red-600 text-white text-[9px] font-extrabold uppercase inline-block mb-1">
                          80% OFF
                        </span>
                        <h5 className="text-xs sm:text-sm font-bold text-white truncate font-['Outfit']">
                          {p.name}
                        </h5>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span className="text-sm font-extrabold text-orange-400 font-['Outfit']">
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-slate-500 line-through">
                            ₹{p.originalPrice?.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button
                        onClick={() => handleSwitchProduct(p)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-sky-400" />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => onAddToCart(p, 1)}
                        className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ---------------------------------------------------- */}
            {/* LAYER / LINE 2: Related Category Upgrades (दाएँ और बाएँ) */}
            {/* ---------------------------------------------------- */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs sm:text-sm font-bold text-slate-200 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  लाइन 2: समान श्रेणी के टॉप अपग्रेड्स (Related Category Best Sellers)
                </h4>
                <span className="text-[11px] text-sky-400 font-bold">TOP RATED</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {layer2Products.map((p) => (
                  <div
                    key={p.id}
                    className="bg-[#161c28] border border-slate-800 hover:border-slate-700 rounded-xl p-3.5 flex gap-3.5 items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover bg-slate-900 border border-slate-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="px-1.5 py-0.2 rounded bg-sky-600 text-white text-[9px] font-extrabold uppercase inline-block mb-1">
                          SUPER DEAL
                        </span>
                        <h5 className="text-xs sm:text-sm font-bold text-white truncate font-['Outfit']">
                          {p.name}
                        </h5>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span className="text-sm font-extrabold text-orange-400 font-['Outfit']">
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-slate-500 line-through">
                            ₹{p.originalPrice?.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button
                        onClick={() => handleSwitchProduct(p)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-sky-400" />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => onAddToCart(p, 1)}
                        className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ---------------------------------------------------- */}
            {/* LAYER / LINE 3: Customers Also Loved & Trending (दाएँ और बाएँ) */}
            {/* ---------------------------------------------------- */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs sm:text-sm font-bold text-slate-200 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  लाइन 3: ग्राहकों के अन्य पसंदीदा उपकरण (Trending Deals Customers Loved)
                </h4>
                <span className="text-[11px] text-emerald-400 font-bold">LIMITED STOCK</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {layer3Products.map((p) => (
                  <div
                    key={p.id}
                    className="bg-[#161c28] border border-slate-800 hover:border-slate-700 rounded-xl p-3.5 flex gap-3.5 items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover bg-slate-900 border border-slate-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="px-1.5 py-0.2 rounded bg-emerald-600 text-white text-[9px] font-extrabold uppercase inline-block mb-1">
                          80% SAVINGS
                        </span>
                        <h5 className="text-xs sm:text-sm font-bold text-white truncate font-['Outfit']">
                          {p.name}
                        </h5>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span className="text-sm font-extrabold text-orange-400 font-['Outfit']">
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-slate-500 line-through">
                            ₹{p.originalPrice?.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button
                        onClick={() => handleSwitchProduct(p)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5 text-sky-400" />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => onAddToCart(p, 1)}
                        className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
