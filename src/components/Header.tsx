import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  User as UserIcon, 
  X, 
  ChevronRight, 
  PlusCircle, 
  Store, 
  Lock, 
  Sparkles,
  Truck,
  Layers,
  Smartphone,
  Laptop,
  Tv,
  Camera,
  Headphones,
  Watch,
  Disc,
  Mic,
  Cpu,
  Monitor
} from 'lucide-react';
import { Product, ActiveTab } from '../types';

export interface CategoryItem {
  id: string;
  label: string;
  hindi: string;
  icon: string;
}

export const CATEGORY_LIST: CategoryItem[] = [
  { id: 'all', label: 'All Items', hindi: 'सभी सामान', icon: '✨' },
  { id: 'phones', label: 'Smartphones', hindi: 'स्मार्टफोन', icon: '📱' },
  { id: 'laptops', label: 'Laptops', hindi: 'लैपटॉप', icon: '💻' },
  { id: 'computers', label: 'Gaming PCs', hindi: 'गेमिंग पीसी', icon: '🖥️' },
  { id: 'tvs', label: 'Smart TVs', hindi: 'स्मार्ट टीवी', icon: '📺' },
  { id: 'cameras', label: '4K Cameras', hindi: 'कैमरा', icon: '📷' },
  { id: 'audio', label: 'Audio & ANC', hindi: 'ऑडियो', icon: '🎧' },
  { id: 'wearables', label: 'Smartwatches', hindi: 'स्मार्टवॉच', icon: '⌚' },
  { id: 'drones', label: 'GPS Drones', hindi: 'ड्रोन', icon: '🛸' },
  { id: 'tablets', label: 'OLED Tablets', hindi: 'टैबलेट्स', icon: '📲' },
  { id: 'microphones', label: 'Studio Mics', hindi: 'माइक', icon: '🎙️' },
  { id: 'accessories', label: 'Accessories', hindi: 'एक्सेसरीज', icon: '⚡' }
];

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenSellerUpload: () => void;
  onOpenProduct: (product: Product) => void;
  onOpenAdminLogin?: () => void;
  products: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userName?: string;
  isLoggedIn: boolean;
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  isCameraActive?: boolean;
  isMicActive?: boolean;
  isScreenActive?: boolean;
  onOpenScreenShare?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOpenAuth,
  onOpenSellerUpload,
  onOpenProduct,
  onOpenAdminLogin,
  products,
  searchQuery,
  setSearchQuery,
  userName,
  isLoggedIn,
  selectedCategory = 'all',
  onSelectCategory,
  isCameraActive = false,
  isMicActive = false,
  isScreenActive = false,
  onOpenScreenShare
}) => {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  const filteredSearchResults = searchQuery.trim() === ''
    ? []
    : products
        .filter(p => !p.approvalStatus || p.approvalStatus === 'approved')
        .filter(p => 
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.sellerName && p.sellerName.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (p.vendorId && p.vendorId.toLowerCase().includes(searchQuery.toLowerCase()))
        );

  useEffect(() => {
    if (isMobileSearchOpen && mobileSearchInputRef.current) {
      mobileSearchInputRef.current.focus();
    }
  }, [isMobileSearchOpen]);

  const handleCategoryClick = (catId: string) => {
    if (onSelectCategory) {
      onSelectCategory(catId);
    }
    if (activeTab !== 'shop') {
      setActiveTab('shop');
    }
    // Smooth scroll to catalog section
    setTimeout(() => {
      const el = document.getElementById('shop-catalog-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#090d16]/90 backdrop-blur-xl border-b border-slate-800/80 transition-all duration-200">
      
      {/* ========================================================================= */}
      {/* 1. SINGLE SLEEK LUXURY HEADER BAR */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-13 sm:h-14 gap-2 sm:gap-4">
          
          {/* LEFT: Sleek Champagne Gold Logo + Navigation */}
          <div className="flex items-center gap-3 sm:gap-6 shrink-0">
            <button
              id="brand-logo-btn"
              onClick={() => {
                setActiveTab('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
            >
              {/* Refined Gold/White Geometric Vector Mark */}
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-200 p-[1.5px] shadow-md shadow-amber-950/30 group-hover:scale-105 transition-transform shrink-0">
                <div className="w-full h-full bg-[#0d121f] rounded-[6.5px] flex items-center justify-center relative overflow-hidden">
                  <svg className="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 6H21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-amber-300"></div>
                </div>
              </div>

              {/* Refined Brand Typography */}
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-bold tracking-tight text-white font-['Outfit'] group-hover:text-amber-400 transition-colors whitespace-nowrap">
                  My Shop
                </span>
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500/15 border border-amber-400/30 text-[9px] font-bold text-amber-300 whitespace-nowrap">
                  माय शॉप
                </span>
              </div>
            </button>

            {/* Desktop Minimal Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {(['shop', 'track-order', 'oneplus-15r', 'orders', 'support'] as ActiveTab[]).map((tab) => {
                let label = tab.charAt(0).toUpperCase() + tab.slice(1);
                if (tab === 'shop') label = 'Store';
                if (tab === 'track-order') label = 'Track Order';
                if (tab === 'oneplus-15r') label = 'OnePlus 15R';
                if (tab === 'orders') label = 'Orders';
                if (tab === 'support') label = 'Support';
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    id={`nav-${tab}-btn`}
                    onClick={() => {
                      setActiveTab(tab);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`relative px-2.5 py-1 text-xs font-medium transition-all rounded-lg cursor-pointer flex items-center gap-1 ${
                      isActive 
                        ? 'text-amber-400 font-semibold bg-amber-500/10' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                    }`}
                  >
                    <span>{label}</span>
                    {tab === 'oneplus-15r' && (
                      <span className="px-1 py-0.2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-[8px] font-extrabold">
                        80%
                      </span>
                    )}
                    {tab === 'orders' && cartCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-stone-950 text-[9px] font-extrabold">
                        {cartCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* CENTER: Compact Refined Search Bar */}
          <div className="flex-1 max-w-xs md:max-w-sm lg:max-w-md relative hidden sm:block">
            <div className="relative flex items-center bg-[#0d121f]/80 border border-slate-700/70 hover:border-slate-600 focus-within:border-amber-500/70 focus-within:ring-1 focus-within:ring-amber-500/25 rounded-full px-3 py-1.5 transition-all shadow-inner">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-2" />
              <input
                id="header-search-input"
                ref={searchInputRef}
                type="text"
                placeholder="Search phones, laptops, electronics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-100 placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-slate-400 hover:text-white p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Desktop Search Dropdown Results */}
            {searchQuery.trim() !== '' && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-[#0d121f] border border-slate-700/90 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in">
                <div className="p-2.5 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Results for "{searchQuery}"</span>
                  <span className="text-amber-400 font-medium">{filteredSearchResults.length} found</span>
                </div>
                
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/80">
                  {filteredSearchResults.length > 0 ? (
                    filteredSearchResults.map((prod) => (
                      <button
                        key={prod.id}
                        id={`search-result-${prod.id}`}
                        onClick={() => {
                          onOpenProduct(prod);
                          setSearchQuery('');
                        }}
                        className="w-full p-2.5 flex items-center gap-3 hover:bg-slate-800/60 transition-colors text-left group cursor-pointer"
                      >
                        <img 
                          src={prod.image} 
                          alt={prod.name} 
                          className="w-10 h-10 rounded-lg object-cover bg-slate-900 border border-slate-800 shrink-0 group-hover:scale-105 transition-transform" 
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-white group-hover:text-amber-400 transition-colors truncate">
                            {prod.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-extrabold text-amber-400 font-mono">
                              ₹{prod.price.toLocaleString('en-IN')}
                            </span>
                            {prod.originalPrice && (
                              <span className="text-[10px] text-slate-500 line-through font-mono">
                                ₹{prod.originalPrice.toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-all shrink-0" />
                      </button>
                    ))
                  ) : (
                    <div className="p-5 text-center text-xs text-slate-400">
                      No products found for "{searchQuery}"
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Sell Button + Cart + Account + Admin */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            
            {/* Mobile Search Toggle */}
            <button
              id="mobile-search-toggle-btn"
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className="sm:hidden p-2 rounded-full bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700 active:scale-95 transition-all cursor-pointer flex items-center justify-center min-w-[34px] min-h-[34px]"
              title="Search products"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            {/* Screen Share Presentation Trigger */}
            {onOpenScreenShare && (
              <button
                id="header-screen-share-btn"
                type="button"
                onClick={onOpenScreenShare}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
                  isScreenActive
                    ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50 shadow-md shadow-indigo-950/40'
                    : 'bg-slate-800/80 hover:bg-slate-700/90 text-slate-300 hover:text-white border-slate-700/80'
                }`}
                title="स्क्रीन शेयरिंग व प्रेजेंटेशन (getDisplayMedia)"
              >
                <Monitor className={`w-3.5 h-3.5 ${isScreenActive ? 'text-indigo-400 animate-pulse' : 'text-slate-400'}`} />
                <span className="hidden lg:inline">{isScreenActive ? 'Sharing Screen' : 'स्क्रीन शेयर'}</span>
              </button>
            )}

            {/* Luxury "सामान बेचें" (Sell CTA) */}
            <button
              id="header-sell-direct-btn"
              onClick={() => {
                setActiveTab('vendor-portal');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/15 via-amber-500/20 to-amber-600/25 hover:from-amber-500/25 hover:to-amber-500/35 text-amber-300 hover:text-amber-200 text-xs font-bold border border-amber-400/40 shadow-xs transition-all active:scale-95 cursor-pointer shrink-0"
              title="वेंडर पोर्टल पर सामान बेचें (0% कमीशन)"
            >
              <Store className="w-3.5 h-3.5 text-amber-400" />
              <span>सामान बेचें</span>
            </button>

            {/* User Account Button */}
            <button
              id="account-btn"
              onClick={onOpenAuth}
              className="relative flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1 rounded-full text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent hover:border-slate-700/80 transition-colors cursor-pointer min-w-[34px] min-h-[34px] justify-center"
              title={isLoggedIn ? userName || 'Account' : 'Sign In'}
            >
              <div className="relative w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 border border-slate-700">
                <UserIcon className="w-3.5 h-3.5" />
                
                {/* Active Screen Share Indicator */}
                {isScreenActive && (
                  <span 
                    className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-indigo-400 ring-2 ring-[#090d16] animate-pulse"
                    title="Screen sharing is active"
                  />
                )}

                {/* Active Camera Indicator */}
                {isCameraActive && !isScreenActive && (
                  <span 
                    className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#090d16] animate-pulse"
                    title="Camera is active"
                  />
                )}

                {/* Active Mic Indicator */}
                {isMicActive && !isCameraActive && !isScreenActive && (
                  <span 
                    className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-sky-400 ring-2 ring-[#090d16] animate-pulse"
                    title="Microphone is active"
                  />
                )}
              </div>
              <span className="hidden xl:inline text-xs font-medium text-slate-200">
                {isLoggedIn ? (userName?.split(' ')[0] || 'Member') : 'Login'}
              </span>
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              id="cart-drawer-trigger-btn"
              onClick={onOpenCart}
              className="relative flex items-center justify-center p-2 sm:px-3 sm:py-1.5 rounded-full bg-[#0d121f] hover:bg-slate-800 text-white border border-slate-700/80 hover:border-amber-500/40 transition-all cursor-pointer group min-w-[34px] min-h-[34px] active:scale-95 shadow-inner"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-slate-200 group-hover:text-amber-400 transition-colors" />
              {cartCount > 0 ? (
                <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[17px] h-4 px-1 rounded-full bg-amber-500 text-stone-950 text-[9px] font-extrabold shadow-md shadow-amber-950/50">
                  {cartCount}
                </span>
              ) : (
                <span className="hidden sm:inline text-xs font-semibold text-slate-400 ml-1.5 group-hover:text-amber-400 transition-colors">
                  Cart
                </span>
              )}
            </button>

          </div>

        </div>

        {/* Mobile Search Overlay Input */}
        {isMobileSearchOpen && (
          <div className="sm:hidden py-2 px-1 border-t border-slate-800 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex items-center bg-[#0d121f] border border-amber-500/60 rounded-xl px-3 py-1.5 w-full">
              <Search className="w-3.5 h-3.5 text-amber-400 shrink-0 mr-2" />
              <input
                ref={mobileSearchInputRef}
                type="text"
                placeholder="Search phones, laptops, electronics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-slate-400 hover:text-white p-1"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Mobile Dropdown Search Results */}
            {searchQuery.trim() !== '' && (
              <div className="mt-2 bg-[#0d121f] border border-slate-700 rounded-xl shadow-2xl overflow-hidden max-h-72 overflow-y-auto divide-y divide-slate-800">
                {filteredSearchResults.length > 0 ? (
                  filteredSearchResults.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => {
                        onOpenProduct(prod);
                        setSearchQuery('');
                        setIsMobileSearchOpen(false);
                      }}
                      className="w-full p-2.5 flex items-center gap-2.5 text-left active:bg-slate-800"
                    >
                      <img src={prod.image} alt={prod.name} className="w-10 h-10 rounded object-cover bg-slate-900 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate">{prod.name}</p>
                        <p className="text-[10px] text-amber-400 font-extrabold">₹{prod.price.toLocaleString('en-IN')}</p>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400">No products found</div>
                )}
              </div>
            )}
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* 2. SLIM, HORIZONTAL SCROLLABLE CATEGORY CHIP BAR */}
      {/* ========================================================================= */}
      <div className="bg-[#0b0f19]/95 border-t border-slate-800/80 px-3 sm:px-6 lg:px-8 py-1.5">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {CATEGORY_LIST.map((cat) => {
            const isSel = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-chip-${cat.id}`}
                onClick={() => handleCategoryClick(cat.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer flex items-center gap-1 shrink-0 ${
                  isSel
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-xs shadow-amber-950/30'
                    : 'bg-slate-900/70 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800/80'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

    </header>
  );
};
