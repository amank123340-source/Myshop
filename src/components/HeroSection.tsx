import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Volume2, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Smartphone, 
  Tag
} from 'lucide-react';
import { Product } from '../types';

interface HeroSectionProps {
  onShopNowClick: () => void;
  onSelectFeatured: (product: Product) => void;
  featuredProduct: Product;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNowClick,
  onSelectFeatured,
  featuredProduct
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlayingSoundDemo, setIsPlayingSoundDemo] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const heroSlides = [
    {
      id: 'monitor-foxin-zebronics',
      title: 'Foxin 24" 100Hz & Zebronics PurePixel HD Monitors.',
      subtitle: 'Frameless 100Hz display, 16.7M colors, dual HDMI/VGA & 5ms response with flat 80% discount.',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1600&q=85',
      badge: '100Hz FRAMELESS MONITORS',
      tag: '100Hz Refresh & 16.7M Colors',
      highlightName: 'Foxin 24" 100Hz LED Monitor',
      offer: '₹1,800 (MRP ₹9,000 • 80% OFF)',
      category: 'computers'
    },
    {
      id: 'pc-gaming',
      title: 'LoneBrave ARGB Gaming Tower & RTX 4080 Rig.',
      subtitle: 'Liquid-cooled ARGB mid-tower with smart SSD/HDD storage, high-airflow mesh and tempered glass.',
      image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1600&q=85',
      badge: 'WATERCOOLED ARGB STUDIO RIG',
      tag: 'Extreme Processing & 32-bit DAC',
      highlightName: 'LoneBrave ARGB Gaming Rig',
      offer: '₹5,000 (MRP ₹25,000 • 80% OFF)',
      category: 'computers'
    },
    {
      id: 'phone-flagship',
      title: 'Apple iPhone 15 Pro Max & Galaxy S24 Ultra 5G.',
      subtitle: 'Grade 5 Titanium frame, 200MP Leica optics camera, Snapdragon 8 Gen 3 with 120W HyperCharge.',
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1600&q=85',
      badge: '200MP TITANIUM 5G PHONES',
      tag: '144Hz AMOLED & Pro Camera',
      highlightName: 'iPhone 15 Pro Max Natural Titanium',
      offer: '₹4,000 (MRP ₹20,000 • 80% OFF)',
      category: 'phones'
    },
    {
      id: 'laptop-oled',
      title: 'Quantum UltraBook Pro 16" 4K OLED Smart Laptop.',
      subtitle: 'Featherlight aerospace aluminum chassis with 165Hz Calman-verified display and 22-hour battery life.',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=85',
      badge: '16" 4K OLED ULTRABOOK',
      tag: 'Core Ultra 9 AI Processor',
      highlightName: 'Quantum UltraBook Pro 16"',
      offer: '₹4,000 (MRP ₹20,000 • 80% OFF)',
      category: 'laptops'
    },
    {
      id: 'tv-livingroom',
      title: 'Quantum 65" 4K OLED Smart TV & Dolby Atmos 5.1.',
      subtitle: 'Self-lit OLED pixels with 144Hz VRR gaming, wireless 400W subwoofer and Google TV.',
      image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1600&q=85',
      badge: '4K OLED CINEMA DISPLAY',
      tag: 'Dolby Vision & Dolby Atmos 5.1',
      highlightName: '65" OLED TV + Soundbar Bundle',
      offer: '₹6,000 (MRP ₹30,000 • 80% OFF)',
      category: 'tvs'
    },
    {
      id: 'camera-dslr',
      title: 'Cinema 4K Full-Frame DSLR / Mirrorless Camera.',
      subtitle: '48MP Full-frame sensor with 4K 120fps video, 5-axis IBIS stabilization and 50mm f/1.4 prime lens.',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=85',
      badge: '48MP CINEMA 4K CAMERA',
      tag: '5-Axis IBIS & Dual Slots',
      highlightName: 'Cinema 4K Mirrorless Camera',
      offer: '₹5,000 (MRP ₹25,000 • 80% OFF)',
      category: 'cameras'
    },
    {
      id: 'audio-earbuds',
      title: 'Apex Studio Pro TWS Wireless Earbuds (Active ANC).',
      subtitle: 'Hybrid 48dB Active Noise Cancellation, 48-hour battery with wireless charging case and Hi-Res audio.',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1600&q=85',
      badge: 'HYBRID ACTIVE ANC TWS',
      tag: 'Lossless LDAC & 48H Battery',
      highlightName: 'Apex Studio TWS Earbuds',
      offer: '₹400 (MRP ₹2,000 • 80% OFF)',
      category: 'audio'
    }
  ];

  const SLIDE_DURATION = 5500;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [isPaused, heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 40) {
      nextSlide();
    } else if (diff < -40) {
      prevSlide();
    }
    touchStartX.current = null;
  };

  const active = heroSlides[currentSlide];

  return (
    <section className="relative overflow-hidden bg-[#090d16] text-white pt-2.5 pb-4 sm:pt-3.5 sm:pb-6 border-b border-slate-800/80">
      
      {/* Ambient subtle background glow */}
      <div className="absolute top-0 right-1/4 w-60 lg:w-[450px] h-60 lg:h-[450px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-60 lg:w-[450px] h-60 lg:h-[450px] bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* ========================================================================= */}
        {/* 1. COMPACT SLEEK TAGLINE & BIO BANNER CARD */}
        {/* ========================================================================= */}
        <div className="mb-3 sm:mb-4 p-2.5 sm:p-3.5 rounded-xl bg-gradient-to-r from-[#0d121f] via-[#111827] to-[#0d121f] border border-amber-500/25 shadow-md shadow-amber-950/20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center justify-center space-y-1 sm:space-y-1.5 max-w-3xl mx-auto">
            {/* Minimalist Discount Pill */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-[10px] sm:text-[11px] font-bold">
              <span>🔥</span>
              <span>Direct Electronics Marketplace</span>
              <span className="w-1 h-1 rounded-full bg-amber-400"></span>
              <span className="text-white font-extrabold">Flat 80% Off</span>
            </div>

            {/* Crisp, Compact Headline (30-40% Smaller & Balanced) */}
            <h2 className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-white font-['Outfit'] tracking-tight leading-snug break-words px-1">
              सबसे सस्ता, सबसे अधिक डिस्काउंट में असली इलेक्ट्रॉनिक्स प्राप्त करें
            </h2>

            {/* Crisp One-Line Bio */}
            <p className="text-[11px] sm:text-xs text-slate-300/90 max-w-2xl leading-relaxed px-1">
              <strong className="text-amber-400">My Shop (माय शॉप)</strong> — 500+ प्रीमियम स्मार्टफोन्स, लैपटॉप्स, पीसी व कैमरों पर सीधी 80% बचत और 100% वेरिफाइड वारंटी।
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. MOBILE COMPACT HERO CAROUSEL */}
        {/* ========================================================================= */}
        <div 
          className="block lg:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#0d121f] shadow-lg">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <div 
                className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {heroSlides.map((slide) => (
                  <div key={slide.id} className="relative min-w-full h-full shrink-0 overflow-hidden">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-black/40 to-transparent" />
                  </div>
                ))}
              </div>

              {/* Mobile Floating Badge */}
              <div className="absolute top-2 left-2 flex items-center gap-1.5 z-20">
                <span className="px-2 py-0.5 rounded-md bg-amber-500 text-stone-950 text-[9px] font-extrabold shadow flex items-center gap-1">
                  <Tag className="w-2.5 h-2.5" />
                  80% OFF DEAL
                </span>
              </div>

              {/* Arrows */}
              <div className="absolute inset-y-0 left-1 right-1 flex items-center justify-between pointer-events-none z-20">
                <button
                  onClick={prevSlide}
                  className="pointer-events-auto w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/15 cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="pointer-events-auto w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/15 cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Mobile Bottom Info Overlay */}
              <div className="absolute bottom-2 left-2 right-2 p-2 rounded-lg bg-black/85 backdrop-blur-md border border-white/10 flex items-center justify-between z-20">
                <div className="min-w-0 pr-2">
                  <h4 className="text-[11px] font-bold text-white truncate font-['Outfit']">
                    {active.highlightName}
                  </h4>
                  <p className="text-[10px] text-amber-400 font-extrabold font-mono">
                    {active.offer}
                  </p>
                </div>

                <button
                  onClick={onShopNowClick}
                  className="px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-stone-950 text-[10px] font-bold shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  <span>Shop</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </button>
              </div>
            </div>

            {/* Mobile Progress Dots */}
            <div className="py-1 px-3 bg-[#0d121f] flex items-center justify-between border-t border-slate-800/80">
              <div className="flex items-center gap-1">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? 'w-4 bg-amber-500' : 'w-1 bg-slate-700'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[9px] text-slate-400 font-mono">
                {currentSlide + 1}/{heroSlides.length} • All India Express ₹0
              </span>
            </div>
          </div>

          {/* Quick Trust Badges */}
          <div className="grid grid-cols-3 gap-1 pt-1.5 text-[9px] text-slate-300">
            <div className="flex items-center justify-center gap-1 bg-slate-900/60 py-1 px-1 rounded-md border border-slate-800">
              <ShieldCheck className="w-3 h-3 text-sky-400 shrink-0" />
              <span className="truncate">2-Yr Warranty</span>
            </div>
            <div className="flex items-center justify-center gap-1 bg-slate-900/60 py-1 px-1 rounded-md border border-slate-800">
              <Zap className="w-3 h-3 text-amber-400 shrink-0" />
              <span className="truncate">Free Express</span>
            </div>
            <div className="flex items-center justify-center gap-1 bg-slate-900/60 py-1 px-1 rounded-md border border-slate-800">
              <Smartphone className="w-3 h-3 text-emerald-400 shrink-0" />
              <span className="truncate">UPI Fast Pay</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. DESKTOP WIDESCREEN 12-COLUMN STUDIO LAYOUT */}
        {/* ========================================================================= */}
        <div className="hidden lg:grid grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Column: Details, Headline & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left z-10">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-amber-400 text-xs font-semibold w-fit mb-2.5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="transition-all duration-700">{active.tag}</span>
              <span className="bg-amber-500 text-stone-950 px-1.5 py-0.2 rounded-full text-[9px] font-extrabold">
                80% छूट
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-xl lg:text-2xl xl:text-3xl font-extrabold tracking-tight text-white font-['Outfit'] leading-[1.2] mb-2 min-h-[68px] transition-all duration-700 ease-out">
              {active.title}
            </h1>

            {/* Subtext */}
            <p className="text-xs text-slate-300/90 leading-relaxed mb-3 max-w-lg min-h-[38px] transition-all duration-700 ease-out">
              {active.subtitle}
            </p>

            {/* Special 80% Discount Banner Box */}
            <div className="mb-4 p-2.5 rounded-xl bg-amber-950/25 border border-amber-500/30 flex items-center justify-between shadow-inner">
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-xs font-bold text-amber-300 font-mono">{active.offer}</span>
              </div>
              <span className="text-[9px] bg-amber-500 text-stone-950 font-extrabold px-2 py-0.5 rounded-md shadow-xs">
                80% OFF
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <button
                id="hero-shop-now-btn"
                onClick={onShopNowClick}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-md shadow-amber-950/30 transition-all duration-150 flex items-center gap-1.5 cursor-pointer active:scale-95 group"
              >
                <span>Shop All Electronics (80% Off)</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                id="hero-demo-btn"
                onClick={() => setIsPlayingSoundDemo(!isPlayingSoundDemo)}
                className="px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 hover:text-white font-medium text-xs border border-slate-700/80 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <div className={`w-1.5 h-1.5 rounded-full ${isPlayingSoundDemo ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`} />
                <Volume2 className="w-3 h-3 text-amber-400" />
                <span>{isPlayingSoundDemo ? 'Playing...' : 'Audio Demo'}</span>
              </button>
            </div>

            {/* Feature Badges in INR */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800 text-[11px]">
              <div className="flex items-center gap-1 text-slate-300">
                <ShieldCheck className="w-3 h-3 text-sky-400 shrink-0" />
                <span>2-Yr Warranty</span>
              </div>
              <div className="flex items-center gap-1 text-slate-300">
                <Zap className="w-3 h-3 text-amber-400 shrink-0" />
                <span>Free Express ₹0</span>
              </div>
              <div className="flex items-center gap-1 text-slate-300">
                <Smartphone className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>UPI Fast Pay</span>
              </div>
            </div>

          </div>

          {/* Right Column: Gliding Carousel */}
          <div 
            className="lg:col-span-7 relative select-none"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#0d121f] shadow-2xl group">
              
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <div 
                  className="flex h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {heroSlides.map((slide, idx) => (
                    <div 
                      key={slide.id}
                      className="relative min-w-full h-full shrink-0 overflow-hidden"
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
                          idx === currentSlide ? 'scale-105' : 'scale-100'
                        }`}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#090d16]/95 via-[#090d16]/20 to-black/40" />

                      <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-white flex items-center gap-1.5 text-[11px] shadow-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                        <span className="font-semibold tracking-wider font-mono text-[10px]">{slide.badge}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Left & Right Buttons */}
                <div className="absolute inset-y-0 left-2 right-2 flex items-center justify-between pointer-events-none z-20">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous Slide"
                    className="pointer-events-auto w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center border border-white/20 transition-all opacity-80 hover:opacity-100 hover:scale-105 cursor-pointer shadow-lg"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next Slide"
                    className="pointer-events-auto w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center border border-white/20 transition-all opacity-80 hover:opacity-100 hover:scale-105 cursor-pointer shadow-lg"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Bottom Bar Info Overlay */}
                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 flex items-center justify-between z-20 shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white truncate max-w-[200px] sm:max-w-[260px]">
                        {active.highlightName}
                      </h4>
                      <p className="text-[10px] text-amber-400 font-bold font-mono">{active.offer}</p>
                    </div>
                  </div>
                  <button
                    onClick={onShopNowClick}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 transition-all flex items-center gap-1 cursor-pointer shrink-0 font-bold"
                  >
                    <span>View Deal</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>

              </div>

              {/* Progress Indicator */}
              <div className="py-1.5 px-3 bg-[#090d16] flex items-center justify-between border-t border-slate-800">
                <div className="flex items-center gap-1.5">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentSlide ? 'w-6 bg-amber-500' : 'w-1.5 bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-slate-400 font-mono">
                  {currentSlide + 1} of {heroSlides.length} • All India Express ₹0
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
