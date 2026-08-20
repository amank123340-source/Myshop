import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  Battery, 
  Cpu, 
  Smartphone, 
  Camera, 
  ShieldCheck, 
  Star, 
  Check, 
  ShoppingBag, 
  ArrowRight, 
  Sparkles, 
  Flame, 
  Tag, 
  Eye, 
  Truck, 
  RotateCcw, 
  Award, 
  Sliders, 
  Layers, 
  Maximize2, 
  Tv, 
  Wifi, 
  ChevronLeft,
  ChevronRight, 
  CheckCircle2,
  Box,
  Volume2,
  Droplets,
  Gauge,
  Play,
  Pause,
  Share2,
  Heart,
  Quote,
  Shield,
  Bot,
  Compass,
  CheckCircle,
  ExternalLink,
  Laptop,
  Headphones,
  SlidersHorizontal,
  Info
} from 'lucide-react';
import { Product } from '../types';

interface ProductLandingPageProps {
  product: Product;
  onAddToCart: (product: Product, color?: string) => void;
  onBuyNow: (product: Product, color?: string) => void;
  onBackToShop: () => void;
}

export interface FeatureSlide {
  id: number;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  type: 'device_front_back' | 'reviews' | 'camera_island' | 'tri_chips' | 'display_165hz' | 'detailmax_camera' | 'battery_7400' | 'awards_colors' | 'ip_ratings' | 'gemini_ai';
}

export const ONEPLUS_15R_SLIDES: FeatureSlide[] = [
  {
    id: 1,
    badge: '1. DESIGN & DISPLAY',
    badgeColor: 'bg-orange-600',
    title: 'OnePlus 15R (Charcoal Black)',
    subtitle: 'Never Settle 1.5K ProXDR Curved Display & Precision Matte Chassis',
    type: 'device_front_back'
  },
  {
    id: 2,
    badge: '2. EXPERT ACCLAIM',
    badgeColor: 'bg-emerald-600',
    title: 'What the Experts Say...',
    subtitle: 'Top Media Reviews from The Indian Express, MensXP, Smartprix, Gadgets 360, Editorji & IBT',
    type: 'reviews'
  },
  {
    id: 3,
    badge: '3. CRAFTSMANSHIP',
    badgeColor: 'bg-zinc-700',
    title: 'Precision Matte Camera Visor',
    subtitle: 'Silk-touch Frosted AG Glass with Dual-Lens Oval Visor & Alert Slider',
    type: 'camera_island'
  },
  {
    id: 4,
    badge: '4. TRI-CHIPS SILICON',
    badgeColor: 'bg-amber-600',
    title: 'The Ultimate Tri-Chips',
    subtitle: "World's first Snapdragon® 8 Gen 5* • 3200Hz Touch Chip • Router-grade Wi-Fi Chip",
    type: 'tri_chips'
  },
  {
    id: 5,
    badge: '5. 165HZ DISPLAY',
    badgeColor: 'bg-emerald-600',
    title: "Segment's first 165Hz display*",
    subtitle: 'Witness the 165Hz, 1.5K flagship display perfected for lightning-fast visuals that flow.',
    type: 'display_165hz'
  },
  {
    id: 6,
    badge: '6. COMPUTATIONAL CAM',
    badgeColor: 'bg-blue-600',
    title: 'Ultra Clear Computational Photography',
    subtitle: 'Detailmax Engine • 50MP Sony IMX906 OIS • 32MP Front AF • 8MP 112° Ultrawide',
    type: 'detailmax_camera'
  },
  {
    id: 7,
    badge: '7. GLACIER BATTERY',
    badgeColor: 'bg-emerald-600',
    title: 'Power Up Not Down',
    subtitle: 'Our Biggest Battery ever with 7400mAh & 120W SUPERVOOC Flash Charging',
    type: 'battery_7400'
  },
  {
    id: 8,
    badge: '8. USER CHOICE AWARD',
    badgeColor: 'bg-purple-600',
    title: 'Most loved Smartphone Brand of 2025',
    subtitle: 'The User choice Award • Indian Gadget Awards 2025 • Charcoal Black & Sage Green',
    type: 'awards_colors'
  },
  {
    id: 9,
    badge: '9. QUAD IP RATINGS',
    badgeColor: 'bg-sky-600',
    title: "Industry's Most Complete IP Ratings*",
    subtitle: 'IP66 Jet Resistant • IP68 Submersion • IP69 High-Temp • IP69K Industrial Steam Armor',
    type: 'ip_ratings'
  },
  {
    id: 10,
    badge: '10. PLUS MIND & GEMINI',
    badgeColor: 'bg-indigo-600',
    title: 'Save with Plus Mind, Search with Gemini',
    subtitle: 'One tap to save schedule • Plan 5-day trips • Multi-modal Contextual AI',
    type: 'gemini_ai'
  }
];

export const ProductLandingPage: React.FC<ProductLandingPageProps> = ({
  product,
  onAddToCart,
  onBuyNow,
  onBackToShop
}) => {
  const [selectedColor, setSelectedColor] = useState<string>('Charcoal Black');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);
  const [isSimulatingCharge, setIsSimulatingCharge] = useState(false);
  const [chargeProgress, setChargeProgress] = useState(35);
  const [viewMode, setViewMode] = useState<'poster' | 'dark'>('poster');
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const sliderRef = useRef<HTMLDivElement>(null);

  // Auto-play timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % ONEPLUS_15R_SLIDES.length);
      }, 4500);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Keyboard navigation support (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNextSlide();
      } else if (e.key === 'ArrowLeft') {
        handlePrevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % ONEPLUS_15R_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + ONEPLUS_15R_SLIDES.length) % ONEPLUS_15R_SLIDES.length);
  };

  // Touch Swipe Handlers for Mobile (दाएँ और बाएँ)
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > 45;
    const isRightSwipe = distance < -45;

    if (isLeftSwipe) {
      handleNextSlide();
    } else if (isRightSwipe) {
      handlePrevSlide();
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  const handleAddToCartClick = () => {
    onAddToCart(product, selectedColor);
    setIsAddedRecently(true);
    setTimeout(() => {
      setIsAddedRecently(false);
    }, 2000);
  };

  const handleBuyNowClick = () => {
    onBuyNow(product, selectedColor);
  };

  const handleStartChargeDemo = () => {
    if (isSimulatingCharge) return;
    setIsSimulatingCharge(true);
    setChargeProgress(15);
    const interval = setInterval(() => {
      setChargeProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsSimulatingCharge(false), 1200);
          return 100;
        }
        return prev + 15;
      });
    }, 250);
  };

  const currentSlide = ONEPLUS_15R_SLIDES[currentSlideIndex];

  return (
    <div id="oneplus-15r-landing-page" className="bg-[#080c14] text-white min-h-screen selection:bg-orange-500 selection:text-white font-sans pb-24">
      
      {/* 1. TOP BREADCRUMB & QUICK LAUNCH BAR */}
      <div className="bg-[#0f1523] border-b border-slate-800/90 py-2.5 px-4 sm:px-8 sticky top-14 sm:top-18 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <button 
              onClick={onBackToShop}
              className="hover:text-orange-400 transition-colors cursor-pointer flex items-center gap-1 font-semibold"
            >
              <span>← All Products</span>
            </button>
            <span className="text-slate-600">/</span>
            <span className="text-orange-400 font-extrabold hidden sm:inline truncate max-w-xs md:max-w-md">
              OnePlus 15R 5G (Snapdragon 8 Gen 5 • 7400mAh)
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-bold">MRP:</span>
              <span className="text-slate-500 line-through">₹24,999</span>
              <span className="text-orange-400 font-black text-sm font-['Outfit']">MRP ₹5,000</span>
              <span className="bg-red-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded animate-pulse">
                80% OFF
              </span>
            </div>

            <button
              id="landing-quick-buy-btn"
              onClick={handleBuyNowClick}
              className="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all shadow-md shadow-orange-950/50 flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Instant Buy MRP ₹5,000</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. INTERACTIVE 10-SLIDE MULTI-IMAGE CAROUSEL & SWIPER */}
      <section className="relative pt-6 pb-8 lg:pt-10 lg:pb-12 overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-[#080c14] via-[#0d1422] to-[#080c14]">
        
        {/* Ambient Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-orange-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header with Left-Right Swiping Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[11px] font-extrabold uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>OnePlus 15R Official Image Gallery</span>
              </div>
              <p className="text-xs text-slate-300 font-medium">
                👉 <strong className="text-orange-400">दाएँ (Right →)</strong> और <strong className="text-orange-400">बाएँ (← Left)</strong> बटन पर क्लिक करें या स्वाइप करके सभी 10 इमेज देखें
              </p>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode(viewMode === 'poster' ? 'dark' : 'poster')}
                className="px-2.5 py-1.5 rounded-xl border border-slate-700 bg-slate-800/90 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                title="Toggle Poster / Studio Dark background"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-[11px]">{viewMode === 'poster' ? 'Poster White' : 'Studio Dark'}</span>
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isPlaying 
                    ? 'bg-orange-600/20 border-orange-500/40 text-orange-400' 
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white'
                }`}
                title={isPlaying ? 'Pause auto-sliding' : 'Auto slide images'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span className="text-[11px]">{isPlaying ? 'Auto-Slide On' : 'Auto-Slide'}</span>
              </button>

              <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-extrabold text-slate-300">
                <span className="text-orange-400 font-black">{currentSlideIndex + 1}</span> / {ONEPLUS_15R_SLIDES.length}
              </span>
            </div>
          </div>

          {/* MAIN INTERACTIVE SLIDER STAGE */}
          <div 
            ref={sliderRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`relative w-full min-h-[460px] sm:min-h-[520px] md:min-h-[560px] lg:min-h-[600px] rounded-3xl overflow-hidden border-2 border-slate-700 shadow-2xl transition-all duration-300 flex items-center justify-center select-none ${
              viewMode === 'poster' 
                ? 'bg-[#ffffff] text-slate-900' 
                : 'bg-gradient-to-br from-slate-950 via-[#101726] to-[#070b12] text-white'
            }`}
          >
            {/* Left Navigation Arrow (बाएँ) */}
            <button
              id="slider-prev-btn"
              onClick={handlePrevSlide}
              aria-label="Previous Slide (बाएँ)"
              className="absolute left-3 sm:left-6 z-40 p-3 sm:p-4 rounded-2xl bg-black/80 hover:bg-orange-600 text-white border border-white/20 hover:border-orange-500 backdrop-blur-md shadow-2xl transition-all cursor-pointer active:scale-90 group flex items-center gap-1"
            >
              <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              <span className="hidden sm:inline text-xs font-bold">बाएँ</span>
            </button>

            {/* Right Navigation Arrow (दाएँ) */}
            <button
              id="slider-next-btn"
              onClick={handleNextSlide}
              aria-label="Next Slide (दाएँ)"
              className="absolute right-3 sm:right-6 z-40 p-3 sm:p-4 rounded-2xl bg-black/80 hover:bg-orange-600 text-white border border-white/20 hover:border-orange-500 backdrop-blur-md shadow-2xl transition-all cursor-pointer active:scale-90 group flex items-center gap-1"
            >
              <span className="hidden sm:inline text-xs font-bold">दाएँ</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Floating Category Badge */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-30 flex items-center gap-2">
              <span className={`${currentSlide.badgeColor} text-white text-[11px] sm:text-xs font-black px-3 py-1 rounded-full shadow-lg border border-white/20 tracking-wider`}>
                {currentSlide.badge}
              </span>
            </div>

            {/* SLIDE CONTENT RENDERER (FAITHFULLY RECREATING THE 10 UPLOADED SCREENSHOTS) */}
            <div className="w-full h-full p-4 sm:p-8 md:p-12 flex flex-col items-center justify-center text-center relative z-10 transition-all duration-500">
              
              {/* SLIDE 1: OnePlus 15R Charcoal Black (Front & Back) */}
              {currentSlide.type === 'device_front_back' && (
                <div className="flex flex-col items-center justify-center max-w-2xl animate-fadeIn">
                  <div className="flex items-center justify-center gap-4 sm:gap-8 my-2">
                    {/* Back View */}
                    <div className="w-28 sm:w-36 md:w-44 aspect-[1/2.1] rounded-3xl bg-[#1c1c1f] border-2 border-slate-700 p-2 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                      <div className="w-12 sm:w-14 h-20 sm:h-24 rounded-2xl bg-[#141416] border border-slate-600 p-1.5 flex flex-col items-center justify-between shadow-inner">
                        <div className="w-6 sm:w-7 h-6 sm:h-7 rounded-full bg-black border border-slate-700 flex items-center justify-center">
                          <div className="w-3.5 h-3.5 rounded-full bg-blue-500/70" />
                        </div>
                        <div className="w-6 sm:w-7 h-6 sm:h-7 rounded-full bg-black border border-slate-700 flex items-center justify-center">
                          <div className="w-3.5 h-3.5 rounded-full bg-blue-500/70" />
                        </div>
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      </div>
                      <div className="text-center font-black text-slate-400 text-sm tracking-tighter pb-2">1+</div>
                    </div>

                    {/* Front View */}
                    <div className="w-32 sm:w-40 md:w-48 aspect-[1/2.1] rounded-3xl bg-black border-2 border-slate-800 p-1 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                      <div className="w-full h-full rounded-2xl bg-gradient-to-b from-[#0a192f] via-[#102a4e] to-[#050e1a] p-4 flex flex-col justify-between items-center text-center relative overflow-hidden">
                        {/* 3D Glowing Blue Sphere Wallpaper */}
                        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-32 h-32 bg-blue-500/40 rounded-full blur-xl" />
                        <div className="w-28 h-28 rounded-full border border-blue-400/40 bg-gradient-to-tr from-blue-700/80 to-sky-300/40 mx-auto shadow-inner flex items-center justify-center relative z-10">
                          <div className="w-16 h-16 rounded-full bg-blue-900/60 border border-blue-300/30" />
                        </div>

                        {/* Top punch-hole camera */}
                        <div className="w-2.5 h-2.5 rounded-full bg-black border border-slate-700 mx-auto relative z-20" />

                        {/* Center "Never Settle" Text */}
                        <div className="relative z-20 space-y-0.5">
                          <span className="text-2xl sm:text-3xl font-black text-white font-['Outfit'] block leading-tight tracking-tight">
                            Never Settle
                          </span>
                          <span className="text-[10px] text-blue-200 font-semibold block">OnePlus 15R 5G</span>
                        </div>

                        <span className="text-[9px] text-blue-300/80 relative z-20">165Hz ProXDR AMOLED</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className={`text-xl sm:text-2xl font-black font-['Outfit'] ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                      OnePlus 15R 5G (Charcoal Black)
                    </h3>
                    <p className={`text-xs mt-1 ${viewMode === 'poster' ? 'text-slate-600' : 'text-slate-400'}`}>
                      12GB RAM + 256GB Storage • 165Hz 1.5K ProXDR Curved Display & Frosted Silk Matte Chassis
                    </p>
                  </div>
                </div>
              )}

              {/* SLIDE 2: What the Experts Say... (Exact Media Quotes) */}
              {currentSlide.type === 'reviews' && (
                <div className="w-full max-w-4xl animate-fadeIn text-left">
                  <h3 className={`text-2xl sm:text-3xl font-black font-['Outfit'] mb-6 text-center ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    What the Experts Say...
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {/* MensXP */}
                    <div className={`p-4 rounded-2xl border shadow-sm ${viewMode === 'poster' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                      <div className="inline-block bg-[#ff5100] text-white px-2 py-0.5 rounded font-black text-xs uppercase tracking-wider mb-2">
                        mensxp
                      </div>
                      <p className={`text-xs leading-relaxed font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        “Battery life is one of the 15R’s strongest arguments and a big reason to pick up this phone.”
                      </p>
                    </div>

                    {/* The Indian Express */}
                    <div className={`p-4 rounded-2xl border shadow-sm ${viewMode === 'poster' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                      <div className="flex items-center gap-1 text-[#b91c1c] font-serif font-black text-xs uppercase tracking-tight mb-2">
                        <span>The Indian EXPRESS</span>
                      </div>
                      <p className={`text-xs leading-relaxed font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        “One of the most durable phones in its class”
                      </p>
                    </div>

                    {/* Smartprix */}
                    <div className={`p-4 rounded-2xl border shadow-sm ${viewMode === 'poster' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                      <div className="text-[#0284c7] font-black text-xs lowercase tracking-wider mb-2">
                        smartprix
                      </div>
                      <p className={`text-xs leading-relaxed font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        “The Sony IMX906 sensor paired with the DetailMax Engine delivers excellent results across a wide range of conditions.”
                      </p>
                    </div>

                    {/* Gadgets 360 */}
                    <div className={`p-4 rounded-2xl border shadow-sm ${viewMode === 'poster' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                      <div className="flex items-center gap-1 text-[#e11d48] font-black text-xs mb-2">
                        <span>Gadgets 360</span>
                        <span className="text-[9px] text-slate-500 font-normal">An NDTV venture</span>
                      </div>
                      <p className={`text-xs leading-relaxed font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        “Videos have good colour balance, exposure control, and stabilisation, making the phone a good option to consider for content creators.”
                      </p>
                    </div>

                    {/* Editorji */}
                    <div className={`p-4 rounded-2xl border shadow-sm ${viewMode === 'poster' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                      <div className="flex items-center gap-1 text-[#06b6d4] font-black text-xs lowercase mb-2">
                        <div className="w-3.5 h-3.5 rounded-full bg-[#06b6d4] text-white flex items-center justify-center text-[8px]">▶</div>
                        <span>editorji</span>
                      </div>
                      <p className={`text-xs leading-relaxed font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        “The standout for me is Plus Mind. It is one of those rare AI features that actually fits into regular use.”
                      </p>
                    </div>

                    {/* IBT */}
                    <div className={`p-4 rounded-2xl border shadow-sm ${viewMode === 'poster' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                      <div className={`font-serif font-black text-xs mb-2 ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                        IBT
                      </div>
                      <p className={`text-xs leading-relaxed font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        “If the hardware delivers power, the software makes sure it feels refined. OxygenOS 16 is easily one of the best Android skins available today.”
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 3: Camera Island Macro Close-up */}
              {currentSlide.type === 'camera_island' && (
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-3xl animate-fadeIn">
                  <div className="w-56 aspect-[3/4] rounded-3xl bg-[#18181b] border-2 border-slate-700 p-4 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden">
                    {/* Camera Island */}
                    <div className="w-28 h-40 rounded-3xl bg-[#121214] border border-slate-600 p-2.5 flex flex-col items-center justify-between shadow-2xl relative">
                      <div className="w-12 h-12 rounded-full bg-black border-2 border-slate-700 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-sky-500/80 shadow-lg" />
                      </div>
                      <div className="w-12 h-12 rounded-full bg-black border-2 border-slate-700 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-sky-500/80 shadow-lg" />
                      </div>
                      <div className="w-2 h-2 rounded-full bg-amber-400" />
                    </div>
                    <div className="mt-4 font-black text-slate-500 text-sm">1+</div>
                  </div>

                  <div className={`text-left max-w-md ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    <span className="text-xs font-extrabold text-orange-500 uppercase tracking-widest block mb-1">
                      Matte Charcoal Aesthetic
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black font-['Outfit']">
                      Precision Oval Camera Module
                    </h3>
                    <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${viewMode === 'poster' ? 'text-slate-600' : 'text-slate-400'}`}>
                      Silk matte frosted AG back panel resistant to smudges and scratches. CNC-machined dual lens visor housing the 50MP Sony IMX906 OIS sensor with zero camera shake.
                    </p>
                  </div>
                </div>
              )}

              {/* SLIDE 4: The Ultimate Tri-Chips */}
              {currentSlide.type === 'tri_chips' && (
                <div className="w-full max-w-4xl text-center animate-fadeIn">
                  <h3 className={`text-3xl sm:text-5xl font-black font-['Outfit'] mb-2 ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    The Ultimate Tri-Chips
                  </h3>
                  <div className={`text-xs sm:text-sm font-medium mb-8 max-w-xl mx-auto space-y-0.5 ${viewMode === 'poster' ? 'text-slate-600' : 'text-slate-300'}`}>
                    <p>• World's first Snapdragon® 8 Gen 5*</p>
                    <p>• 3200Hz Touch Response Chip</p>
                    <p>• Router-grade Wi-Fi Chip</p>
                  </div>

                  {/* 3 Silicon Chips Layout */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
                    {/* Touch Response Chip */}
                    <div className="bg-[#0f172a] border-2 border-emerald-500/60 p-5 rounded-2xl shadow-xl text-center">
                      <div className="w-14 h-14 rounded-xl bg-emerald-500/20 border border-emerald-500/40 mx-auto flex items-center justify-center text-emerald-400 font-black text-sm mb-3">
                        3200Hz
                      </div>
                      <h4 className="text-sm font-extrabold text-white">Touch Response Chip</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Ultra-low latency instant finger response
                      </p>
                    </div>

                    {/* Snapdragon 8 Gen 5 */}
                    <div className="bg-[#fffbeb] border-2 border-amber-500 p-5 rounded-2xl shadow-xl text-center text-slate-900">
                      <div className="flex items-center justify-center gap-1 text-red-600 font-extrabold text-xs mb-1">
                        <Flame className="w-3.5 h-3.5 fill-current" />
                        <span>Snapdragon</span>
                      </div>
                      <div className="text-4xl font-black text-slate-900 font-['Outfit']">8</div>
                      <div className="text-xs font-black text-red-600 uppercase tracking-widest">Gen 5</div>
                      <p className="text-[11px] text-slate-700 font-bold mt-2">
                        World's First 3nm Oryon CPU
                      </p>
                    </div>

                    {/* G2 Wi-Fi Chip */}
                    <div className="bg-[#0f172a] border-2 border-sky-500/60 p-5 rounded-2xl shadow-xl text-center">
                      <div className="w-14 h-14 rounded-xl bg-sky-500/20 border border-sky-500/40 mx-auto flex items-center justify-center text-sky-400 font-black text-sm mb-3">
                        G2
                      </div>
                      <h4 className="text-sm font-extrabold text-white">Wi-Fi Chip</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Router-grade network stability & 360° antennas
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 text-[10px] text-slate-400">*T&C Apply</div>
                </div>
              )}

              {/* SLIDE 5: Segment's first 165Hz display* */}
              {currentSlide.type === 'display_165hz' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <h3 className={`text-3xl sm:text-5xl font-black font-['Outfit'] mb-2 ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    Segment's first 165Hz display*
                  </h3>
                  <p className={`text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed ${viewMode === 'poster' ? 'text-slate-600' : 'text-slate-300'}`}>
                    Witness the 165Hz, 1.5K flagship display perfected for lightning-fast visuals that flow.
                  </p>

                  {/* Horizontal Phone Graphic on White/Green Surface with 3D 165Hz Typography Shadow */}
                  <div className="relative max-w-lg mx-auto py-6">
                    <div className="w-full h-32 sm:h-40 rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-900 to-emerald-950 border-4 border-slate-700 shadow-2xl p-4 flex items-center justify-center relative overflow-hidden">
                      <div className="w-32 h-32 rounded-full bg-emerald-400/30 blur-2xl absolute" />
                      <div className="w-24 h-24 rounded-full border border-emerald-300/40 bg-gradient-to-tr from-emerald-600/60 to-teal-300/40 shadow-inner" />
                      <span className="text-white font-black text-xl sm:text-2xl font-['Outfit'] relative z-10">
                        1.5K Ultra Smooth
                      </span>
                    </div>

                    {/* 3D 165Hz Shadow Text */}
                    <div className="mt-3 text-5xl sm:text-7xl font-black tracking-tighter text-emerald-600/30 uppercase font-['Outfit']">
                      165Hz
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 mt-2">*T&C Apply</div>
                </div>
              )}

              {/* SLIDE 6: Ultra Clear Computational Photography with Detailmax Engine */}
              {currentSlide.type === 'detailmax_camera' && (
                <div className="w-full max-w-4xl text-center animate-fadeIn">
                  <h3 className={`text-2xl sm:text-4xl font-black font-['Outfit'] mb-6 ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    Ultra Clear Computational Photography with Detailmax Engine
                  </h3>

                  <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                    {/* Phone with Pointer Callouts */}
                    <div className="relative w-48 sm:w-56 aspect-[3/4] rounded-3xl bg-[#141417] border-2 border-slate-700 p-3 shadow-2xl flex flex-col justify-between">
                      <div className="w-20 h-32 rounded-2xl bg-[#0d0d0f] border border-slate-600 p-2 flex flex-col justify-between">
                        <div className="w-8 h-8 rounded-full bg-black border border-slate-600 flex items-center justify-center">
                          <div className="w-4 h-4 rounded-full bg-blue-500" />
                        </div>
                        <div className="w-8 h-8 rounded-full bg-black border border-slate-600 flex items-center justify-center">
                          <div className="w-4 h-4 rounded-full bg-blue-500" />
                        </div>
                      </div>
                      <div className="font-black text-slate-500 text-xs">1+</div>
                    </div>

                    {/* Camera Specs Breakdown Matching Screenshot */}
                    <div className="text-left space-y-4 max-w-sm">
                      <div className={`p-3 rounded-xl border ${viewMode === 'poster' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                        <div className="text-sm font-black text-blue-500 font-['Outfit']">32MP</div>
                        <div className={`text-xs font-bold ${viewMode === 'poster' ? 'text-slate-800' : 'text-white'}`}>Front Camera with Autofocus</div>
                      </div>

                      <div className={`p-3 rounded-xl border-2 border-blue-500/60 ${viewMode === 'poster' ? 'bg-blue-50/50' : 'bg-blue-950/30'}`}>
                        <div className="text-sm font-black text-blue-500 font-['Outfit']">50MP</div>
                        <div className={`text-xs font-bold ${viewMode === 'poster' ? 'text-slate-800' : 'text-white'}`}>Sony IMX906 Main Camera Shake-free OIS</div>
                      </div>

                      <div className={`p-3 rounded-xl border ${viewMode === 'poster' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                        <div className="text-sm font-black text-blue-500 font-['Outfit']">8MP</div>
                        <div className={`text-xs font-bold ${viewMode === 'poster' ? 'text-slate-800' : 'text-white'}`}>Ultrawide 112° Field of View</div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-500 tracking-wider">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span>detailMax Engine</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 7: Power Up Not Down (7400mAh Glacier Battery) */}
              {currentSlide.type === 'battery_7400' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <h3 className={`text-3xl sm:text-5xl font-black font-['Outfit'] mb-1 ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    Power Up Not Down
                  </h3>
                  <p className={`text-xs sm:text-sm font-medium mb-6 ${viewMode === 'poster' ? 'text-slate-600' : 'text-slate-300'}`}>
                    Our Biggest Battery ever with 7400mAh
                  </p>

                  {/* Transparent Phone Internal with Glowing Green 7400 mAh Battery Block */}
                  <div className="max-w-md mx-auto bg-slate-950/90 border-2 border-emerald-500/60 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
                    <div className="w-full aspect-[16/9] rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-950 border-2 border-emerald-400/80 p-4 shadow-2xl flex flex-col items-center justify-center relative">
                      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:12px_12px] opacity-30" />
                      <span className="text-4xl sm:text-6xl font-black text-emerald-400 font-['Outfit'] relative z-10 tracking-tight">
                        7400
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-emerald-200 uppercase tracking-widest relative z-10">
                        mAh
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs text-slate-300 font-bold px-2">
                      <span>⚡ 120W SUPERVOOC Charge</span>
                      <span>🔋 3-Day Battery Life</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 mt-3">*T&C Apply</div>
                </div>
              )}

              {/* SLIDE 8: Most loved Smartphone Brand of 2025 (Awards & Colors) */}
              {currentSlide.type === 'awards_colors' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <h3 className={`text-2xl sm:text-4xl font-black font-['Outfit'] mb-1 ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    Most loved Smartphone Brand of 2025
                  </h3>
                  <p className={`text-xs sm:text-sm font-medium mb-6 ${viewMode === 'poster' ? 'text-slate-600' : 'text-slate-400'}`}>
                    The User choice Award
                  </p>

                  {/* Dual Phone Showcase: Charcoal Black & Sage Green */}
                  <div className="flex items-center justify-center gap-4 sm:gap-8 my-4">
                    {/* Charcoal Black */}
                    <div className="w-32 sm:w-44 aspect-[1/2] rounded-3xl bg-[#18181b] border-2 border-slate-700 p-2 shadow-2xl flex flex-col justify-between">
                      <div className="w-12 h-16 rounded-2xl bg-zinc-900 border border-zinc-700 p-1 flex flex-col items-center justify-between">
                        <div className="w-4 h-4 rounded-full bg-black border border-slate-700" />
                        <div className="w-4 h-4 rounded-full bg-black border border-slate-700" />
                      </div>
                      <div className="text-center text-xs font-bold text-slate-400">Charcoal Black</div>
                    </div>

                    {/* Sage Green */}
                    <div className="w-32 sm:w-44 aspect-[1/2] rounded-3xl bg-[#84a98c] border-2 border-slate-600 p-2 shadow-2xl flex flex-col justify-between">
                      <div className="w-12 h-16 rounded-2xl bg-[#6b8f74] border border-[#52795c] p-1 flex flex-col items-center justify-between">
                        <div className="w-4 h-4 rounded-full bg-black border border-slate-700" />
                        <div className="w-4 h-4 rounded-full bg-black border border-slate-700" />
                      </div>
                      <div className="text-center text-xs font-bold text-slate-900">Sage Green</div>
                    </div>
                  </div>

                  {/* Indian Gadget Awards Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold border border-slate-700 mt-2">
                    <Laptop className="w-4 h-4 text-purple-400" />
                    <span>INDIAN GADGET AWARDS 2025 • VOICE OF THE INDUSTRY</span>
                  </div>
                </div>
              )}

              {/* SLIDE 9: Industry's Most Complete IP Ratings* (Quad IP Armor) */}
              {currentSlide.type === 'ip_ratings' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <h3 className={`text-2xl sm:text-4xl font-black font-['Outfit'] mb-6 ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    Industry's Most Complete IP Ratings*
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto text-left">
                    <div className={`p-4 rounded-2xl border ${viewMode === 'poster' ? 'bg-sky-50/70 border-sky-200' : 'bg-slate-900 border-sky-500/40'}`}>
                      <span className="text-base font-black text-sky-600 block">IP66:</span>
                      <p className={`text-xs font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        Powerful Water Jet Resistant
                      </p>
                    </div>

                    <div className={`p-4 rounded-2xl border ${viewMode === 'poster' ? 'bg-sky-50/70 border-sky-200' : 'bg-slate-900 border-sky-500/40'}`}>
                      <span className="text-base font-black text-sky-600 block">IP68:</span>
                      <p className={`text-xs font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        Submersion Resistant
                      </p>
                    </div>

                    <div className={`p-4 rounded-2xl border ${viewMode === 'poster' ? 'bg-sky-50/70 border-sky-200' : 'bg-slate-900 border-sky-500/40'}`}>
                      <span className="text-base font-black text-sky-600 block">IP69:</span>
                      <p className={`text-xs font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        High-Temp & High-Pressure Spray Resistant
                      </p>
                    </div>

                    <div className={`p-4 rounded-2xl border ${viewMode === 'poster' ? 'bg-sky-50/70 border-sky-200' : 'bg-slate-900 border-sky-500/40'}`}>
                      <span className="text-base font-black text-sky-600 block">IP69K:</span>
                      <p className={`text-xs font-medium ${viewMode === 'poster' ? 'text-slate-700' : 'text-slate-300'}`}>
                        Industrial-Grade Protection
                      </p>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 mt-4">
                    *Verified by Counterpoint Research's Monthly India Smartphone Tracker
                  </div>
                </div>
              )}

              {/* SLIDE 10: Save with Plus Mind, Search with Gemini */}
              {currentSlide.type === 'gemini_ai' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <h3 className={`text-2xl sm:text-4xl font-black font-['Outfit'] mb-2 ${viewMode === 'poster' ? 'text-slate-900' : 'text-white'}`}>
                    Save with Plus Mind, Search with Gemini
                  </h3>
                  <div className={`text-xs sm:text-sm font-medium mb-6 space-y-1 ${viewMode === 'poster' ? 'text-slate-600' : 'text-slate-300'}`}>
                    <p>• One tap to save schedule</p>
                    <p>• Plan trips</p>
                    <p>• Work smart</p>
                  </div>

                  {/* Phone Screen Mockup showing Mind Space + Google Gemini */}
                  <div className="max-w-xs mx-auto aspect-[9/16] rounded-3xl bg-slate-900 border-4 border-slate-700 p-3 shadow-2xl text-left flex flex-col justify-between relative overflow-hidden">
                    <div>
                      <div className="text-xs font-black text-white mb-2">Mind Space</div>
                      <div className="p-2 rounded-xl bg-slate-800 border border-slate-700 mb-2">
                        <span className="text-[10px] text-orange-400 font-bold block">Travel To Paris</span>
                        <span className="text-[9px] text-slate-400">Collection is suggested</span>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-800 border border-slate-700">
                        <span className="text-[10px] text-emerald-400 font-bold block">Paris Restaurant Guide</span>
                        <span className="text-[9px] text-slate-400">44 memories saved</span>
                      </div>
                    </div>

                    {/* Gemini Floating Prompt */}
                    <div className="p-2.5 rounded-xl bg-indigo-950/90 border border-indigo-500/50 shadow-lg text-[10px] text-indigo-200">
                      <div className="flex items-center gap-1 font-bold text-indigo-400 mb-0.5">
                        <Sparkles className="w-3 h-3" />
                        <span>Google Gemini</span>
                      </div>
                      "Hi Google Gemini, can you help me plan a 5-day trip to Paris with content from Mind Space?"
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Dots Indicator Navigation */}
            <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2">
              {ONEPLUS_15R_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentSlideIndex === idx
                      ? 'w-8 bg-orange-600 shadow-md'
                      : 'w-2.5 bg-slate-400/80 hover:bg-slate-600'
                  }`}
                />
              ))}
            </div>

          </div>

          {/* THUMBNAIL STRIP (10 BUTTONS FOR DIRECT SLIDE JUMPING) */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 no-scrollbar">
            {ONEPLUS_15R_SLIDES.map((slide, idx) => {
              const isSelected = currentSlideIndex === idx;
              return (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-orange-600 border-orange-500 text-white shadow-md scale-105'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <span className="mr-1.5 opacity-80">#{idx + 1}</span>
                  <span>{slide.title.length > 20 ? slide.title.slice(0, 18) + '...' : slide.title}</span>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. DASHBOARD TEXT SECTION (EXACT REQUESTED CONTENT UNDER IMAGE) */}
      <section className="py-8 lg:py-12 bg-[#0c121e] border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Dashboard Card */}
          <div className="bg-[#121929] border-2 border-orange-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            
            {/* Top Pricing Callout & MRP */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-red-600 text-white text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Official Launch Deal
                  </span>
                  <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>In Stock • Ready for Express Dispatch</span>
                  </span>
                </div>

                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-3xl sm:text-5xl font-black text-orange-400 font-['Outfit']">
                    MRP 5000
                  </span>
                  <span className="text-slate-500 line-through text-lg font-bold">
                    MRP ₹24,999
                  </span>
                  <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-extrabold px-2.5 py-1 rounded-lg">
                    80% FLAT DISCOUNT
                  </span>
                </div>
              </div>

              {/* Direct Checkout CTA Buttons */}
              <div className="flex items-center gap-3">
                <button
                  id="dashboard-add-cart-btn"
                  onClick={handleAddToCartClick}
                  className={`px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm border transition-all cursor-pointer flex items-center gap-2 ${
                    isAddedRecently
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700 active:scale-95'
                  }`}
                >
                  {isAddedRecently ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-white" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-orange-400" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <button
                  id="dashboard-buy-now-btn"
                  onClick={handleBuyNowClick}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-orange-950/60 transition-all cursor-pointer flex items-center gap-2 active:scale-95"
                >
                  <Zap className="w-4 h-4 fill-current text-white" />
                  <span>Direct UPI Buy (MRP 5000)</span>
                </button>
              </div>
            </div>

            {/* EXACT REQUESTED TEXT DIRECTLY BELOW THE IMAGE DASHBOARD */}
            <div className="pt-6">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest block mb-2">
                Official Product Title & Specifications
              </span>
              
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white font-['Outfit'] leading-snug tracking-tight">
                OnePlus 15R | 12GB+256GB | Charcoal Black | World's First Snapdragon 8 Gen 5 | 7400mAh Battery | Personalized AI | Game-Changing 165Hz Display | IP68, IP69, IP66 & IP69K | 4K 120fps Video
              </h1>

              {/* Key Specs Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-6">
                <div className="bg-[#182030] p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Platform & CPU</span>
                  <span className="text-xs font-black text-amber-400 block mt-0.5">Snapdragon 8 Gen 5</span>
                  <span className="text-[10px] text-slate-400">3nm Tri-Chip Architecture</span>
                </div>

                <div className="bg-[#182030] p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Glacier Battery</span>
                  <span className="text-xs font-black text-emerald-400 block mt-0.5">7400mAh + 120W</span>
                  <span className="text-[10px] text-slate-400">0-100% in 22 mins</span>
                </div>

                <div className="bg-[#182030] p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Fluid Display</span>
                  <span className="text-xs font-black text-sky-400 block mt-0.5">165Hz 1.5K ProXDR</span>
                  <span className="text-[10px] text-slate-400">6000 Nits Brightness</span>
                </div>

                <div className="bg-[#182030] p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Quad IP Armor</span>
                  <span className="text-xs font-black text-purple-400 block mt-0.5">IP66 / IP68 / IP69 / IP69K</span>
                  <span className="text-[10px] text-slate-400">Industrial Spray Armor</span>
                </div>
              </div>

              {/* Color Selection */}
              <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-300">Choose Color:</span>
                  <button
                    onClick={() => setSelectedColor('Charcoal Black')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedColor === 'Charcoal Black'
                        ? 'bg-slate-800 border-orange-500 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-[#18181b] border border-white/20" />
                    <span>Charcoal Black</span>
                  </button>

                  <button
                    onClick={() => setSelectedColor('Sage Green')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedColor === 'Sage Green'
                        ? 'bg-slate-800 border-orange-500 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-[#84a98c] border border-white/20" />
                    <span>Sage Green</span>
                  </button>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>2-Year Warranty</span>
                  </span>
                  <span className="flex items-center gap-1 text-orange-400">
                    <Truck className="w-4 h-4" />
                    <span>Free Express Delivery</span>
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. INTERACTIVE 120W CHARGING SIMULATION METER */}
      <section className="py-8 bg-[#080c14] border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-[#080c14] border border-emerald-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Battery className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">120W SUPERVOOC Glacier Charging Test</h4>
                <p className="text-xs text-slate-400">Charge 7400mAh cell from 0 to 100% in 22 mins</p>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="w-32 bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300"
                  style={{ width: `${chargeProgress}%` }}
                />
              </div>
              <span className="text-xs font-black text-emerald-400 font-['Outfit'] min-w-8">
                {chargeProgress}%
              </span>
              <button
                onClick={handleStartChargeDemo}
                disabled={isSimulatingCharge}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer disabled:opacity-50 shrink-0"
              >
                {isSimulatingCharge ? 'Charging...' : 'Test Charge'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STICKY BOTTOM BAR FOR INSTANT PURCHASE */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0a0f1d]/95 backdrop-blur-lg border-t border-slate-800 p-3 sm:p-4 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#18181b] border border-slate-700 hidden sm:flex items-center justify-center font-black text-slate-400 text-xs">
              1+
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-white truncate max-w-[200px] sm:max-w-md">
                OnePlus 15R (12GB+256GB • Charcoal Black)
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-orange-400 font-extrabold text-sm">MRP 5000</span>
                <span className="text-slate-500 line-through text-[11px]">₹24,999</span>
                <span className="text-emerald-400 font-bold text-[10px]">80% OFF</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleAddToCartClick}
              className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all cursor-pointer active:scale-95"
            >
              {isAddedRecently ? '✓ Added' : 'Add to Cart'}
            </button>

            <button
              onClick={handleBuyNowClick}
              className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-extrabold transition-all shadow-lg shadow-orange-950/60 cursor-pointer flex items-center gap-1.5 active:scale-95"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Instant Buy MRP 5000</span>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
