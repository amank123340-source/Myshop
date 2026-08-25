import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductGrid } from './components/ProductGrid';
import { PromotionsAndTestimonials } from './components/PromotionsAndTestimonials';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AuthModal } from './components/AuthModal';
import { SellerUploadModal } from './components/SellerUploadModal';
import { VendorPortalView } from './components/VendorPortalView';
import { SolutionsView } from './components/SolutionsView';
import { AboutView } from './components/AboutView';
import { SupportView } from './components/SupportView';
import { OrdersView } from './components/OrdersView';
import { ProductLandingPage } from './components/ProductLandingPage';
import { MasterAdminDashboard } from './components/MasterAdminDashboard';
import { AdminLoginModal } from './components/AdminLoginModal';
import { UserPermissionModal } from './components/UserPermissionModal';
import { ScreenShareModal } from './components/ScreenShareModal';
import { BrowserFrame } from './components/BrowserFrame';
import { MultiDeviceMockupSection } from './components/MultiDeviceMockupSection';
import { PRODUCTS, TESTIMONIALS, ONEPLUS_15R_PRODUCT } from './data/products';
import { Product, CartItem, ActiveTab, User, PlacedOrder } from './types';
import { CheckCircle2, ShoppingBag, Lock } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('shop');
  
  // Clean empty cart initialized - strictly prevents pre-loaded or inflated cart totals
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('quantum_cart_items');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    return [];
  });

  const [placedOrders, setPlacedOrders] = useState<PlacedOrder[]>(() => {
    try {
      const saved = localStorage.getItem('quantum_placed_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      // fallback
    }
    return [
      {
        id: 'QTM-IND-884210',
        date: 'आज, 11:30 AM',
        items: [
          {
            productId: ONEPLUS_15R_PRODUCT.id,
            name: ONEPLUS_15R_PRODUCT.name,
            quantity: 1,
            price: ONEPLUS_15R_PRODUCT.price,
            image: ONEPLUS_15R_PRODUCT.image,
            vendorId: 'VENDOR-8842',
            sellerName: 'अमन इलेक्ट्रॉनिक्स डिजिटल हब',
            sellerPhone: '+91 98765 43210',
            category: 'phones',
            selectedColor: 'Charcoal Black'
          }
        ],
        total: 4999,
        paymentMethod: 'UPI (GPay / UTR: 428190348210)',
        utrNumber: '428190348210',
        status: 'Confirmed',
        trackingNumber: 'DEL-EXP-7729104',
        estimatedDelivery: 'कल दोपहर 2:00 बजे तक (Express ₹0)',
        customerName: 'राहुल शर्मा (Rahul Sharma)',
        customerPhone: '+91 98112 34567',
        customerEmail: 'rahul.sharma88@gmail.com',
        customerAddress: 'फ्लैट 304, सनशाइन अपार्टमेंट्स, मेट्रो पिलर 142 के पास, कनाट प्लेस, नई दिल्ली - 110001',
        customerCity: 'नई दिल्ली',
        customerState: 'Delhi NCR',
        customerZip: '110001',
        customerGps: '28.6315, 77.2167',
        vendorIds: ['VENDOR-8842']
      },
      {
        id: 'QTM-IND-654921',
        date: 'कल, 04:15 PM',
        items: [
          {
            productId: 'prod-iphone-15-pro-max',
            name: 'Apple iPhone 15 Pro Max (Natural Titanium)',
            quantity: 1,
            price: 4000,
            image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85',
            vendorId: 'VENDOR-8842',
            sellerName: 'अमन इलेक्ट्रॉनिक्स डिजिटल हब',
            sellerPhone: '+91 98765 43210',
            category: 'phones',
            selectedColor: 'Natural Titanium'
          }
        ],
        total: 4000,
        paymentMethod: 'UPI (PhonePe / UTR: 994810237411)',
        utrNumber: '994810237411',
        status: 'Packed',
        trackingNumber: 'DEL-EXP-5539201',
        estimatedDelivery: '2 दिन में डिलीवरी (Express ₹0)',
        customerName: 'प्रिया वर्मा (Priya Verma)',
        customerPhone: '+91 97234 56789',
        customerEmail: 'priya.verma@outlook.com',
        customerAddress: 'मकान नं. 45-B, गली 4, नियर डीपीएस स्कूल, गोमती नगर, लखनऊ, उत्तर प्रदेश - 226010',
        customerCity: 'लखनऊ',
        customerState: 'Uttar Pradesh',
        customerZip: '226010',
        customerGps: '26.8467, 80.9462',
        vendorIds: ['VENDOR-8842']
      }
    ];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSellerUploadOpen, setIsSellerUploadOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('quantum_master_admin_auth') === 'true';
    } catch (e) {
      return false;
    }
  });
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [isScreenActive, setIsScreenActive] = useState(false);
  const [isScreenShareModalOpen, setIsScreenShareModalOpen] = useState(false);
  const [isPermissionModalOpen, setIsPermissionModalOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('quantum_user_permissions');
      if (!saved) return true; // Prompt on first visit
      const parsed = JSON.parse(saved);
      return !parsed?.decided;
    } catch (e) {
      return false;
    }
  });

  // Persistent Store Products with vendor uploads
  const [storeProducts, setStoreProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('quantum_store_products');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      // fallback
    }
    return PRODUCTS;
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    try {
      const saved = localStorage.getItem('quantum_current_user');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    return {
      name: '',
      email: '',
      isLoggedIn: false
    };
  });

  // Sync products state and localStorage
  const updateStoreProducts = (newProducts: Product[]) => {
    setStoreProducts(newProducts);
    try {
      localStorage.setItem('quantum_store_products', JSON.stringify(newProducts));
    } catch (e) {
      // fallback
    }
  };

  // Sync cart items to localStorage safely
  const updateCartState = (newItems: CartItem[]) => {
    setCartItems(newItems);
    try {
      localStorage.setItem('quantum_cart_items', JSON.stringify(newItems));
    } catch (e) {
      // safe fallback
    }
  };

  // =========================================================================
  // BROWSER HISTORY STACK & CHAIN PRODUCT NAVIGATION (नेस्टेड प्रोडक्ट ब्राउज़िंग)
  // =========================================================================
  const handleOpenProduct = (product: Product, pushHistory = true) => {
    if (product.id === ONEPLUS_15R_PRODUCT.id) {
      if (pushHistory) {
        window.history.pushState({ type: 'product', productId: product.id, tab: 'oneplus-15r' }, '');
      }
      setSelectedProduct(null);
      setActiveTab('oneplus-15r');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (pushHistory) {
      window.history.pushState({ type: 'product', productId: product.id, tab: activeTab }, '');
    }
    setSelectedProduct(product);
  };

  const handleCloseProduct = (popHistory = false) => {
    if (popHistory && window.history.state?.type === 'product') {
      window.history.back();
    } else {
      setSelectedProduct(null);
    }
  };

  const handleGoBack = () => {
    if (window.history.state && (window.history.state.type === 'product' || window.history.state.type === 'tab')) {
      window.history.back();
    } else if (selectedProduct) {
      setSelectedProduct(null);
    } else if (activeTab !== 'shop') {
      setActiveTab('shop');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Browser physical back button & gesture listener (popstate)
  useEffect(() => {
    // Initialize history state on load if not present
    if (!window.history.state) {
      window.history.replaceState({ type: 'home', tab: 'shop' }, '');
    }

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state;
      if (!state || state.type === 'home' || (!state.productId && state.tab === 'shop')) {
        setSelectedProduct(null);
        setActiveTab('shop');
      } else if (state.type === 'product' && state.productId) {
        const found = storeProducts.find(p => p.id === state.productId) 
          || PRODUCTS.find(p => p.id === state.productId)
          || (state.productId === ONEPLUS_15R_PRODUCT.id ? ONEPLUS_15R_PRODUCT : null);
        
        if (found) {
          if (found.id === ONEPLUS_15R_PRODUCT.id || state.tab === 'oneplus-15r') {
            setSelectedProduct(null);
            setActiveTab('oneplus-15r');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            setSelectedProduct(found);
            if (activeTab === 'oneplus-15r') {
              setActiveTab('shop');
            }
          }
        }
      } else if (state.type === 'tab' && state.tab) {
        setSelectedProduct(null);
        setActiveTab(state.tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [storeProducts, activeTab]);

  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast({ message: '', visible: false });
    }, 3200);
  };

  const handleAddToCart = (product: Product, quantity = 1, color?: string) => {
    const qty = Math.max(1, quantity);
    const existing = cartItems.find(item => item.product.id === product.id);
    let updated: CartItem[];
    if (existing) {
      updated = cartItems.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + qty }
          : item
      );
    } else {
      updated = [...cartItems, { product, quantity: qty, selectedColor: color || product.colors[0]?.name || '' }];
    }
    updateCartState(updated);
    showToast(`Added "${product.name}" to cart (₹${product.price.toLocaleString('en-IN')})`);
  };

  // STRICT SINGLE-SOURCE BUY NOW: Directly targets ONLY the clicked product at exact selling price
  const handleBuyNow = (product: Product, quantity = 1, color?: string) => {
    const qty = Math.max(1, quantity);
    const singleBuyItem: CartItem = {
      product,
      quantity: qty,
      selectedColor: color || product.colors[0]?.name || ''
    };
    
    // Clear any conflicting session coupons or previous multiple items
    setAppliedCoupon('');
    setDiscountPercentage(0);
    updateCartState([singleBuyItem]);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    const updated = cartItems.map(item => (item.product.id === productId ? { ...item, quantity } : item));
    updateCartState(updated);
  };

  const handleRemoveItem = (productId: string) => {
    const item = cartItems.find(i => i.product.id === productId);
    const updated = cartItems.filter(i => i.product.id !== productId);
    updateCartState(updated);
    if (item) {
      showToast(`Removed "${item.product.name}" from cart`);
    }
  };

  const handleApplyCoupon = (code: string) => {
    const normalized = code.toUpperCase().trim();
    if (normalized === 'APEX80') {
      setAppliedCoupon('APEX80');
      setDiscountPercentage(20);
      showToast('Special code APEX80 applied: Extra 20% off!');
      return true;
    }
    if (normalized === 'APEX20') {
      setAppliedCoupon('APEX20');
      setDiscountPercentage(20);
      showToast('Promo code APEX20 applied: 20% Extra Discount!');
      return true;
    }
    if (normalized === 'FREESHIP') {
      setAppliedCoupon('FREESHIP');
      setDiscountPercentage(0);
      showToast('Free Express Shipping unlocked! (₹0 Delivery Fee)');
      return true;
    }
    return false;
  };

  const handleScrollToShop = () => {
    setActiveTab('shop');
    setTimeout(() => {
      const el = document.getElementById('shop-catalog-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: PlacedOrder['status'], courierPartner?: string, trackingNo?: string) => {
    setPlacedOrders(prev => {
      const updated = prev.map(ord => {
        if (ord.id === orderId) {
          return {
            ...ord,
            status: newStatus,
            courierPartner: courierPartner || ord.courierPartner,
            trackingNumber: trackingNo || ord.trackingNumber,
            dispatchedAt: newStatus === 'Dispatched' ? new Date().toLocaleTimeString('en-IN') : ord.dispatchedAt
          };
        }
        return ord;
      });
      try {
        localStorage.setItem('quantum_placed_orders', JSON.stringify(updated));
      } catch (e) {
        // safeguard
      }
      return updated;
    });
    showToast(`ऑर्डर #${orderId} स्टेटस अपडेट: "${newStatus}"!`);
  };

  const handleOpenAdminPortal = () => {
    if (isAdminAuthenticated) {
      setActiveTab('master-admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    try {
      sessionStorage.setItem('quantum_master_admin_auth', 'true');
    } catch (e) {
      // session storage safe fallback
    }
    setIsAdminLoginOpen(false);
    setActiveTab('master-admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('🔓 मालिक मास्टर कंट्रोल कंसोल अनलॉक हो गया!');
  };

  const handleLogoutAdmin = () => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem('quantum_master_admin_auth');
    } catch (e) {
      // safe fallback
    }
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('मास्टर एडमिन से सफलतापूर्वक लॉगआउट हुए.');
  };

  const handleUpdateOrderSettlement = (orderId: string | string[], settled: boolean, txnId?: string) => {
    const ids = Array.isArray(orderId) ? orderId : [orderId];
    setPlacedOrders(prev => {
      const updated = prev.map(ord => {
        if (ids.includes(ord.id)) {
          return {
            ...ord,
            payoutSettled: settled,
            settledAt: settled ? new Date().toLocaleString('hi-IN') : undefined,
            settlementTxnId: settled ? (txnId || `UPI-SETTLE-${Math.floor(100000000000 + Math.random() * 900000000000)}`) : undefined
          };
        }
        return ord;
      });
      try {
        localStorage.setItem('quantum_placed_orders', JSON.stringify(updated));
      } catch (e) {
        // safe fallback
      }
      return updated;
    });
    if (ids.length > 1) {
      showToast(settled ? `✅ ${ids.length} ऑर्डर्स का कुल भुगतान (Settled) सफलतापूर्वक चुकता मार्क कर दिया गया!` : `सेटलमेंट पूर्ववत किया गया.`);
    } else {
      showToast(settled ? `✅ ऑर्डर #${ids[0]} का भुगतान (Settled) मार्क कर दिया गया!` : `सेटलमेंट पूर्ववत किया गया.`);
    }
  };

  // STRICT SINGLE-SOURCE PRICE COMPUTATION
  const rawSubtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discountAmount = discountPercentage > 0 ? Math.round((rawSubtotal * discountPercentage) / 100) : 0;
  const subtotal = Math.max(0, rawSubtotal - discountAmount);
  const shipping = 0;
  const totalAmount = subtotal + shipping;

  return (
    <BrowserFrame>
      <div className="min-h-screen flex flex-col justify-between relative bg-[#090d16]">
        
        {/* Floating Toast Notification */}
        {toast.visible && (
          <div className="fixed bottom-4 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 max-w-md mx-auto z-50 flex items-center gap-2.5 sm:gap-3 bg-[#111827] border border-amber-500/80 text-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl shadow-2xl animate-in slide-in-from-bottom-5 duration-200">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <span className="text-xs sm:text-sm font-semibold truncate sm:whitespace-normal">{toast.message}</span>
          </div>
        )}

        {/* Global Navigation Header */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          cartCount={cartTotalCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenSellerUpload={() => setIsSellerUploadOpen(true)}
          onOpenProduct={(prod) => setSelectedProduct(prod)}
          onOpenAdminLogin={handleOpenAdminPortal}
          products={storeProducts}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          userName={currentUser.name}
          isLoggedIn={currentUser.isLoggedIn}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          isCameraActive={isCameraActive}
          isMicActive={isMicActive}
          isScreenActive={isScreenActive}
          onOpenScreenShare={() => setIsScreenShareModalOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {activeTab === 'shop' && (
            <>
              {/* Hero Section with Auto-Rotating Multi-Scene Slideshow */}
              <HeroSection
                onShopNowClick={handleScrollToShop}
                onSelectFeatured={(prod) => handleOpenProduct(prod)}
                featuredProduct={storeProducts[0]}
              />

              {/* Product Category Grid with All Realistic Products & 80% Discounts */}
              <ProductGrid
                products={storeProducts}
                onAddToCart={(prod) => handleAddToCart(prod, 1)}
                onBuyNow={(prod) => handleBuyNow(prod, 1)}
                onQuickView={(prod) => handleOpenProduct(prod)}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />

              {/* Lower Section */}
              <PromotionsAndTestimonials
                testimonials={TESTIMONIALS}
                onPromoClick={handleScrollToShop}
              />

              {/* Multi-Device Mockup Responsive Showcase */}
              <MultiDeviceMockupSection onShopClick={handleScrollToShop} />
            </>
          )}

          {activeTab === 'vendor-portal' && (
            <VendorPortalView
              storeProducts={storeProducts}
              placedOrders={placedOrders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onProductAdded={(newProd) => {
                const updated = [newProd, ...storeProducts];
                updateStoreProducts(updated);
                showToast(`🎉 "${newProd.name}" लाइव स्टोर में पब्लिश हो गया!`);
              }}
              onProductDeleted={(productId) => {
                const updated = storeProducts.filter(p => p.id !== productId);
                updateStoreProducts(updated);
                showToast(`सामान सफलतापूर्वक डिलीट कर दिया गया.`);
              }}
              onProductUpdated={(updatedProd) => {
                const updated = storeProducts.map(p => p.id === updatedProd.id ? updatedProd : p);
                updateStoreProducts(updated);
                showToast(`कीमत/विवरण अपडेट हो गया.`);
              }}
              onViewProductInStore={(prod) => {
                handleOpenProduct(prod);
                setActiveTab('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToShop={handleScrollToShop}
            />
          )}

          {activeTab === 'oneplus-15r' && (
            <ProductLandingPage
              product={ONEPLUS_15R_PRODUCT}
              onAddToCart={(prod, color) => handleAddToCart(prod, 1, color)}
              onBuyNow={(prod, color) => handleBuyNow(prod, 1, color)}
              onBackToShop={handleScrollToShop}
              onSelectProduct={handleOpenProduct}
              allProducts={storeProducts}
              onGoBack={handleGoBack}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView
              cartItems={cartItems}
              placedOrders={placedOrders}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onProceedToCheckout={() => {
                setIsCheckoutOpen(true);
              }}
              onShopClick={handleScrollToShop}
            />
          )}

          {activeTab === 'solutions' && (
            <SolutionsView onShopClick={handleScrollToShop} />
          )}

          {activeTab === 'support' && (
            <SupportView />
          )}

          {activeTab === 'about' && (
            <AboutView />
          )}

          {activeTab === 'master-admin' && (
            isAdminAuthenticated ? (
              <MasterAdminDashboard
                orders={placedOrders}
                products={storeProducts}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onUpdateOrderSettlement={handleUpdateOrderSettlement}
                onNavigateToShop={handleScrollToShop}
                onLogoutAdmin={handleLogoutAdmin}
              />
            ) : (
              <div className="max-w-md mx-auto my-16 px-6 py-10 bg-[#0e1422] border border-amber-500/40 rounded-3xl text-center space-y-4 shadow-2xl font-['Outfit']">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/30">
                  <Lock className="w-7 h-7" />
                </div>
                <h2 className="text-xl font-bold text-white">Owner Security Verification</h2>
                <p className="text-xs text-slate-400">यह पैनल केवल स्टोर मालिक के लिए प्राइवेट और पिन प्रोटेक्टेड है।</p>
                <button
                  onClick={() => setIsAdminLoginOpen(true)}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-lg shadow-amber-950/40 cursor-pointer active:scale-95 transition-all"
                >
                  मास्टर एडमिन लॉगिन (Verify PIN)
                </button>
              </div>
            )
          )}
        </main>

        {/* Global Footer */}
        <Footer 
          onNavigate={(tab) => {
            if (tab === 'master-admin') {
              handleOpenAdminPortal();
            } else {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }} 
          onOpenAdminLogin={handleOpenAdminPortal}
          onOpenPermissionsModal={() => setIsPermissionModalOpen(true)}
        />

        {/* Cart Drawer Slide-Over */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onProceedToCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
          appliedCoupon={appliedCoupon}
          onApplyCoupon={handleApplyCoupon}
          discountPercentage={discountPercentage}
        />

        {/* Product Quick View / Detail Modal with Continuous Browsing & Back Stack */}
        <ProductDetailModal
          product={selectedProduct}
          isOpen={selectedProduct !== null}
          onClose={() => handleCloseProduct(true)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onSelectProduct={handleOpenProduct}
          allProducts={storeProducts}
          onGoBack={handleGoBack}
        />

        {/* Checkout Modal */}
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          cartItems={cartItems}
          totalAmount={totalAmount}
          currentUser={currentUser}
          onSuccess={(newOrder) => {
            setPlacedOrders(prev => {
              const updated = [newOrder, ...prev];
              try {
                localStorage.setItem('quantum_placed_orders', JSON.stringify(updated));
              } catch (e) {
                // localstorage safeguard
              }
              return updated;
            });
            setCartItems([]);
            setAppliedCoupon('');
            setDiscountPercentage(0);
            setIsCartOpen(false);
            showToast(`Aapka order ${newOrder.id} successfully confirm ho gaya hai!`);
          }}
        />

        {/* Auth / Account Modal */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          currentUser={currentUser}
          onLogin={(user) => {
            setCurrentUser(user);
            showToast(`Welcome, ${user.name}!`);
          }}
          onLogout={() => {
            setCurrentUser({ name: '', email: '', isLoggedIn: false });
            showToast('Signed out of Quantum');
          }}
        />

        {/* Seller Product Upload Modal (MongoDB + Cloudinary Integration) */}
        <SellerUploadModal
          isOpen={isSellerUploadOpen}
          onClose={() => setIsSellerUploadOpen(false)}
          onProductAdded={(newProd) => {
            const updated = [newProd, ...storeProducts];
            updateStoreProducts(updated);
            showToast(`🎉 "${newProd.name}" स्टोर में सफलतापूर्वक लिस्ट हो गया!`);
            handleScrollToShop();
          }}
        />

        {/* Master Admin Security Login Modal */}
        <AdminLoginModal
          isOpen={isAdminLoginOpen}
          onClose={() => setIsAdminLoginOpen(false)}
          onSuccess={handleAdminLoginSuccess}
        />

        {/* User Permission & Consent Modal (Camera, Voice/Mic, Location) */}
        <UserPermissionModal
          isOpen={isPermissionModalOpen}
          onClose={() => setIsPermissionModalOpen(false)}
        />

        {/* Screen Share / DisplayMedia Modal */}
        <ScreenShareModal
          isOpen={isScreenShareModalOpen}
          onClose={() => setIsScreenShareModalOpen(false)}
          onScreenStateChange={(active) => setIsScreenActive(active)}
        />

      </div>
    </BrowserFrame>
  );
}
