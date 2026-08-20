import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductGrid } from './components/ProductGrid';
import { PromotionsAndTestimonials } from './components/PromotionsAndTestimonials';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AuthModal } from './components/AuthModal';
import { SolutionsView } from './components/SolutionsView';
import { AboutView } from './components/AboutView';
import { SupportView } from './components/SupportView';
import { OrdersView } from './components/OrdersView';
import { PromptStudioView } from './components/PromptStudioView';
import { ProductLandingPage } from './components/ProductLandingPage';
import { BrowserFrame } from './components/BrowserFrame';
import { MultiDeviceMockupSection } from './components/MultiDeviceMockupSection';
import { PRODUCTS, TESTIMONIALS, ONEPLUS_15R_PRODUCT } from './data/products';
import { Product, CartItem, ActiveTab, User, PlacedOrder } from './types';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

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
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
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

  // Sync cart items to localStorage safely
  const updateCartState = (newItems: CartItem[]) => {
    setCartItems(newItems);
    try {
      localStorage.setItem('quantum_cart_items', JSON.stringify(newItems));
    } catch (e) {
      // safe fallback
    }
  };

  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast({ message: '', visible: false });
    }, 2800);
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
      setDiscountPercentage(20); // Extra 20% on top of 80%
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

  // STRICT SINGLE-SOURCE PRICE COMPUTATION:
  // Base raw subtotal = Exact sum of (product.price * quantity)
  // No hidden GST, no inflated shipping, exact selling price guarantee
  const rawSubtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discountAmount = discountPercentage > 0 ? Math.round((rawSubtotal * discountPercentage) / 100) : 0;
  const subtotal = Math.max(0, rawSubtotal - discountAmount);
  // Free Express Shipping across all products - ₹0 Extra Fee
  const shipping = 0;
  const totalAmount = subtotal + shipping;


  return (
    <BrowserFrame>
      <div className="min-h-screen flex flex-col justify-between relative bg-[#12161f]">
        
        {/* Floating Toast Notification */}
        {toast.visible && (
          <div className="fixed bottom-4 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 max-w-md mx-auto z-50 flex items-center gap-2.5 sm:gap-3 bg-[#1e293b] border border-orange-500/80 text-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl shadow-2xl animate-in slide-in-from-bottom-5 duration-200">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 shrink-0" />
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
          onOpenProduct={(prod) => setSelectedProduct(prod)}
          products={PRODUCTS}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          userName={currentUser.name}
          isLoggedIn={currentUser.isLoggedIn}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {activeTab === 'shop' && (
            <>
              {/* Hero Section with Auto-Rotating Multi-Scene Slideshow (PC, Laptop, DSLR, Living Room) */}
              <HeroSection
                onShopNowClick={handleScrollToShop}
                onSelectFeatured={(prod) => setSelectedProduct(prod)}
                featuredProduct={PRODUCTS[0]}
              />

              {/* Product Category Grid with All Realistic Products & 80% Discounts */}
              <ProductGrid
                products={PRODUCTS}
                onAddToCart={(prod) => handleAddToCart(prod, 1)}
                onBuyNow={(prod) => handleBuyNow(prod, 1)}
                onQuickView={(prod) => {
                  if (prod.id === ONEPLUS_15R_PRODUCT.id) {
                    setActiveTab('oneplus-15r');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    setSelectedProduct(prod);
                  }
                }}
              />

              {/* Lower Section (Auto-Sliding Promotions Banner & Auto-Rotating Testimonials Carousel) */}
              <PromotionsAndTestimonials
                testimonials={TESTIMONIALS}
                onPromoClick={handleScrollToShop}
              />

              {/* Multi-Device Mockup Responsive Showcase */}
              <MultiDeviceMockupSection onShopClick={handleScrollToShop} />
            </>
          )}

          {activeTab === 'oneplus-15r' && (
            <ProductLandingPage
              product={ONEPLUS_15R_PRODUCT}
              onAddToCart={(prod, color) => handleAddToCart(prod, 1, color)}
              onBuyNow={(prod, color) => handleBuyNow(prod, 1, color)}
              onBackToShop={handleScrollToShop}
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

          {activeTab === 'prompts' && (
            <PromptStudioView onShopNow={handleScrollToShop} />
          )}

          {activeTab === 'support' && (
            <SupportView />
          )}

          {activeTab === 'about' && (
            <AboutView />
          )}
        </main>

        {/* Global Footer with Trust & Indian Payment Gateways */}
        <Footer onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />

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

        {/* Product Quick View / Detail Modal */}
        <ProductDetailModal
          product={selectedProduct}
          isOpen={selectedProduct !== null}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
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

      </div>
    </BrowserFrame>
  );
}
