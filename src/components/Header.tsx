import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, User as UserIcon, X, ChevronRight, Check, Sparkles, Flame, Tag } from 'lucide-react';
import { Product, ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenProduct: (product: Product) => void;
  products: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userName?: string;
  isLoggedIn: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOpenAuth,
  onOpenProduct,
  products,
  searchQuery,
  setSearchQuery,
  userName,
  isLoggedIn
}) => {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  const filteredSearchResults = searchQuery.trim() === ''
    ? []
    : products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );

  useEffect(() => {
    if (isMobileSearchOpen && mobileSearchInputRef.current) {
      mobileSearchInputRef.current.focus();
    }
  }, [isMobileSearchOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#12161f]/95 backdrop-blur-md border-b border-slate-800/80 transition-all duration-200">
      
      {/* 1. Continuous Moving Announcement Marquee Ticker - Smooth Infinite Horizontal Scroll */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white text-[11px] sm:text-xs py-1.5 overflow-hidden border-b border-orange-500/40 select-none shadow-xs">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 font-medium">
          <span className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/25 text-amber-200 font-extrabold text-[9px] sm:text-[10px] border border-amber-300/30">
              🔥 SPECIAL DEAL
            </span>
            <span className="font-semibold tracking-wide">दुनिया का सबसे सस्ता सामान यहाँ पर मिलता है • सबसे अधिक डिस्काउंट • 100% सुरक्षित डिलीवरी</span>
          </span>
          <span className="text-amber-300 font-bold">•</span>
          <span className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/25 text-amber-200 font-extrabold text-[9px] sm:text-[10px] border border-amber-300/30">
              🔥 FLAT 80% OFF
            </span>
            <span className="font-semibold tracking-wide">दुनिया का सबसे सस्ता सामान यहाँ पर मिलता है • सबसे अधिक डिस्काउंट • 100% सुरक्षित डिलीवरी</span>
          </span>
          <span className="text-amber-300 font-bold">•</span>
          <span className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/25 text-amber-200 font-extrabold text-[9px] sm:text-[10px] border border-amber-300/30">
              🔥 MEGA SALE
            </span>
            <span className="font-semibold tracking-wide">दुनिया का सबसे सस्ता सामान यहाँ पर मिलता है • सबसे अधिक डिस्काउंट • 100% सुरक्षित डिलीवरी</span>
          </span>
          <span className="text-amber-300 font-bold">•</span>
          {/* Duplicate set for seamless continuous infinite loop without glitch */}
          <span className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/25 text-amber-200 font-extrabold text-[9px] sm:text-[10px] border border-amber-300/30">
              🔥 SPECIAL DEAL
            </span>
            <span className="font-semibold tracking-wide">दुनिया का सबसे सस्ता सामान यहाँ पर मिलता है • सबसे अधिक डिस्काउंट • 100% सुरक्षित डिलीवरी</span>
          </span>
          <span className="text-amber-300 font-bold">•</span>
          <span className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/25 text-amber-200 font-extrabold text-[9px] sm:text-[10px] border border-amber-300/30">
              🔥 FLAT 80% OFF
            </span>
            <span className="font-semibold tracking-wide">दुनिया का सबसे सस्ता सामान यहाँ पर मिलता है • सबसे अधिक डिस्काउंट • 100% सुरक्षित डिलीवरी</span>
          </span>
          <span className="text-amber-300 font-bold">•</span>
          <span className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/25 text-amber-200 font-extrabold text-[9px] sm:text-[10px] border border-amber-300/30">
              🔥 MEGA SALE
            </span>
            <span className="font-semibold tracking-wide">दुनिया का सबसे सस्ता सामान यहाँ पर मिलता है • सबसे अधिक डिस्काउंट • 100% सुरक्षित डिलीवरी</span>
          </span>
          <span className="text-amber-300 font-bold">•</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-18 gap-2">
          
          {/* Left: Brand Logo & Navigation */}
          <div className="flex items-center gap-3 sm:gap-6 lg:gap-10 shrink-0">
            <button
              id="brand-logo-btn"
              onClick={() => setActiveTab('shop')}
              className="flex items-center gap-2 sm:gap-2.5 group text-left cursor-pointer focus:outline-none"
            >
              {/* Premium My Shop Vector/SVG Logo */}
              <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-tr from-orange-600 via-amber-500 to-yellow-400 p-[1.5px] sm:p-[2px] shadow-lg shadow-orange-950/40 group-hover:scale-105 transition-transform shrink-0">
                <div className="w-full h-full bg-[#12161f] rounded-[7px] sm:rounded-[10px] flex items-center justify-center relative overflow-hidden">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="url(#header-logo-grad)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 6H21" stroke="url(#header-logo-grad)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    <defs>
                      <linearGradient id="header-logo-grad" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#ea580c" />
                        <stop offset="0.5" stopColor="#f59e0b" />
                        <stop offset="1" stopColor="#fbbf24" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></div>
                </div>
              </div>

              {/* Brand Typography */}
              <div className="flex flex-col">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-white font-['Outfit'] group-hover:text-orange-400 transition-colors whitespace-nowrap">
                    My Shop
                  </span>
                  <span className="px-1 sm:px-1.5 py-0.2 sm:py-0.5 rounded bg-orange-500/20 border border-orange-500/30 text-[9px] sm:text-[10px] font-bold text-orange-400 whitespace-nowrap">
                    माय शॉप
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium hidden sm:block tracking-wide">
                  सबसे सस्ता, सबसे अधिक डिस्काउंट
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {(['shop', 'oneplus-15r', 'orders', 'solutions', 'prompts', 'support', 'about'] as ActiveTab[]).map((tab) => {
                let label = tab.charAt(0).toUpperCase() + tab.slice(1);
                if (tab === 'oneplus-15r') label = 'OnePlus 15R';
                if (tab === 'orders') label = 'Orders & Cart';
                if (tab === 'prompts') label = 'AI Prompt Studio';
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    id={`nav-${tab}-btn`}
                    onClick={() => {
                      setActiveTab(tab);
                      if (tab === 'shop' || tab === 'oneplus-15r') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className={`relative px-3 py-2 text-xs lg:text-sm font-medium transition-all rounded-md cursor-pointer flex items-center gap-1.5 ${
                      isActive 
                        ? 'text-orange-400 font-bold' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                    }`}
                  >
                    <span>{label}</span>
                    {tab === 'oneplus-15r' && (
                      <span className="px-1.5 py-0.2 rounded-full bg-red-600/90 text-white text-[9px] font-extrabold shadow-sm animate-pulse">
                        80% OFF
                      </span>
                    )}
                    {tab === 'orders' && cartCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full bg-orange-600 text-white text-[10px] font-extrabold shadow-sm">
                        {cartCount}
                      </span>
                    )}
                    {tab === 'prompts' && (
                      <span className="px-1.5 py-0.2 rounded-full bg-orange-600/30 border border-orange-500/40 text-orange-400 text-[9px] font-extrabold">
                        NEW
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-orange-500 rounded-full"></span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Search, Account, Cart */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            
            {/* Desktop Search Bar (Hidden on Mobile, replaced with Mobile Search Toggle) */}
            <div className="relative hidden sm:block">
              <div className="flex items-center bg-slate-800/90 border border-slate-700/80 rounded-full px-3.5 py-1.5 w-44 md:w-60 lg:w-72 focus-within:border-orange-500/80 focus-within:ring-1 focus-within:ring-orange-500/40 transition-all">
                <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
                <input
                  id="header-search-input"
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search 500+ items (80% Off)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm text-slate-100 placeholder-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-slate-400 hover:text-white p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Desktop Search Dropdown Results */}
              {searchQuery.trim() !== '' && (
                <div className="absolute top-full right-0 mt-2 w-80 sm:w-96 bg-[#151b26] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in">
                  <div className="p-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span>Search results for "{searchQuery}"</span>
                    <span>{filteredSearchResults.length} found</span>
                  </div>
                  
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-800">
                    {filteredSearchResults.length > 0 ? (
                      filteredSearchResults.map((prod) => (
                        <button
                          key={prod.id}
                          id={`search-result-${prod.id}`}
                          onClick={() => {
                            onOpenProduct(prod);
                            setSearchQuery('');
                          }}
                          className="w-full p-3 flex items-center gap-3 hover:bg-slate-800/60 transition-colors text-left group cursor-pointer"
                        >
                          <img 
                            src={prod.image} 
                            alt={prod.name} 
                            className="w-12 h-12 rounded-lg object-cover bg-slate-900 shrink-0" 
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-white group-hover:text-orange-400 transition-colors truncate">
                              {prod.name}
                            </h4>
                            <p className="text-[11px] text-slate-400 truncate">
                              {prod.shortDesc}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs font-extrabold text-orange-400">
                                ₹{prod.price.toLocaleString('en-IN')}
                              </span>
                              {prod.originalPrice && (
                                <span className="text-[10px] text-slate-500 line-through">
                                  ₹{prod.originalPrice.toLocaleString('en-IN')}
                                </span>
                              )}
                              <span className="text-[9px] px-1 rounded bg-red-500/20 text-red-400 font-bold">
                                80% OFF
                              </span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-orange-400 transition-colors" />
                        </button>
                      ))
                    ) : (
                      <div className="p-6 text-center text-sm text-slate-400">
                        No products found for "{searchQuery}"
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Search Icon Trigger */}
            <button
              id="mobile-search-toggle-btn"
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className="sm:hidden p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white border border-slate-700 active:scale-95 transition-all cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              title="Search products"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Account Icon / Button */}
            <button
              id="account-btn"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-full text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent hover:border-slate-700/80 transition-colors cursor-pointer min-w-[40px] min-h-[40px] justify-center"
            >
              <div className="w-7 h-7 sm:w-7 sm:h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 border border-slate-700">
                <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs text-slate-400 font-medium leading-none">
                  {isLoggedIn ? 'Hello,' : 'Account'}
                </span>
                <span className="text-xs font-semibold text-white leading-tight">
                  {isLoggedIn ? (userName || 'Member') : 'Sign In / Register'}
                </span>
              </div>
            </button>

            {/* Shopping Cart Button with prominent touch target and badge */}
            <button
              id="cart-drawer-trigger-btn"
              onClick={onOpenCart}
              className="relative flex items-center justify-center p-2 sm:px-3 sm:py-2 rounded-full bg-slate-800 hover:bg-slate-700/90 text-white border border-slate-700 transition-all cursor-pointer group min-w-[40px] min-h-[40px] active:scale-95"
              title="View Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-slate-200 group-hover:text-orange-400 transition-colors" />
              
              {/* Highlighted item count badge */}
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] sm:min-w-[20px] h-4.5 sm:h-5 px-1 rounded-full bg-orange-600 text-white text-[10px] sm:text-xs font-extrabold shadow-md shadow-orange-950/50">
                {cartCount}
              </span>
            </button>
          </div>

        </div>

        {/* Mobile Search Input Overlay (Expands when clicked on mobile) */}
        {isMobileSearchOpen && (
          <div className="sm:hidden py-2 px-1 border-t border-slate-800 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex items-center bg-slate-800 border border-orange-500/70 rounded-xl px-3 py-2 w-full">
              <Search className="w-4 h-4 text-orange-400 shrink-0 mr-2" />
              <input
                ref={mobileSearchInputRef}
                type="text"
                placeholder="Search 500+ phones, laptops, PCs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-slate-400 hover:text-white p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile Dropdown Search Results */}
            {searchQuery.trim() !== '' && (
              <div className="mt-2 bg-[#151b26] border border-slate-700 rounded-xl shadow-2xl overflow-hidden max-h-72 overflow-y-auto divide-y divide-slate-800">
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
                        <p className="text-[10px] text-orange-400 font-extrabold">₹{prod.price.toLocaleString('en-IN')}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400">No products found</div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mobile Horizontal Navigation Tabs Bar */}
        <div className="flex md:hidden items-center gap-1.5 py-1.5 overflow-x-auto no-scrollbar border-t border-slate-800/80">
          {(['shop', 'oneplus-15r', 'orders', 'solutions', 'prompts', 'support', 'about'] as ActiveTab[]).map((tab) => {
            let label = tab.charAt(0).toUpperCase() + tab.slice(1);
            if (tab === 'oneplus-15r') label = '🔥 OnePlus 15R (80% Off)';
            if (tab === 'orders') label = 'Orders & Cart';
            if (tab === 'prompts') label = 'AI Prompts';
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                id={`mobile-nav-${tab}-btn`}
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === 'shop' || tab === 'oneplus-15r') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={`px-3 py-1 text-[11px] font-medium rounded-full shrink-0 transition-colors cursor-pointer ${
                  isActive 
                    ? 'bg-orange-600 text-white font-bold' 
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {label}
                {tab === 'orders' && cartCount > 0 && ` (${cartCount})`}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
