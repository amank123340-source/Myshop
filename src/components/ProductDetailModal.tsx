import React, { useState, useEffect, useRef } from 'react';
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
  ChevronRight,
  Video,
  Store,
  Phone,
  Play,
  Pause,
  Grid,
  Search,
  ArrowLeft
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color?: string) => void;
  onBuyNow: (product: Product, quantity: number, color?: string) => void;
  onSelectProduct?: (product: Product) => void;
  allProducts?: Product[];
  onGoBack?: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
  allProducts = PRODUCTS,
  onGoBack
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Category filter and search for continuous catalog browsing
  const [catalogCategory, setCatalogCategory] = useState<string>('all');
  const [catalogSearch, setCatalogSearch] = useState<string>('');

  // Auto-Slide & Touch/Drag Swipe State
  const [isAutoPlayPaused, setIsAutoPlayPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const modalBodyRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number>(0);
  const touchCurrentX = useRef<number>(0);
  const mouseStartX = useRef<number>(0);
  const isMouseDown = useRef<boolean>(false);
  const autoPlayResumeTimeout = useRef<NodeJS.Timeout | null>(null);

  // Scroll to top whenever product changes
  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setIsPlayingVideo(false);
      setSelectedColor('');
      setQuantity(1);
      if (modalBodyRef.current) {
        modalBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [product?.id]);

  const images = product?.gallery && product.gallery.length > 0 
    ? [product.image, ...product.gallery] 
    : (product ? [product.image] : []);

  // 1. Auto-Play Carousel every 3 seconds
  useEffect(() => {
    if (!isOpen || !product || isAutoPlayPaused || isPlayingVideo || images.length <= 1) return;

    const interval = setInterval(() => {
      setSelectedImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isOpen, product, isAutoPlayPaused, isPlayingVideo, images.length]);

  // Pause helper that temporarily holds pause and auto-resumes
  const pauseAutoPlayTemporarily = (duration = 4000) => {
    setIsAutoPlayPaused(true);
    if (autoPlayResumeTimeout.current) {
      clearTimeout(autoPlayResumeTimeout.current);
    }
    autoPlayResumeTimeout.current = setTimeout(() => {
      setIsAutoPlayPaused(false);
    }, duration);
  };

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isPlayingVideo) return;
    setIsAutoPlayPaused(true);
    touchStartX.current = e.touches[0].clientX;
    touchCurrentX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || isPlayingVideo) return;
    touchCurrentX.current = e.touches[0].clientX;
    const deltaX = touchCurrentX.current - touchStartX.current;
    setDragOffset(Math.max(-70, Math.min(70, deltaX)));
  };

  const handleTouchEnd = () => {
    if (!isDragging || isPlayingVideo) return;
    const deltaX = touchCurrentX.current - touchStartX.current;
    const threshold = 35;

    if (deltaX > threshold) {
      // Swiped Right -> Previous image
      setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
    } else if (deltaX < -threshold) {
      // Swiped Left -> Next image
      setSelectedImageIndex((prev) => (prev + 1) % images.length);
    }

    setDragOffset(0);
    setIsDragging(false);
    pauseAutoPlayTemporarily();
  };

  // Mouse Drag Handlers for Desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isPlayingVideo) return;
    isMouseDown.current = true;
    mouseStartX.current = e.clientX;
    setIsAutoPlayPaused(true);
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown.current || isPlayingVideo) return;
    const deltaX = e.clientX - mouseStartX.current;
    setDragOffset(Math.max(-70, Math.min(70, deltaX)));
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isMouseDown.current) return;
    isMouseDown.current = false;
    const deltaX = e.clientX - mouseStartX.current;
    const threshold = 35;

    if (deltaX > threshold) {
      setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
    } else if (deltaX < -threshold) {
      setSelectedImageIndex((prev) => (prev + 1) % images.length);
    }

    setDragOffset(0);
    setIsDragging(false);
    pauseAutoPlayTemporarily();
  };

  const handleMouseLeave = () => {
    if (isMouseDown.current) {
      isMouseDown.current = false;
      setDragOffset(0);
      setIsDragging(false);
    }
    setIsAutoPlayPaused(false);
  };

  if (!isOpen || !product) return null;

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
  const otherProducts = allProducts.filter(p => p.id !== product.id);
  
  // Layer 1: Matching Accessories & Frequently Bought Together (2 items)
  const layer1Products = otherProducts.slice(0, 2);
  
  // Layer 2: Related & Alternative Tech in similar categories (2 items)
  const layer2Products = otherProducts.slice(2, 4);
  
  // Layer 3: Trending Customer Favorites & Top Deals (2 items)
  const layer3Products = otherProducts.slice(4, 6);

  // Filter continuous catalog items below
  const continuousCatalogProducts = otherProducts.filter(p => {
    const matchesCategory = catalogCategory === 'all' || p.category === catalogCategory;
    const matchesSearch = !catalogSearch.trim() || 
      p.name.toLowerCase().includes(catalogSearch.toLowerCase()) || 
      p.category.toLowerCase().includes(catalogSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categoriesList = [
    { id: 'all', label: 'सभी सामान (All Items)' },
    { id: 'phones', label: 'स्मार्टफोन्स (Phones)' },
    { id: 'laptops', label: 'लैपटॉप्स (Laptops)' },
    { id: 'computers', label: 'कंप्यूटर्स (PCs)' },
    { id: 'tvs', label: 'स्मार्ट टीवी (TVs)' },
    { id: 'cameras', label: 'कैमरे (Cameras)' },
    { id: 'drones', label: 'ड्रोन (Drones)' },
    { id: 'audio', label: 'ऑडियो व हेडफोन (Audio)' },
    { id: 'tablets', label: 'टैबलेट्स (Tablets)' },
    { id: 'wearables', label: 'स्मार्टवॉच (Wearables)' },
  ];

  const handleSwitchProduct = (newProd: Product) => {
    setSelectedImageIndex(0);
    setIsPlayingVideo(false);
    setSelectedColor('');
    setQuantity(1);
    if (onSelectProduct) {
      onSelectProduct(newProd);
    }
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="bg-[#12161f] border border-slate-700/80 rounded-2xl w-full max-w-5xl text-white shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 my-4 max-h-[94vh] flex flex-col">
        
        {/* Top Header Bar with Amazon Gallery Style Banner & Real Step-by-Step Back Navigation */}
        <div className="flex items-center justify-between px-3 sm:px-5 py-3 bg-[#161c28] border-b border-slate-800 shrink-0 gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* Step-by-Step Back Button (History Stack) */}
            <button
              onClick={onGoBack || onClose}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 flex items-center gap-1.5 shadow-sm transition-all cursor-pointer shrink-0"
              title="पिछली स्क्रीन या पिछले सामान पर वापस जाएँ"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-orange-400" />
              <span>वापस (Back)</span>
            </button>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 truncate">
              <span className="hidden sm:inline text-slate-500">होम</span>
              <span className="hidden sm:inline text-slate-600">/</span>
              <span className="capitalize text-slate-300 truncate hidden md:inline">{product.category}</span>
              <span className="text-slate-600 hidden md:inline">/</span>
              <span className="text-orange-400 font-bold truncate max-w-[140px] sm:max-w-xs">{product.name}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 text-[11px] font-bold border border-orange-500/30">
              <Sparkles className="w-3 h-3 text-orange-400" />
              <span>80% Off Store</span>
            </span>

            <button
              id="product-detail-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              title="बंद करें (Close)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body (Continuous Feed) */}
        <div ref={modalBodyRef} className="overflow-y-auto flex-1 divide-y divide-slate-800/80">
          
          {/* ========================================================= */}
          {/* 1. TOP MAIN STAGE: GALLERY + SPECS + BUY / ADD BUTTONS */}
          {/* ========================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-12 p-5 sm:p-7 gap-6">
            
            {/* Left Column: Visual Media Gallery with Multi-Thumbnails */}
            <div className="md:col-span-6 flex flex-col justify-between">
              <div>
                {/* Main Preview: Video or Interactive Image Carousel */}
                <div 
                  id="product-gallery-carousel-stage"
                  className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-inner mb-3 flex items-center justify-center select-none cursor-grab active:cursor-grabbing group"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseEnter={() => setIsAutoPlayPaused(true)}
                  onMouseLeave={handleMouseLeave}
                >
                  {isPlayingVideo && product.videoUrl ? (
                    <video
                      src={product.videoUrl}
                      controls
                      autoPlay
                      className="w-full h-full object-contain bg-black select-auto"
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
                      style={{ transform: `translateX(${dragOffset}px)` }}
                    >
                      <SafeImage
                        src={images[selectedImageIndex] || product.image}
                        alt={`${product.name} - View ${selectedImageIndex + 1}`}
                        category={product.category}
                        className="w-full h-full object-cover pointer-events-none transition-transform duration-300 group-hover:scale-102"
                      />
                    </div>
                  )}
                  
                  {/* Left / Right Nav Arrows (Prominent and responsive) */}
                  {!isPlayingVideo && images.length > 1 && (
                    <>
                      <button
                        id="product-carousel-prev-btn"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
                          pauseAutoPlayTemporarily();
                        }}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/65 hover:bg-orange-600 active:scale-90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all opacity-90 sm:opacity-75 sm:group-hover:opacity-100 z-20 cursor-pointer shadow-lg shadow-black/50"
                        title="Previous Image (पिछली फोटो)"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        id="product-carousel-next-btn"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImageIndex((prev) => (prev + 1) % images.length);
                          pauseAutoPlayTemporarily();
                        }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/65 hover:bg-orange-600 active:scale-90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all opacity-90 sm:opacity-75 sm:group-hover:opacity-100 z-20 cursor-pointer shadow-lg shadow-black/50"
                        title="Next Image (अगली फोटो)"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>

                      {/* Dot Indicators */}
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 z-10 pointer-events-auto">
                        {images.map((_, idx) => (
                          <button
                            key={idx}
                            id={`carousel-dot-${idx}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedImageIndex(idx);
                              pauseAutoPlayTemporarily();
                            }}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                              selectedImageIndex === idx 
                                ? 'w-6 bg-orange-500 shadow-sm shadow-orange-500/80' 
                                : 'w-2 bg-slate-400/60 hover:bg-white'
                            }`}
                            title={`Slide ${idx + 1}`}
                          />
                        ))}
                      </div>

                      {/* Auto-Slide Indicator Pill */}
                      <div className="absolute bottom-3 right-3 z-10 hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md border border-slate-700 text-[10px] text-slate-300 pointer-events-none">
                        {isAutoPlayPaused ? (
                          <>
                            <Pause className="w-2.5 h-2.5 text-amber-400" />
                            <span>Paused (Hover/Touch)</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-2.5 h-2.5 text-emerald-400 animate-pulse" />
                            <span>3s Auto-Slide</span>
                          </>
                        )}
                      </div>
                    </>
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none z-10">
                    <span className="px-3 py-1 rounded-md bg-red-600 text-white text-xs font-extrabold shadow-md flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" />
                      FLAT {discountPercent}% OFF
                    </span>
                    {product.condition && (
                      <span className="px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-extrabold shadow-sm">
                        {product.condition}
                      </span>
                    )}
                  </div>

                  {/* Image Counter Badge on Top Right */}
                  {!isPlayingVideo && images.length > 1 && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-slate-700 text-[11px] font-mono text-slate-200 z-10 pointer-events-none">
                      {selectedImageIndex + 1} / {images.length}
                    </div>
                  )}
                </div>

                {/* Gallery & Video Thumbnails Strip */}
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      id={`gallery-thumb-${idx}`}
                      onClick={() => {
                        setSelectedImageIndex(idx);
                        setIsPlayingVideo(false);
                        pauseAutoPlayTemporarily();
                      }}
                      className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                        !isPlayingVideo && selectedImageIndex === idx 
                          ? 'border-orange-500 scale-105 shadow-lg shadow-orange-500/30 ring-2 ring-orange-500/20' 
                          : 'border-slate-800 opacity-60 hover:opacity-100 hover:border-slate-600'
                      }`}
                      title={`Photo ${idx + 1}`}
                    >
                      <SafeImage 
                        src={img} 
                        alt={`Thumbnail ${idx + 1}`} 
                        category={product.category}
                        className="w-full h-full object-cover" 
                      />
                      {!isPlayingVideo && selectedImageIndex === idx && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500"></div>
                      )}
                    </button>
                  ))}

                  {/* Video Play Button in Thumbnails if Available */}
                  {product.videoUrl && (
                    <button
                      id="gallery-video-thumb"
                      onClick={() => {
                        setIsPlayingVideo(true);
                        setIsAutoPlayPaused(true);
                      }}
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 flex flex-col items-center justify-center bg-purple-950/70 text-purple-300 transition-all cursor-pointer shrink-0 ${
                        isPlayingVideo
                          ? 'border-purple-500 scale-105 shadow-lg shadow-purple-500/40 text-white ring-2 ring-purple-500/20'
                          : 'border-slate-800 hover:border-purple-500'
                      }`}
                      title="Play Demo Video"
                    >
                      <Video className="w-6 h-6" />
                      <span className="text-[9px] font-bold mt-0.5">डेमो वीडियो</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Trust Badges */}
              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-800/80 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Free Express Doorstep Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>2-Year Brand / Vendor Guarantee</span>
                </div>
              </div>
            </div>

            {/* Right Column: Title, Vendor Info, 80% Pricing Breakdown, Specs & Action Buttons */}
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
                <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] leading-snug mb-2">
                  {product.name}
                </h2>

                {/* Multi-Vendor Seller Information Card */}
                <div className="bg-[#182030] rounded-xl p-3 border border-slate-700/80 flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-orange-600/20 border border-orange-500/40 text-orange-400 flex items-center justify-center shrink-0">
                      <Store className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">
                          {product.sellerName || 'अमन इलेक्ट्रॉनिक्स डिजिटल हब'}
                        </span>
                        <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-bold border border-emerald-500/30">
                          ✓ Verified
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        वेंडर ID: <strong className="text-orange-400 font-mono">{product.vendorId || 'VENDOR-8842'}</strong>
                      </p>
                    </div>
                  </div>

                  <span className="px-2 py-1 rounded-md bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700 shrink-0">
                    100% सेफ डिलीवरी
                  </span>
                </div>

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
                      <SafeImage
                        src={p.image}
                        alt={p.name}
                        category={p.category}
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
                      <SafeImage
                        src={p.image}
                        alt={p.name}
                        category={p.category}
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
                      <SafeImage
                        src={p.image}
                        alt={p.name}
                        category={p.category}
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

            {/* ---------------------------------------------------- */}
            {/* SECTION 4: ALL STORE PRODUCTS CONTINUOUS EXPLORER */}
            {/* (स्टोर के बाकी सभी सामान - बिना रुके लगातार ब्राउज़ करें) */}
            {/* ---------------------------------------------------- */}
            <div className="pt-6 border-t border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-orange-400">
                    <Grid className="w-4 h-4" />
                    <span>स्टोर के बाकी सभी सामान (Continuous Store Explorer)</span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white font-['Outfit'] mt-0.5">
                    Explore Everything In Stock • Flat 80% Super Discount
                  </h4>
                  <p className="text-xs text-slate-400">
                    किसी भी सामान पर क्लिक करें — पेज तुरंत उस सामान पर अपडेट हो जाएगा।
                  </p>
                </div>

                {/* Instant Search Box in Modal */}
                <div className="relative min-w-[200px] sm:min-w-[240px]">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="सर्च करें (Search catalog)..."
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  {catalogSearch && (
                    <button
                      onClick={() => setCatalogSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter Pills (Horizontal Scrollable) */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
                {categoriesList.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCatalogCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      catalogCategory === cat.id
                        ? 'bg-orange-600 text-white shadow-md shadow-orange-950/40'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* All Store Products 2-Column Grid (दाएँ और बाएँ) */}
              {continuousCatalogProducts.length === 0 ? (
                <div className="text-center py-8 bg-slate-900/50 rounded-xl border border-slate-800 text-slate-400 text-xs">
                  कोई सामान नहीं मिला। कृपया दूसरा फ़िल्टर चुनें।
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
                  {continuousCatalogProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleSwitchProduct(p)}
                      className="bg-[#161c28] border border-slate-800 hover:border-orange-500/60 rounded-xl p-3 flex flex-col justify-between transition-all group cursor-pointer hover:shadow-lg"
                    >
                      <div>
                        {/* Image & Discount Pill */}
                        <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800 mb-2.5">
                          <SafeImage
                            src={p.image}
                            alt={p.name}
                            category={p.category}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-extrabold shadow-sm">
                            80% OFF
                          </span>
                          <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/70 text-slate-300 text-[9px] font-mono capitalize">
                            {p.category}
                          </span>
                        </div>

                        {/* Title & Specs */}
                        <h5 className="text-xs sm:text-sm font-bold text-white line-clamp-1 group-hover:text-orange-400 transition-colors font-['Outfit']">
                          {p.name}
                        </h5>
                        <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                          {p.description ? p.description.slice(0, 60) : ''}
                        </p>

                        {/* Pricing */}
                        <div className="flex items-baseline gap-2 mt-1.5">
                          <span className="text-sm font-black text-orange-400 font-['Outfit']">
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-slate-500 line-through">
                            ₹{p.originalPrice?.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-800/80">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSwitchProduct(p);
                          }}
                          className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center justify-center gap-1 cursor-pointer transition-all"
                        >
                          <Eye className="w-3 h-3 text-sky-400" />
                          <span>देखें (View)</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart(p, 1);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center justify-center gap-1 shadow-sm cursor-pointer transition-all"
                          title="Add to Cart"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
