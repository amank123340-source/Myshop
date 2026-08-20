import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Tag, Sparkles, Quote, ShieldCheck, Zap } from 'lucide-react';
import { Testimonial } from '../types';

interface PromotionsAndTestimonialsProps {
  testimonials: Testimonial[];
  onPromoClick: () => void;
}

export const PromotionsAndTestimonials: React.FC<PromotionsAndTestimonialsProps> = ({
  testimonials,
  onPromoClick
}) => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activePromoBanner, setActivePromoBanner] = useState(0);

  const promoImages = [
    {
      title: 'Studio PC & 8K Editing Setup',
      desc: 'Get flat 80% discount on liquid-cooled PCs, 4K cameras and studio microphones.',
      badge: 'FLAT 80% OFF',
      image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80',
      price: '₹9,999',
      origPrice: '₹49,999'
    },
    {
      title: 'Apex Studio Bookshelf Monitors',
      desc: 'Audiophile carbon cone 120W active duo with optical and Bluetooth aptX HD.',
      badge: '80% MEGA DEAL',
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80',
      price: '₹1,999',
      origPrice: '₹9,999'
    },
    {
      title: 'Cinema 4K Mirrorless Camera',
      desc: '48MP Full-Frame cinema camera with 5-axis IBIS and real-time AI autofocus.',
      badge: '80% DISCOUNT',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
      price: '₹5,999',
      origPrice: '₹29,999'
    }
  ];

  // Automatic rotation for Testimonials (left-to-right / दाएं-बाएं automatic sliding)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, testimonials.length]);

  // Automatic rotation for promo banner
  useEffect(() => {
    const promoInterval = setInterval(() => {
      setActivePromoBanner((prev) => (prev + 1) % promoImages.length);
    }, 4500);
    return () => clearInterval(promoInterval);
  }, [promoImages.length]);

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonialIndex];
  const currentPromo = promoImages[activePromoBanner];

  return (
    <section className="bg-[#12161f] py-12 lg:py-16 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Left Column (Promotions): Dual card layout with auto-sliding promotions */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
            
            {/* Primary Promo Card with auto-rotating deals */}
            <div className="sm:col-span-7 bg-[#1c2331] rounded-2xl border border-slate-700/80 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group shadow-lg">
              {/* Background ambient glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-600/20 border border-orange-500/30 text-orange-400 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <Zap className="w-3 h-3" />
                  <span>{currentPromo.badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] tracking-tight mb-2 transition-all duration-300">
                  {currentPromo.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed transition-all duration-300">
                  {currentPromo.desc}
                </p>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-xl font-extrabold text-orange-400 font-['Outfit']">{currentPromo.price}</span>
                  <span className="text-xs text-slate-500 line-through">{currentPromo.origPrice}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">80% छूट</span>
                </div>
                <button
                  id="promo-primary-cta"
                  onClick={onPromoClick}
                  className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-md shadow-orange-950/40 transition-all flex items-center gap-2 cursor-pointer w-fit group-hover:gap-3"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Rotating product visual at bottom right */}
              <div className="mt-4 flex justify-end">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-slate-900 border border-slate-700/80 shadow-md">
                  <img
                    src={currentPromo.image}
                    alt={currentPromo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-1.5 right-1.5 text-[10px] font-bold text-orange-400 bg-black/80 px-1.5 py-0.5 rounded">
                    -80% OFF
                  </span>
                </div>
              </div>
            </div>

            {/* Secondary Mini Promo Card */}
            <div className="sm:col-span-5 bg-[#18202d] rounded-2xl border border-slate-700/80 p-5 flex flex-col justify-between relative overflow-hidden shadow-lg group">
              <div>
                <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">Mega Sale 2026</span>
                <h4 className="text-base font-bold text-white mt-1 font-['Outfit']">
                  80% Flat Discount
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Laptops, PCs, DSLR cameras, phones & microphones par sabse sasti pricing. Use code <span className="text-orange-400 font-mono font-bold">APEX80</span>.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700/60">
                <button
                  id="promo-secondary-cta"
                  onClick={onPromoClick}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-700/80 hover:bg-slate-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Claim 80% Off</span>
                  <ArrowRight className="w-3.5 h-3.5 text-orange-400" />
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Testimonials section with real user photos & auto-rotating carousel */}
          <div 
            className="lg:col-span-6 bg-[#1c2331] rounded-2xl border border-slate-700/80 p-6 sm:p-7 flex flex-col justify-between relative shadow-lg"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            
            <div>
              {/* Header with Title & Navigation Controls */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/70 mb-5">
                <div className="flex items-center gap-2">
                  <Quote className="w-5 h-5 text-orange-400" />
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                    Testimonials
                  </h3>
                  <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    Auto-Rotating
                  </span>
                </div>

                {/* Next / Prev Visible Arrows (Styled with CSS border-color #6c4f45 as targeted by Focus Mode) */}
                <div className="flex items-center gap-2">
                  <button
                    id="testimonial-prev-btn"
                    onClick={prevTestimonial}
                    aria-label="Previous Testimonial"
                    className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    id="testimonial-next-btn"
                    onClick={nextTestimonial}
                    aria-label="Next Testimonial"
                    style={{ borderColor: '#6c4f45' }}
                    className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 border text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Active Testimonial Card Content with smooth fade */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 mb-5 transition-all duration-300">
                {/* User Avatar */}
                <div className="relative shrink-0">
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-orange-500 shadow-md"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-1 text-white" title="Verified Customer">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Quote and Author Info */}
                <div className="flex-1">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-2 text-amber-400">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-sm text-slate-200 italic leading-relaxed mb-3">
                    "{current.quote}"
                  </p>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{current.author}</span>
                    <span className="text-xs text-slate-400">• {current.role}</span>
                  </div>
                  <span className="text-[11px] text-orange-400 font-semibold mt-0.5 inline-block">
                    Verified Purchase: {current.productName}
                  </span>
                </div>
              </div>
            </div>

            {/* Indicator Dots */}
            <div className="flex items-center justify-center gap-1.5 pt-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonialIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === currentTestimonialIndex ? 'w-6 bg-orange-500' : 'w-2 bg-slate-700'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
