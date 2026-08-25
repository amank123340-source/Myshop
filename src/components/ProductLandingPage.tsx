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
  Grid,
  Search,
  ArrowLeft
} from 'lucide-react';
import { Product } from '../types';
import { SafeImage } from './SafeImage';

interface ProductLandingPageProps {
  product: Product;
  onAddToCart: (product: Product, color?: string) => void;
  onBuyNow: (product: Product, color?: string) => void;
  onBackToShop: () => void;
  onSelectProduct?: (product: Product) => void;
  allProducts?: Product[];
  onGoBack?: () => void;
}

// 10 Detailed Visual Slide Specifications matching user's uploaded images
export interface FeatureSlide {
  id: number;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  imageAlt: string;
  type: 'device_front_back' | 'reviews' | 'camera_island' | 'tri_chips' | 'display_165hz' | 'detailmax_camera' | 'battery_7400' | 'awards_colors' | 'ip_ratings' | 'gemini_ai';
  accentColor: string;
  bgGradient: string;
}

export const ONEPLUS_15R_SLIDES: FeatureSlide[] = [
  {
    id: 1,
    badge: 'FLAGSHIP DESIGN',
    badgeColor: 'bg-orange-600',
    title: 'OnePlus 15R 5G (Charcoal Black)',
    subtitle: '12GB RAM + 256GB Storage • Never Settle 1.5K ProXDR Curved Display & Precision Matte Chassis',
    imageAlt: 'OnePlus 15R Front and Back in Charcoal Black',
    type: 'device_front_back',
    accentColor: '#f97316',
    bgGradient: 'from-slate-900 via-[#131b2c] to-[#0b0f17]'
  },
  {
    id: 2,
    badge: 'CRITICAL ACCLAIM',
    badgeColor: 'bg-emerald-600',
    title: 'What the Experts Say...',
    subtitle: 'Top Tech Media & Reviewers Praise the 7400mAh Battery, Sony IMX906, Plus Mind & OxygenOS 16',
    imageAlt: 'Tech Media Reviews from The Indian Express, MensXP, Smartprix, Gadgets360, Editorji, IBT',
    type: 'reviews',
    accentColor: '#10b981',
    bgGradient: 'from-slate-950 via-[#112224] to-[#0b0f17]'
  },
  {
    id: 3,
    badge: 'AEROSPACE FINISH',
    badgeColor: 'bg-zinc-700',
    title: 'Precision Matte Dual-Camera Island',
    subtitle: 'CNC Machined Anodized Aluminum Camera Module with 1+ Metallic Emblem & Tactile Knurled Ring',
    imageAlt: 'OnePlus 15R Charcoal Black Camera Island Close-up',
    type: 'camera_island',
    accentColor: '#94a3b8',
    bgGradient: 'from-zinc-950 via-slate-900 to-[#0b0f17]'
  },
  {
    id: 4,
    badge: "WORLD'S FIRST",
    badgeColor: 'bg-amber-600',
    title: 'The Ultimate Tri-Chips Architecture',
    subtitle: "World's First Snapdragon® 8 Gen 5 + 3200Hz Touch Response Chip + Router-Grade G2 Wi-Fi Chip",
    imageAlt: 'Qualcomm Snapdragon 8 Gen 5, Touch Response Chip and G2 WiFi Chip',
    type: 'tri_chips',
    accentColor: '#f59e0b',
    bgGradient: 'from-amber-950/40 via-slate-900 to-[#0b0f17]'
  },
  {
    id: 5,
    badge: "SEGMENT'S FIRST",
    badgeColor: 'bg-emerald-600',
    title: "Segment's First 165Hz Display*",
    subtitle: 'Witness the 165Hz, 1.5K Flagship Display Perfected for Lightning-Fast Visuals that Flow (6000 nits)',
    imageAlt: 'OnePlus 15R 165Hz 1.5K Display with Aqua Touch 2.0',
    type: 'display_165hz',
    accentColor: '#10b981',
    bgGradient: 'from-emerald-950/40 via-slate-900 to-[#0b0f17]'
  },
  {
    id: 6,
    badge: 'DETAILMAX ENGINE',
    badgeColor: 'bg-blue-600',
    title: 'Ultra Clear Computational Photography',
    subtitle: '50MP Sony IMX906 Shake-Free OIS + 32MP Front AF Camera + 8MP 112° Ultrawide + 4K 120fps Video',
    imageAlt: 'Sony IMX906 50MP OIS Camera with DetailMax Engine',
    type: 'detailmax_camera',
    accentColor: '#3b82f6',
    bgGradient: 'from-blue-950/40 via-slate-900 to-[#0b0f17]'
  },
  {
    id: 7,
    badge: 'POWER UP NOT DOWN',
    badgeColor: 'bg-emerald-600',
    title: 'Our Biggest Battery Ever with 7400mAh',
    subtitle: '7400mAh Silicon-Carbon Glacier Cell + 120W SUPERVOOC (0 to 100% in 22 mins) for 3-Day Battery Life',
    imageAlt: 'Internal X-Ray of 7400mAh Glacier Battery',
    type: 'battery_7400',
    accentColor: '#10b981',
    bgGradient: 'from-emerald-950/50 via-slate-900 to-[#0b0f17]'
  },
  {
    id: 8,
    badge: 'INDIAN GADGET AWARDS 2025',
    badgeColor: 'bg-purple-600',
    title: 'Most Loved Smartphone Brand of 2025',
    subtitle: 'The User Choice Award (Voice of the Industry) • Available in Charcoal Black & Sage Green',
    imageAlt: 'OnePlus 15R in Charcoal Black and Sage Green Editions',
    type: 'awards_colors',
    accentColor: '#a855f7',
    bgGradient: 'from-purple-950/40 via-slate-900 to-[#0b0f17]'
  },
  {
    id: 9,
    badge: 'QUAD IP ARMOR',
    badgeColor: 'bg-sky-600',
    title: "Industry's Most Complete IP Ratings*",
    subtitle: 'IP66 (Water Jet), IP68 (Submersion), IP69 (High-Temp Spray) & IP69K (Industrial Protection)',
    imageAlt: 'Water Splash Protection IP66 IP68 IP69 IP69K',
    type: 'ip_ratings',
    accentColor: '#0ea5e9',
    bgGradient: 'from-sky-950/40 via-slate-900 to-[#0b0f17]'
  },
  {
    id: 10,
    badge: 'PLUS MIND + GEMINI',
    badgeColor: 'bg-indigo-600',
    title: 'Save with Plus Mind, Search with Gemini',
    subtitle: 'One Tap to Save Schedules, Plan 5-Day Trips with Google Gemini, Work Smart with Multi-modal AI',
    imageAlt: 'Mind Space with Google Gemini Integration on OnePlus 15R',
    type: 'gemini_ai',
    accentColor: '#6366f1',
    bgGradient: 'from-indigo-950/40 via-slate-900 to-[#0b0f17]'
  }
];

export const ProductLandingPage: React.FC<ProductLandingPageProps> = ({
  product,
  onAddToCart,
  onBuyNow,
  onBackToShop,
  onSelectProduct,
  allProducts = [],
  onGoBack
}) => {
  const [selectedColor, setSelectedColor] = useState<string>('Charcoal Black');
  const [selectedStorage, setSelectedStorage] = useState<'12GB+256GB' | '16GB+512GB'>('12GB+256GB');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);
  const [isSimulatingCharge, setIsSimulatingCharge] = useState(false);
  const [chargeProgress, setChargeProgress] = useState(38);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // Category filter and search for continuous catalog browsing
  const [catalogCategory, setCatalogCategory] = useState<string>('all');
  const [catalogSearch, setCatalogSearch] = useState<string>('');

  const sliderRef = useRef<HTMLDivElement>(null);

  // Auto-play timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % ONEPLUS_15R_SLIDES.length);
      }, 4000);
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

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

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

  const otherProducts = allProducts.filter(p => p.id !== product.id);
  const layer1Products = otherProducts.slice(0, 2);
  const layer2Products = otherProducts.slice(2, 4);
  const layer3Products = otherProducts.slice(4, 6);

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

  const currentSlide = ONEPLUS_15R_SLIDES[currentSlideIndex];

  return (
    <div id="oneplus-15r-landing-page" className="bg-[#080c14] text-white min-h-screen selection:bg-orange-500 selection:text-white font-sans pb-24">
      
      {/* 1. TOP BREADCRUMB & QUICK LAUNCH BAR */}
      <div className="bg-[#0f1523] border-b border-slate-800/90 py-2.5 px-3 sm:px-8 sticky top-14 sm:top-18 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400 min-w-0">
            {/* Real Step-by-Step Back Navigation Button */}
            <button 
              onClick={onGoBack || onBackToShop}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm shrink-0"
              title="वापस जाएँ"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-orange-400" />
              <span>वापस (Back)</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">/</span>
            <span className="text-orange-400 font-extrabold truncate hidden sm:inline max-w-xs md:max-w-md">
              OnePlus 15R 5G (Snapdragon 8 Gen 5 • 7400mAh)
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-2 text-xs">
              <span className="text-slate-400">MRP:</span>
              <span className="text-slate-500 line-through">₹5,000</span>
              <span className="text-orange-400 font-black text-sm font-['Outfit']">₹4,999</span>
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
              <span>Instant Buy ₹4,999</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. INTERACTIVE 10-SLIDE MULTI-IMAGE CAROUSEL & SWIPER */}
      <section className="relative pt-6 pb-8 lg:pt-10 lg:pb-12 overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-[#080c14] via-[#0d1422] to-[#080c14]">
        
        {/* Ambient Backlight Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-orange-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header with Left-Right Instruction */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[11px] font-extrabold uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>OnePlus 15R Official Interactive Showcase</span>
              </div>
              <p className="text-xs text-slate-400">
                दाएँ (Right →) और बाएँ (← Left) बटन या स्वाइप करके सभी 10 मुख्य फीचर्स व एक्सपर्ट रिव्यूज देखें
              </p>
            </div>

            {/* Slider Controls (Play/Pause & Slide Count) */}
            <div className="flex items-center gap-2">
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
                <span className="text-[11px]">{isPlaying ? 'Auto-Playing' : 'Auto-Play'}</span>
              </button>

              <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-extrabold text-slate-300">
                <span className="text-orange-400">{currentSlideIndex + 1}</span> / {ONEPLUS_15R_SLIDES.length}
              </span>
            </div>
          </div>

          {/* MAIN INTERACTIVE SLIDER STAGE */}
          <div 
            ref={sliderRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] lg:aspect-[21/10] rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-gradient-to-br from-slate-900 via-[#111928] to-[#090d16] flex items-center justify-center select-none"
          >
            {/* Left Navigation Arrow (बाएँ) */}
            <button
              id="slider-prev-btn"
              onClick={handlePrevSlide}
              aria-label="Previous Slide"
              className="absolute left-3 sm:left-6 z-30 p-2.5 sm:p-3.5 rounded-2xl bg-slate-900/80 hover:bg-orange-600 text-white border border-slate-700/80 hover:border-orange-500 backdrop-blur-md shadow-xl transition-all cursor-pointer active:scale-90 group"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            {/* Right Navigation Arrow (दाएँ) */}
            <button
              id="slider-next-btn"
              onClick={handleNextSlide}
              aria-label="Next Slide"
              className="absolute right-3 sm:right-6 z-30 p-2.5 sm:p-3.5 rounded-2xl bg-slate-900/80 hover:bg-orange-600 text-white border border-slate-700/80 hover:border-orange-500 backdrop-blur-md shadow-xl transition-all cursor-pointer active:scale-90 group"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Floating Category Badge */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-2">
              <span className={`${currentSlide.badgeColor} text-white text-[10px] sm:text-xs font-black px-3 py-1 rounded-full shadow-lg border border-white/20 tracking-wider`}>
                {currentSlide.badge}
              </span>
              <span className="bg-slate-900/80 backdrop-blur-md text-slate-300 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full border border-slate-700">
                Slide {currentSlide.id} of 10
              </span>
            </div>

            {/* SLIDE CONTENT RENDERER */}
            <div className="w-full h-full p-6 sm:p-10 flex flex-col items-center justify-center text-center relative z-10 transition-all duration-500">
              
              {/* SLIDE 1: Charcoal Black Flagship Front & Back */}
              {currentSlide.type === 'device_front_back' && (
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-10 max-w-4xl animate-fadeIn">
                  {/* Phone Graphic Representation */}
                  <div className="relative flex items-center gap-3">
                    {/* Back view */}
                    <div className="w-28 sm:w-36 md:w-44 aspect-[1/2.1] rounded-2xl bg-[#18181b] border-2 border-slate-700 p-2 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                      <div className="w-10 h-16 rounded-xl bg-slate-900 border border-slate-600 p-1 flex flex-col items-center justify-between">
                        <div className="w-5 h-5 rounded-full bg-slate-950 border border-slate-700 flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-blue-500/60" />
                        </div>
                        <div className="w-5 h-5 rounded-full bg-slate-950 border border-slate-700 flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-blue-500/60" />
                        </div>
                      </div>
                      <div className="text-center font-black text-slate-400 text-xs tracking-tighter">1+</div>
                    </div>

                    {/* Front View */}
                    <div className="w-32 sm:w-40 md:w-48 aspect-[1/2.1] rounded-2xl bg-slate-950 border-2 border-orange-500/70 p-1.5 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                      <div className="w-full h-full rounded-xl bg-gradient-to-b from-blue-900 via-indigo-950 to-slate-950 p-3 flex flex-col justify-between items-center text-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700 mx-auto" />
                        <div className="space-y-1">
                          <span className="text-xl sm:text-2xl font-black text-white font-['Outfit'] block leading-none">
                            Never Settle
                          </span>
                          <span className="text-[10px] text-blue-300 font-semibold block">OnePlus 15R</span>
                        </div>
                        <span className="text-[9px] text-slate-400">165Hz ProXDR</span>
                      </div>
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="text-left max-w-md">
                    <span className="text-xs font-bold text-orange-400 uppercase tracking-widest block mb-1">
                      Snapdragon 8 Gen 5 Platform
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                      OnePlus 15R 5G
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                      12GB RAM + 256GB UFS 4.0 Storage • Charcoal Black Silk Matte Finish • Pill-shaped dual-lens camera island with knurled alert slider.
                    </p>
                    <div className="mt-3 flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-bold text-emerald-400 border border-emerald-500/30">
                        7400mAh Battery
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-bold text-sky-400 border border-sky-500/30">
                        165Hz AMOLED
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-bold text-purple-400 border border-purple-500/30">
                        DetailMax Engine
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 2: What the Experts Say (Reviews) */}
              {currentSlide.type === 'reviews' && (
                <div className="w-full max-w-4xl animate-fadeIn">
                  <h3 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white mb-4">
                    What the Experts Say...
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-left">
                    <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl">
                      <span className="text-xs font-black text-orange-400 uppercase block mb-1">mensxp</span>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        "Battery life is one of the 15R's strongest arguments and a big reason to pick up this phone."
                      </p>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl">
                      <span className="text-xs font-black text-red-400 block mb-1">The Indian EXPRESS</span>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        "One of the most durable phones in its class with quad IP protection."
                      </p>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl">
                      <span className="text-xs font-black text-sky-400 block mb-1">smartprix</span>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        "The Sony IMX906 sensor paired with DetailMax Engine delivers excellent results."
                      </p>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl">
                      <span className="text-xs font-black text-amber-400 block mb-1">Gadgets 360</span>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        "Videos have good colour balance, exposure control, and 4K 120fps stabilization."
                      </p>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl">
                      <span className="text-xs font-black text-cyan-400 block mb-1">editorji</span>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        "The standout for me is Plus Mind. Rare AI feature that fits into regular use."
                      </p>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl">
                      <span className="text-xs font-black text-white font-serif block mb-1">IBT</span>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        "OxygenOS 16 is easily one of the best and most refined Android skins available today."
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 3: Camera Island Close-Up */}
              {currentSlide.type === 'camera_island' && (
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-3xl animate-fadeIn">
                  <div className="w-48 aspect-square rounded-3xl bg-[#141416] border-2 border-slate-700 p-4 shadow-2xl flex flex-col items-center justify-center relative">
                    <div className="w-24 h-36 rounded-2xl bg-zinc-900 border border-zinc-700 p-2 flex flex-col items-center justify-between shadow-inner">
                      <div className="w-9 h-9 rounded-full bg-black border-2 border-slate-700 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-sky-500/70 shadow-lg" />
                      </div>
                      <div className="w-9 h-9 rounded-full bg-black border-2 border-slate-700 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-sky-500/70 shadow-lg" />
                      </div>
                      <div className="w-2 h-2 rounded-full bg-amber-400" />
                    </div>
                    <div className="absolute bottom-3 font-black text-zinc-500 text-xs">1+</div>
                  </div>

                  <div className="text-left max-w-sm">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Matte Charcoal Aesthetic
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                      Streamlined Pill-Shaped Module
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      Engineered with anti-fingerprint micro-curved frosted AG glass. Diamond-cut bezel protection for the dual 50MP + 8MP lenses with zero wobble.
                    </p>
                  </div>
                </div>
              )}

              {/* SLIDE 4: The Ultimate Tri-Chips (Snapdragon 8 Gen 5) */}
              {currentSlide.type === 'tri_chips' && (
                <div className="w-full max-w-4xl text-center animate-fadeIn">
                  <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest block mb-1">
                    Industry First Silicon Platform
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-black font-['Outfit'] text-white mb-6">
                    The Ultimate Tri-Chips
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Chip 1 */}
                    <div className="bg-[#181a24] border-2 border-amber-500/60 p-5 rounded-2xl text-center shadow-xl">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 mx-auto flex items-center justify-center text-amber-400 font-black text-lg mb-2">
                        8 Gen 5
                      </div>
                      <h4 className="text-sm font-extrabold text-white">Snapdragon® 8 Gen 5*</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        World's First 3nm flagship processor with 4.5GHz Oryon CPU cores.
                      </p>
                    </div>

                    {/* Chip 2 */}
                    <div className="bg-[#181a24] border-2 border-emerald-500/60 p-5 rounded-2xl text-center shadow-xl">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 mx-auto flex items-center justify-center text-emerald-400 font-black text-sm mb-2">
                        3200Hz
                      </div>
                      <h4 className="text-sm font-extrabold text-white">Touch Response Chip</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        3200Hz Instant touch rate for instantaneous competitive gaming response.
                      </p>
                    </div>

                    {/* Chip 3 */}
                    <div className="bg-[#181a24] border-2 border-sky-500/60 p-5 rounded-2xl text-center shadow-xl">
                      <div className="w-12 h-12 rounded-xl bg-sky-500/20 border border-sky-500/40 mx-auto flex items-center justify-center text-sky-400 font-black text-sm mb-2">
                        G2 Wi-Fi
                      </div>
                      <h4 className="text-sm font-extrabold text-white">Router-Grade Wi-Fi Chip</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Dedicated network processor for ultra-low latency & 360° gaming antennas.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 5: 165Hz Display */}
              {currentSlide.type === 'display_165hz' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold mb-3 border border-emerald-500/40">
                    <Tv className="w-3.5 h-3.5" />
                    <span>Segment's First 165Hz Display*</span>
                  </div>
                  <h3 className="text-3xl sm:text-5xl font-black font-['Outfit'] text-white">
                    165Hz 1.5K ProXDR
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl mx-auto leading-relaxed">
                    Witness the 165Hz, 1.5K flagship display perfected for lightning-fast visuals that flow. 6000-nits peak brightness, 2160Hz PWM eye care, and Aqua Touch 2.0.
                  </p>

                  <div className="mt-6 flex items-center justify-center gap-4 text-xs font-bold text-slate-300 flex-wrap">
                    <span className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                      ⚡ 165Hz Fluid Refresh
                    </span>
                    <span className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                      ☀️ 6000 Nits Peak Brightness
                    </span>
                    <span className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                      💧 Aqua Touch 2.0
                    </span>
                  </div>
                </div>
              )}

              {/* SLIDE 6: DetailMax Camera */}
              {currentSlide.type === 'detailmax_camera' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <h3 className="text-2xl sm:text-4xl font-black font-['Outfit'] text-white mb-2">
                    Ultra Clear Computational Photography
                  </h3>
                  <p className="text-xs text-slate-300 mb-6">
                    Powered by DetailMax Engine with RAW HDR Multi-Frame Fusion
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                    <div className="bg-slate-900/90 border border-blue-500/40 p-4 rounded-2xl">
                      <span className="text-2xl font-black text-blue-400 font-['Outfit'] block">50MP</span>
                      <span className="text-xs font-bold text-white block">Sony IMX906 Main OIS</span>
                      <p className="text-[11px] text-slate-400 mt-1">Shake-free optical stabilization & 4K 120fps video.</p>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
                      <span className="text-2xl font-black text-emerald-400 font-['Outfit'] block">32MP</span>
                      <span className="text-xs font-bold text-white block">Front Camera Autofocus</span>
                      <p className="text-[11px] text-slate-400 mt-1">Ultra-crisp vlogging & portrait depth sensing.</p>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
                      <span className="text-2xl font-black text-purple-400 font-['Outfit'] block">8MP</span>
                      <span className="text-xs font-bold text-white block">Ultrawide 112° FOV</span>
                      <p className="text-[11px] text-slate-400 mt-1">Panoramic landscape & wide group photography.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 7: 7400mAh Glacier Battery */}
              {currentSlide.type === 'battery_7400' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest block mb-1">
                    Power Up Not Down
                  </span>
                  <h3 className="text-3xl sm:text-5xl font-black font-['Outfit'] text-white">
                    7400mAh Glacier Battery
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-lg mx-auto">
                    Our Biggest Battery Ever. Silicon-Carbon anode technology provides up to 3 days of heavy gaming and multitasking without plugging in.
                  </p>

                  <div className="mt-6 flex items-center justify-center gap-6">
                    <div className="text-center">
                      <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-['Outfit'] block">120W</span>
                      <span className="text-xs text-slate-400">SUPERVOOC Charge</span>
                    </div>
                    <div className="w-px h-10 bg-slate-800" />
                    <div className="text-center">
                      <span className="text-2xl sm:text-3xl font-black text-sky-400 font-['Outfit'] block">22 Mins</span>
                      <span className="text-xs text-slate-400">0 to 100% Full Charge</span>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 8: Awards & Colors */}
              {currentSlide.type === 'awards_colors' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-bold mb-3 border border-purple-500/40">
                    <Award className="w-4 h-4" />
                    <span>Indian Gadget Awards 2025</span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-black font-['Outfit'] text-white">
                    Most Loved Smartphone Brand of 2025
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 mb-6">
                    The User Choice Award (Voice of the Industry)
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    <div className="bg-slate-900 border border-slate-700 p-4 rounded-2xl flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#18181b] border border-white/20" />
                      <div className="text-left">
                        <span className="text-xs font-bold text-white block">Charcoal Black</span>
                        <span className="text-[10px] text-slate-400">Signature Stealth Finish</span>
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-700 p-4 rounded-2xl flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#84a98c] border border-white/20" />
                      <div className="text-left">
                        <span className="text-xs font-bold text-white block">Sage Green</span>
                        <span className="text-[10px] text-slate-400">Nature Mineral Glow</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 9: IP Ratings */}
              {currentSlide.type === 'ip_ratings' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <span className="text-xs font-extrabold text-sky-400 uppercase tracking-widest block mb-1">
                    Industry's Most Complete Protection
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-black font-['Outfit'] text-white mb-6">
                    Quad IP Certification Armor
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                    <div className="bg-slate-900/90 border border-sky-500/40 p-3 rounded-2xl">
                      <span className="text-sm font-black text-sky-400 block">IP66</span>
                      <p className="text-[11px] text-slate-300 mt-0.5">Powerful Water Jet Resistant</p>
                    </div>
                    <div className="bg-slate-900/90 border border-sky-500/40 p-3 rounded-2xl">
                      <span className="text-sm font-black text-sky-400 block">IP68</span>
                      <p className="text-[11px] text-slate-300 mt-0.5">Continuous Submersion Resistant</p>
                    </div>
                    <div className="bg-slate-900/90 border border-sky-500/40 p-3 rounded-2xl">
                      <span className="text-sm font-black text-sky-400 block">IP69</span>
                      <p className="text-[11px] text-slate-300 mt-0.5">High-Temp & High-Pressure Spray</p>
                    </div>
                    <div className="bg-slate-900/90 border border-sky-500/40 p-3 rounded-2xl">
                      <span className="text-sm font-black text-sky-400 block">IP69K</span>
                      <p className="text-[11px] text-slate-300 mt-0.5">Industrial-Grade Steam Protection</p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 10: Plus Mind + Gemini */}
              {currentSlide.type === 'gemini_ai' && (
                <div className="w-full max-w-3xl text-center animate-fadeIn">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold mb-2 border border-indigo-500/40">
                    <Bot className="w-3.5 h-3.5" />
                    <span>Personalized Next-Gen AI</span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-black font-['Outfit'] text-white">
                    Save with Plus Mind, Search with Gemini
                  </h3>
                  
                  <div className="mt-4 bg-slate-900/90 border border-indigo-500/30 p-4 rounded-2xl max-w-lg mx-auto text-left">
                    <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold mb-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Mind Space & Google Gemini Assistant</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      • One tap to save schedules, restaurant guides & recipes into Mind Space<br />
                      • "Hi Google Gemini, can you help me plan a 5-day trip to Paris with content from Mind Space?"<br />
                      • Real-time contextual intelligence across OxygenOS 16
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Dots Indicator Navigation */}
            <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2">
              {ONEPLUS_15R_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentSlideIndex === idx
                      ? 'w-6 sm:w-8 bg-orange-500'
                      : 'w-2 bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

          </div>

          {/* THUMBNAIL STRIP (10 TABS FOR EASY SWITCHING) */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 no-scrollbar">
            {ONEPLUS_15R_SLIDES.map((slide, idx) => {
              const isSelected = currentSlideIndex === idx;
              return (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-orange-600/20 border-orange-500 text-orange-400 shadow-md scale-105'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <span className="mr-1.5 opacity-70">#{idx + 1}</span>
                  <span>{slide.title.split(' ')[0]} {slide.title.split(' ')[1] || ''}</span>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. DASHBOARD TEXT SECTION (EXACT REQUESTED CONTENT BELOW IMAGE) */}
      <section className="py-8 lg:py-12 bg-[#0c121e] border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Dashboard Card */}
          <div className="bg-[#121929] border-2 border-orange-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            
            {/* Ambient Background Gradient Accent */}
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

            {/* Top Pricing Callout & MRP */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-red-600 text-white text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Official Launch Special
                  </span>
                  <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>In Stock • Ready for 24H Dispatch</span>
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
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

            {/* EXACT REQUIRED TEXT UNDER IMAGE DASHBOARD */}
            <div className="pt-6">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest block mb-2">
                Official Model Specifications & Designation
              </span>
              
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white font-['Outfit'] leading-snug tracking-tight">
                OnePlus 15R | 12GB+256GB | Charcoal Black | World's First Snapdragon 8 Gen 5 | 7400mAh Battery | Personalized AI | Game-Changing 165Hz Display | IP68, IP69, IP66 & IP69K | 4K 120fps Video
              </h1>

              {/* Specs Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-6">
                <div className="bg-[#182030] p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Platform</span>
                  <span className="text-xs font-black text-amber-400 block mt-0.5">Snapdragon 8 Gen 5</span>
                  <span className="text-[10px] text-slate-400">3nm Tri-Chip Architecture</span>
                </div>

                <div className="bg-[#182030] p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Glacier Battery</span>
                  <span className="text-xs font-black text-emerald-400 block mt-0.5">7400mAh + 120W</span>
                  <span className="text-[10px] text-slate-400">0-100% in 22 mins</span>
                </div>

                <div className="bg-[#182030] p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Display Screen</span>
                  <span className="text-xs font-black text-sky-400 block mt-0.5">165Hz 1.5K ProXDR</span>
                  <span className="text-[10px] text-slate-400">6000 Nits Brightness</span>
                </div>

                <div className="bg-[#182030] p-3 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">Quad Protection</span>
                  <span className="text-xs font-black text-purple-400 block mt-0.5">IP66 / IP68 / IP69 / IP69K</span>
                  <span className="text-[10px] text-slate-400">Industrial Spray Armor</span>
                </div>
              </div>

              {/* Color & Storage Options */}
              <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-300">Selected Color:</span>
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

      {/* 4. FAST CHARGING SIMULATION ENGINE */}
      <section className="py-12 bg-[#080c14] border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#121929] rounded-3xl border border-slate-700/80 p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              <div className="max-w-md">
                <div className="flex items-center gap-2 text-orange-400 text-xs font-extrabold uppercase tracking-wider mb-2">
                  <Zap className="w-4 h-4 fill-current" />
                  <span>120W SUPERVOOC Charge Engine</span>
                </div>
                <h3 className="text-2xl font-black font-['Outfit'] text-white">
                  7400mAh Glacier Battery Simulator
                </h3>
                <p className="text-xs text-slate-300 mt-2">
                  Test the high-velocity dual-cell charge curve. Smart temperature regulation keeps the 3nm platform under 35°C during rapid refueling.
                </p>

                <button
                  onClick={handleStartChargeDemo}
                  disabled={isSimulatingCharge}
                  className="mt-4 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>{isSimulatingCharge ? 'Charging 120W Active...' : 'Simulate 120W Fast Charge'}</span>
                </button>
              </div>

              {/* Charge Progress Meter */}
              <div className="w-full md:max-w-md bg-slate-950/90 rounded-2xl p-5 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
                    <Battery className="w-4 h-4 text-emerald-400" />
                    <span>Battery Status (7400mAh):</span>
                  </span>
                  <span className="text-2xl font-black text-emerald-400 font-['Outfit']">{chargeProgress}%</span>
                </div>

                <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-emerald-400 rounded-full transition-all duration-300"
                    style={{ width: `${chargeProgress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span>⚡ 120W Flash Charge</span>
                  <span>❄️ 34.1°C Safe Battery Temp</span>
                  <span>⏱️ 22 Mins Full</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. CONTINUOUS BROWSING & RELATED TECH LAYERS */}
      {/* ========================================================= */}
      <section className="py-12 px-4 sm:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
        
        {/* Layer 1: Frequently Bought Together (दाएँ और बाएँ) */}
        {layer1Products.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                  लाइन 1: अक्सर साथ खरीदे जाने वाले सामान (Frequently Bought Together)
                </h3>
              </div>
              <span className="text-xs text-orange-400 font-extrabold uppercase">80% COMBO DEAL</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {layer1Products.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#121622] border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex gap-4 items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <SafeImage
                      src={p.image}
                      alt={p.name}
                      category={p.category}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover bg-slate-900 border border-slate-800 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="px-1.5 py-0.5 rounded bg-orange-600/30 text-orange-400 text-[10px] font-extrabold uppercase border border-orange-500/30 inline-block mb-1">
                        MATCHING ACCESSORY
                      </span>
                      <h4 className="text-sm font-bold text-white truncate font-['Outfit']">
                        {p.name}
                      </h4>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-base font-black text-orange-400 font-['Outfit']">
                          ₹{p.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-500 line-through">
                          ₹{p.originalPrice?.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      onClick={() => onSelectProduct && onSelectProduct(p)}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-400" />
                      <span>देखें (View)</span>
                    </button>
                    <button
                      onClick={() => onAddToCart(p)}
                      className="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-1"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Layer 2: Similar Category Upgrades (दाएँ और बाएँ) */}
        {layer2Products.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500"></span>
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                  लाइन 2: समान श्रेणी के टॉप अपग्रेड्स (Alternative Flagship Devices)
                </h3>
              </div>
              <span className="text-xs text-sky-400 font-extrabold uppercase">POPULAR PICKS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {layer2Products.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#121622] border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex gap-4 items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <SafeImage
                      src={p.image}
                      alt={p.name}
                      category={p.category}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover bg-slate-900 border border-slate-800 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="px-1.5 py-0.5 rounded bg-sky-600/30 text-sky-400 text-[10px] font-extrabold uppercase border border-sky-500/30 inline-block mb-1">
                        SUPER DEAL
                      </span>
                      <h4 className="text-sm font-bold text-white truncate font-['Outfit']">
                        {p.name}
                      </h4>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-base font-black text-orange-400 font-['Outfit']">
                          ₹{p.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-500 line-through">
                          ₹{p.originalPrice?.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      onClick={() => onSelectProduct && onSelectProduct(p)}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-400" />
                      <span>देखें (View)</span>
                    </button>
                    <button
                      onClick={() => onAddToCart(p)}
                      className="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-1"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Layer 3: Trending Deals Customers Loved (दाएँ और बाएँ) */}
        {layer3Products.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                  लाइन 3: ग्राहकों के अन्य पसंदीदा उपकरण (Trending Customer Favorites)
                </h3>
              </div>
              <span className="text-xs text-emerald-400 font-extrabold uppercase">LIMITED STOCK</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {layer3Products.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#121622] border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex gap-4 items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <SafeImage
                      src={p.image}
                      alt={p.name}
                      category={p.category}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover bg-slate-900 border border-slate-800 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="px-1.5 py-0.5 rounded bg-emerald-600/30 text-emerald-400 text-[10px] font-extrabold uppercase border border-emerald-500/30 inline-block mb-1">
                        80% SAVINGS
                      </span>
                      <h4 className="text-sm font-bold text-white truncate font-['Outfit']">
                        {p.name}
                      </h4>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-base font-black text-orange-400 font-['Outfit']">
                          ₹{p.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-500 line-through">
                          ₹{p.originalPrice?.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      onClick={() => onSelectProduct && onSelectProduct(p)}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-400" />
                      <span>देखें (View)</span>
                    </button>
                    <button
                      onClick={() => onAddToCart(p)}
                      className="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-sm cursor-pointer flex items-center gap-1"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section: Continuous Full Store Explorer */}
        <div className="pt-8 border-t border-slate-800/80 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-orange-400">
                <Grid className="w-4 h-4" />
                <span>स्टोर के बाकी सभी सामान (Continuous Store Explorer)</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white font-['Outfit'] mt-1">
                Explore All Products • Flat 80% Super Deals
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                पेज छोड़ने की ज़रूरत नहीं — यहीं से किसी भी सामान को तुरंत खोलें या कार्ट में जोड़ें।
              </p>
            </div>

            {/* Instant Search Bar */}
            <div className="relative min-w-[220px] sm:min-w-[260px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="स्टोर में खोजें (Search)..."
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
              {catalogSearch && (
                <button
                  onClick={() => setCatalogSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCatalogCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  catalogCategory === cat.id
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-950/40'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          {continuousCatalogProducts.length === 0 ? (
            <div className="text-center py-10 bg-slate-900/40 rounded-2xl border border-slate-800 text-slate-400 text-xs">
              कोई सामान नहीं मिला। कृपया दूसरा फ़िल्टर चुनें।
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {continuousCatalogProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct && onSelectProduct(p)}
                  className="bg-[#121622] border border-slate-800 hover:border-orange-500/60 rounded-2xl p-3.5 flex flex-col justify-between transition-all group cursor-pointer hover:shadow-xl"
                >
                  <div>
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800 mb-3">
                      <SafeImage
                        src={p.image}
                        alt={p.name}
                        category={p.category}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-black shadow-sm">
                        80% OFF
                      </span>
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/80 text-slate-300 text-[10px] font-mono capitalize">
                        {p.category}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white line-clamp-1 group-hover:text-orange-400 transition-colors font-['Outfit']">
                      {p.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                      {p.description ? p.description.slice(0, 60) : ''}
                    </p>

                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-base font-black text-orange-400 font-['Outfit']">
                        ₹{p.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-500 line-through">
                        ₹{p.originalPrice?.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onSelectProduct) onSelectProduct(p);
                      }}
                      className="flex-1 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-400" />
                      <span>देखें (View)</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(p);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center justify-center gap-1 shadow-sm cursor-pointer transition-all"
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

      </section>

      {/* 6. STICKY BOTTOM CHECKOUT BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0f1523]/95 backdrop-blur-md border-t border-slate-800 py-3 px-4 sm:px-8 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-orange-400 font-black text-xs shrink-0">
              15R
            </div>
            <div>
              <span className="text-xs sm:text-sm font-bold text-white font-['Outfit'] block truncate max-w-[180px] sm:max-w-sm">
                OnePlus 15R (12GB+256GB • {selectedColor})
              </span>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-orange-400 font-black">MRP 5000 (₹4,999)</span>
                <span className="text-slate-500 line-through text-[10px]">₹24,999</span>
                <span className="text-[9px] bg-red-600 text-white font-bold px-1 rounded">80% OFF</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAddToCartClick}
              className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden sm:inline">Add to Cart</span>
              <span className="sm:hidden">Cart</span>
            </button>

            <button
              onClick={handleBuyNowClick}
              className="px-4 sm:px-6 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-extrabold shadow-lg shadow-orange-950/60 transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Instant Buy (MRP 5000)</span>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
