import React from 'react';
import { 
  Laptop, 
  Tablet, 
  Smartphone, 
  ShoppingBag, 
  Zap, 
  Star, 
  Check, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface MultiDeviceMockupSectionProps {
  onShopClick?: () => void;
}

export const MultiDeviceMockupSection: React.FC<MultiDeviceMockupSectionProps> = ({ onShopClick }) => {
  return (
    <section className="py-10 lg:py-16 bg-[#FAF8F5] text-stone-900 border-y border-stone-200/90 overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/80 text-stone-800 text-xs font-bold mb-3 border border-stone-300 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            <span>Multi-Device Responsive Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-950 font-['Outfit'] tracking-tight mb-2 sm:mb-3">
            Seamless Experience Across Every Screen
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto">
            My Shop (माय शॉप) — सबसे सस्ता, सबसे अधिक डिस्काउंट स्टोर। Formatted pixel-perfect for Mobile, Android Tablet, iPad, Laptop, and Desktop.
          </p>
        </div>

        {/* Studio Warm Canvas Container */}
        <div className="relative rounded-2xl sm:rounded-3xl bg-[#F0EBE1] p-3 sm:p-6 lg:p-10 border border-stone-300/80 shadow-xl overflow-hidden">
          
          {/* Responsive Layout: Stacked on Mobile, Side-by-side on Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center justify-center">
            
            {/* 1. Mobile / Tablet Devices Visual Showcase */}
            <div className="lg:col-span-6 flex items-end justify-center gap-2 sm:gap-4 w-full">
              
              {/* Device 1: Tablet */}
              <div className="w-[42%] sm:w-[45%] flex flex-col items-center">
                <div className="w-full bg-slate-900 rounded-xl p-1.5 shadow-2xl border-2 border-slate-700">
                  <div className="bg-[#12161f] text-white rounded-lg overflow-hidden p-2 text-[8px]">
                    {/* Mini Header */}
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1 mb-1.5">
                      <span className="font-bold text-orange-400 font-['Outfit']">My Shop</span>
                      <div className="flex gap-1 text-[7px] text-slate-400">
                        <span>Shop</span>
                        <span>Support</span>
                      </div>
                    </div>
                    {/* Tablet Content */}
                    <div className="grid grid-cols-2 gap-1.5 items-center">
                      <div className="rounded bg-slate-800 overflow-hidden aspect-[4/3]">
                        <img 
                          src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=400&q=80" 
                          alt="Walnut Speaker" 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div>
                        <p className="font-bold text-[8px] text-white leading-tight">My Shop Surround</p>
                        <p className="text-[7px] text-orange-400 font-bold mt-0.5">₹1,999</p>
                        <div className="mt-1 flex flex-col gap-1">
                          <button className="w-full py-0.5 rounded bg-blue-700 text-white font-bold text-[7px]">
                            Add to Cart
                          </button>
                          <button className="w-full py-0.5 rounded bg-orange-600 text-white font-bold text-[7px]">
                            Buy Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="mt-2 text-[10px] sm:text-[11px] font-bold text-slate-700 font-mono tracking-wide">Tablet</span>
              </div>

              {/* Device 2: iPhone */}
              <div className="w-[28%] sm:w-[26%] flex flex-col items-center -ml-2 sm:-ml-4 z-10">
                <div className="w-full bg-slate-900 rounded-2xl p-1 shadow-2xl border-2 border-slate-600">
                  <div className="bg-[#12161f] text-white rounded-xl overflow-hidden p-1.5 text-[7px]">
                    {/* Notch */}
                    <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-black rounded-full mx-auto mb-1" />
                    <div className="text-center font-bold text-orange-400 text-[8px] mb-1">My Shop</div>
                    <div className="rounded bg-slate-800 overflow-hidden aspect-video mb-1">
                      <img 
                        src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=300&q=80" 
                        alt="Walnut Speaker" 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <p className="font-bold text-[7px] text-white truncate">Smart Surround</p>
                    <p className="text-[7px] text-orange-400 font-bold">₹1,999</p>
                    <div className="mt-1 flex flex-col gap-0.5">
                      <button className="w-full py-0.5 rounded bg-orange-600 text-white font-bold text-[6px]">
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
                <span className="mt-2 text-[10px] sm:text-[11px] font-bold text-slate-700 font-mono tracking-wide">iPhone</span>
              </div>

              {/* Device 3: Android Smartphone */}
              <div className="w-[30%] sm:w-[28%] flex flex-col items-center -ml-1 sm:-ml-2 z-10">
                <div className="w-full bg-slate-950 rounded-2xl p-1 shadow-2xl border-2 border-slate-700">
                  <div className="bg-[#12161f] text-white rounded-xl overflow-hidden p-1.5 text-[7px]">
                    {/* Punch Hole */}
                    <div className="w-1.5 h-1.5 bg-black rounded-full mx-auto mb-1" />
                    <div className="flex items-center justify-between border-b border-slate-800 pb-0.5 mb-1">
                      <span className="font-bold text-orange-400 text-[8px]">My Shop</span>
                      <ShoppingBag className="w-2 h-2 text-orange-400" />
                    </div>
                    <div className="rounded bg-slate-800 overflow-hidden aspect-video mb-1">
                      <img 
                        src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=300&q=80" 
                        alt="Walnut Speaker" 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <p className="font-bold text-[7px] text-white truncate">Surround Walnut</p>
                    <p className="text-[7px] text-orange-400 font-bold">₹1,999</p>
                    <div className="mt-1 flex flex-col gap-0.5">
                      <button className="w-full py-0.5 rounded bg-orange-600 text-white font-bold text-[6px]">
                        Express Buy
                      </button>
                    </div>
                  </div>
                </div>
                <span className="mt-2 text-[10px] sm:text-[11px] font-bold text-slate-700 font-mono tracking-wide">Android</span>
              </div>

            </div>

            {/* 2. Laptop Screen Showcase */}
            <div className="lg:col-span-6 flex flex-col items-center w-full">
              <div className="w-full bg-slate-800 rounded-t-xl sm:rounded-t-2xl p-1.5 sm:p-2 pb-0 shadow-2xl border-t-2 border-x-2 border-slate-600">
                {/* Web Browser Frame */}
                <div className="bg-[#12161f] text-white rounded-t-lg sm:rounded-t-xl overflow-hidden p-2 sm:p-3 text-[10px]">
                  
                  {/* Browser Bar */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2 sm:mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-xs sm:text-sm text-orange-500 font-['Outfit']">My Shop</span>
                      <nav className="hidden sm:flex items-center gap-2 text-[9px] text-slate-400">
                        <span className="text-white font-semibold">Shop</span>
                        <span>Solutions</span>
                        <span>Support</span>
                        <span>About</span>
                      </nav>
                    </div>
                    <div className="flex items-center gap-2 text-[9px]">
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 hidden sm:inline">Search</span>
                      <div className="flex items-center gap-1 text-orange-400 font-bold">
                        <ShoppingBag className="w-3 h-3" />
                        <span>Cart</span>
                      </div>
                    </div>
                  </div>

                  {/* Main Product Layout Inside Laptop */}
                  <div className="grid grid-cols-12 gap-2 sm:gap-3 items-center">
                    
                    {/* Left: Thumbnail & Large Image */}
                    <div className="col-span-5 sm:col-span-6 flex gap-1.5 sm:gap-2 items-center">
                      <div className="flex-1 rounded-lg overflow-hidden bg-slate-900 border border-slate-700 aspect-[4/3]">
                        <img 
                          src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80" 
                          alt="Surround System - Premium Walnut Finish" 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                    </div>

                    {/* Right: Product Details & CTAs */}
                    <div className="col-span-7 sm:col-span-6 flex flex-col justify-between">
                      <div>
                        <span className="text-[7px] sm:text-[8px] uppercase tracking-wider text-orange-400 font-bold">Product Spotlight</span>
                        <h4 className="text-[11px] sm:text-sm font-bold text-white leading-tight font-['Outfit'] truncate sm:line-clamp-2">
                          My Shop Surround System - Walnut
                        </h4>
                        <p className="text-[8px] text-slate-300 hidden sm:block mt-0.5">
                          High-Resolution Lossless Audio • 80% Off
                        </p>
                      </div>

                      <div className="mt-1 sm:mt-2">
                        <div className="flex items-baseline gap-1.5 sm:gap-2">
                          <span className="text-xs sm:text-sm font-extrabold text-white">₹1,999</span>
                          <span className="text-[8px] sm:text-[9px] text-slate-400 line-through">₹9,999</span>
                          <span className="text-[7px] sm:text-[8px] text-orange-400 font-bold">80% OFF</span>
                        </div>

                        {/* CTA Buttons */}
                        <div className="grid grid-cols-2 gap-1 mt-1.5">
                          <button className="py-1 rounded bg-[#1e3a8a] text-white font-bold text-[7px] sm:text-[8px] flex items-center justify-center gap-0.5">
                            <ShoppingBag className="w-2.5 h-2.5" />
                            <span>Cart</span>
                          </button>
                          <button className="py-1 rounded bg-orange-600 text-white font-bold text-[7px] sm:text-[8px] flex items-center justify-center gap-0.5">
                            <Zap className="w-2.5 h-2.5 fill-white" />
                            <span>Buy Now</span>
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              </div>

              {/* Laptop Base and Trackpad */}
              <div className="w-[104%] sm:w-[108%] bg-slate-700 h-2 sm:h-2.5 rounded-b-xl shadow-xl flex items-center justify-center">
                <div className="w-8 sm:w-12 h-0.5 sm:h-1 bg-slate-500 rounded-b-sm" />
              </div>
              <span className="mt-2 text-[10px] sm:text-[11px] font-bold text-slate-700 font-mono tracking-wide">Laptop & Desktop</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
