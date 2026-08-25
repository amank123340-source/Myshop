import React, { useState } from 'react';
import { 
  Package, 
  ShoppingBag, 
  Zap, 
  Truck, 
  CheckCircle2, 
  Clock, 
  CreditCard, 
  QrCode, 
  ArrowRight, 
  Trash2, 
  Plus, 
  Minus, 
  ShieldCheck, 
  AlertCircle, 
  RefreshCw,
  FileText,
  Sparkles,
  ChevronRight,
  Printer,
  Share2
} from 'lucide-react';
import { CartItem, Product, PlacedOrder } from '../types';
import { DeliverySlipModal } from './DeliverySlipModal';

interface OrdersViewProps {
  cartItems: CartItem[];
  placedOrders: PlacedOrder[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  onShopClick: () => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  cartItems,
  placedOrders,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onShopClick
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'cart_and_pay' | 'my_orders'>(
    cartItems.length === 0 && placedOrders.length > 0 ? 'my_orders' : 'cart_and_pay'
  );
  const [selectedUpiApp, setSelectedUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | 'qr'>('gpay');
  const [selectedSlipOrder, setSelectedSlipOrder] = useState<PlacedOrder | null>(null);

  const cartTotalAmount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const originalTotalAmount = cartItems.reduce(
    (sum, item) => sum + (item.product.originalPrice || item.product.price * 5) * item.quantity,
    0
  );
  const totalSavings = originalTotalAmount - cartTotalAmount;

  return (
    <div className="bg-[#12161f] text-white min-h-[80vh] py-8 lg:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header / Daily Work & Order Status Bar */}
        <div className="bg-[#18202d] rounded-2xl border border-slate-700/90 p-5 sm:p-6 mb-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-orange-400 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Orders & Cart Management Hub</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white">
                आर्डर स्थिति एवं एक्टिव कार्ट विवरण
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                यहाँ आपके कार्ट का सारा सामान, तुरंत UPI पेमेंट का विकल्प और पिछले सभी आर्डर की ट्रैकिंग उपलब्ध है।
              </p>
            </div>

            {/* Quick Summary Chips */}
            <div className="flex items-center gap-3">
              <div className="bg-slate-900/90 px-4 py-2.5 rounded-xl border border-slate-700 text-center">
                <span className="text-[11px] text-slate-400 font-medium block">कार्ट में कुल सामान</span>
                <span className="text-lg font-black text-orange-400 font-['Outfit']">
                  {cartTotalCount} {cartTotalCount === 1 ? 'Item' : 'Items'}
                </span>
              </div>
              <div className="bg-slate-900/90 px-4 py-2.5 rounded-xl border border-slate-700 text-center">
                <span className="text-[11px] text-slate-400 font-medium block">कुल देय राशि</span>
                <span className="text-lg font-black text-emerald-400 font-['Outfit']">
                  ₹{cartTotalAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Sub Navigation Switcher */}
          <div className="flex items-center gap-2 mt-5 pt-3.5 border-t border-slate-700/80">
            <button
              id="orders-tab-cart-and-pay-btn"
              onClick={() => setActiveSubTab('cart_and_pay')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                activeSubTab === 'cart_and_pay'
                  ? 'bg-slate-900 text-orange-400 border border-orange-500/30 shadow-sm'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>एक्टिव कार्ट एवं UPI पेमेंट ({cartTotalCount})</span>
            </button>

            <button
              id="orders-tab-placed-orders-btn"
              onClick={() => setActiveSubTab('my_orders')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                activeSubTab === 'my_orders'
                  ? 'bg-slate-900 text-orange-400 border border-orange-500/30 shadow-sm'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              <span>मेरे आर्डर / ट्रैक करें ({placedOrders.length})</span>
            </button>
          </div>
        </div>

        {/* Section 1: Active Cart & Direct UPI Pay Details */}
        {activeSubTab === 'cart_and_pay' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left 7 Cols: Detailed Cart Items List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-['Outfit'] text-white flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-orange-400" />
                  <span>कार्ट में मौजूद सामान की सूची ({cartTotalCount} आइटम)</span>
                </h2>
                {cartItems.length > 0 && (
                  <span className="text-xs text-emerald-400 font-bold bg-emerald-950/50 px-2.5 py-1 rounded-lg border border-emerald-800/50">
                    Flat 80% Discount Applied
                  </span>
                )}
              </div>

              {cartItems.length === 0 ? (
                <div className="bg-[#18202d] rounded-2xl border border-slate-700 p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">आपका कार्ट अभी खाली है</h3>
                  <p className="text-xs text-slate-400 mb-6">
                    शॉपिंग शुरू करें और प्रीमियम इलेक्ट्रॉनिक्स पर 80% छूट का लाभ उठाएं।
                  </p>
                  <button
                    id="orders-empty-cart-shop-now-btn"
                    onClick={onShopClick}
                    className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all inline-flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <span>प्रोडक्ट्स देखें (Shop Products)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-[#18202d] rounded-2xl border border-slate-700/90 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-xl bg-slate-900 border border-slate-700 shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-white font-['Outfit'] truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-xs text-slate-400 truncate mt-0.5">
                            {item.product.shortDesc}
                          </p>
                          {item.selectedColor && (
                            <span className="text-[11px] text-orange-400 font-medium">
                              Color: {item.selectedColor}
                            </span>
                          )}
                          <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-sm font-extrabold text-white">
                              ₹{item.product.price.toLocaleString('en-IN')}
                            </span>
                            {item.product.originalPrice && (
                              <span className="text-xs text-slate-500 line-through">
                                ₹{item.product.originalPrice.toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Controls & Remove */}
                      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-800">
                        <div className="flex items-center border border-slate-700 rounded-xl bg-slate-900 p-1">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
                            title="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
                            title="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-black text-white font-['Outfit'] min-w-[70px] text-right">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>

                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Add more items link */}
                  <div className="text-right pt-2">
                    <button
                      onClick={onShopClick}
                      className="text-xs font-bold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>और सामान जोड़ें (Add More Items)</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right 5 Cols: UPI Payment Dashboard & Summary */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#18202d] rounded-2xl border border-slate-700/90 p-5 sm:p-6 shadow-xl">
                <h3 className="text-base font-bold text-white font-['Outfit'] mb-4 flex items-center justify-between">
                  <span>पेमेंट व बिल सारांश (Payment Summary)</span>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                    UPI READY
                  </span>
                </h3>

                {/* Price Breakdown */}
                <div className="space-y-2.5 text-xs text-slate-300 pb-4 border-b border-slate-700">
                  <div className="flex justify-between">
                    <span>कुल मूल्य (Original Price):</span>
                    <span className="line-through text-slate-500">₹{originalTotalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>डिस्काउंट (Flat 80% Off):</span>
                    <span>- ₹{totalSavings.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>एक्सप्रेस डिलीवरी शुल्क:</span>
                    <span className="text-emerald-400 font-bold">FREE (₹0)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18% Included):</span>
                    <span>₹0 (Included)</span>
                  </div>
                </div>

                {/* Final Total */}
                <div className="flex items-baseline justify-between py-4 border-b border-slate-700">
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">अंतिम कुल देय राशि</span>
                    <span className="text-2xl font-black text-white font-['Outfit']">
                      ₹{cartTotalAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className="text-xs text-emerald-400 font-bold bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-700/60">
                    बचत: ₹{totalSavings.toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Instant UPI Payment Selection Options */}
                <div className="mt-4 pt-2">
                  <p className="text-xs font-bold text-slate-300 mb-2.5 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                    <span>UPI डायरेक्ट पेमेंट विकल्प चुनें:</span>
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <button
                      onClick={() => {
                        const uri = `gpay://upi/pay?pa=kmr660935@oksbi&pn=Mr%20aman&am=${cartTotalAmount}&cu=INR&tn=Quantum%20Order`;
                        window.location.href = uri;
                        setTimeout(() => onProceedToCheckout(), 500);
                      }}
                      className="p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer bg-slate-900 border-sky-500/60 text-sky-400 hover:bg-slate-800 shadow-sm"
                    >
                      <span>Google Pay खोलें</span>
                    </button>

                    <button
                      onClick={() => {
                        const uri = `phonepe://pay?pa=kmr660935@oksbi&pn=Mr%20aman&am=${cartTotalAmount}&cu=INR&tn=Quantum%20Order`;
                        window.location.href = uri;
                        setTimeout(() => onProceedToCheckout(), 500);
                      }}
                      className="p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer bg-slate-900 border-purple-500/60 text-purple-400 hover:bg-slate-800 shadow-sm"
                    >
                      <span>PhonePe खोलें</span>
                    </button>

                    <button
                      onClick={() => {
                        const uri = `paytmmp://pay?pa=kmr660935@oksbi&pn=Mr%20aman&am=${cartTotalAmount}&cu=INR&tn=Quantum%20Order`;
                        window.location.href = uri;
                        setTimeout(() => onProceedToCheckout(), 500);
                      }}
                      className="p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer bg-slate-900 border-blue-500/60 text-blue-400 hover:bg-slate-800 shadow-sm"
                    >
                      <span>Paytm खोलें</span>
                    </button>

                    <button
                      onClick={onProceedToCheckout}
                      className="p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer bg-slate-900 border-amber-500/60 text-amber-400 hover:bg-slate-800 shadow-sm"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>QR कोड स्कैन</span>
                    </button>
                  </div>

                  {/* Instant Proceed & Pay Button */}
                  <button
                    id="orders-direct-proceed-pay-btn"
                    onClick={onProceedToCheckout}
                    disabled={cartItems.length === 0}
                    className={`w-full py-3.5 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer ${
                      cartItems.length === 0
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                        : 'bg-gradient-to-r from-orange-600 via-amber-600 to-orange-600 hover:from-orange-500 hover:to-amber-500 text-white shadow-orange-950/60 active:scale-98'
                    }`}
                  >
                    <Zap className="w-4 h-4 fill-white" />
                    <span>अभी तुरंत UPI से पे करें • ₹{cartTotalAmount.toLocaleString('en-IN')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-slate-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>100% सुरक्षित UPI एवं बैंक एन्क्रिप्टेड चेकआउट</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Section 2: Placed Orders Tracking */}
        {activeSubTab === 'my_orders' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold font-['Outfit'] text-white flex items-center gap-2">
                <Truck className="w-5 h-5 text-orange-400" />
                <span>हाल ही में किए गए आर्डर एवं लाइव स्टेटस</span>
              </h2>
              <span className="text-xs text-slate-400">
                Tracking Updated Just Now
              </span>
            </div>

            <div className="space-y-4">
              {placedOrders.length === 0 ? (
                <div className="bg-[#18202d] rounded-2xl border border-slate-700/90 p-8 text-center space-y-3">
                  <Package className="w-12 h-12 text-slate-500 mx-auto" />
                  <h3 className="text-base font-bold text-white">अभी तक कोई आर्डर नहीं किया गया है</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    शॉपिंग शुरू करें और स्पेशल 80% छूट के साथ तुरंत Google Pay या PhonePe से आर्डर प्लेस करें।
                  </p>
                  <button
                    onClick={onShopClick}
                    className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs cursor-pointer shadow-lg inline-flex items-center gap-1.5"
                  >
                    <span>शॉपिंग कैटलॉग देखें</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                placedOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-[#18202d] rounded-2xl border border-slate-700/90 p-5 sm:p-6 shadow-xl"
                  >
                    {/* Order Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-700 gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-slate-400">Order ID:</span>
                          <span className="text-sm font-bold text-white font-mono">{order.id}</span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-600/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                            {order.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">Placed on: {order.date}</p>
                        {order.utrNumber && (
                          <p className="text-[11px] text-emerald-400 font-mono mt-0.5 flex items-center gap-1">
                            <span>UPI UTR:</span>
                            <span className="font-bold bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-500/30">{order.utrNumber}</span>
                          </p>
                        )}
                        {order.customerAddress && (
                          <p className="text-[11px] text-slate-500 truncate max-w-md mt-0.5">
                            📍 {order.customerAddress}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-left sm:text-right">
                          <span className="text-xs text-slate-400 block">भुगतान विधि</span>
                          <span className="text-xs font-bold text-emerald-400">{order.paymentMethod}</span>
                        </div>
                        <span className="text-base font-black text-white font-['Outfit']">
                          ₹{order.total.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="py-4 space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3.5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 object-cover rounded-xl bg-slate-900 border border-slate-700 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-sm font-bold text-white truncate">{item.name}</h5>
                            <p className="text-xs text-slate-400">Quantity: {item.quantity}</p>
                          </div>
                          <span className="text-sm font-bold text-white">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Live Tracking Progress Bar */}
                    <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 mt-2">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Tracking: {order.trackingNumber}</span>
                        </div>
                        <span className="text-slate-300 font-medium">{order.estimatedDelivery}</span>
                      </div>

                      {/* Step indicator */}
                      <div className="grid grid-cols-4 gap-1 pt-2">
                        <div className="h-1.5 rounded-full bg-emerald-500" title="Order Confirmed" />
                        <div className={`h-1.5 rounded-full ${order.status !== 'Confirmed' ? 'bg-emerald-500' : 'bg-emerald-500/50'}`} title="Packed" />
                        <div className={`h-1.5 rounded-full ${order.status === 'Dispatched' || order.status === 'Out for Delivery' || order.status === 'Delivered' ? 'bg-emerald-500' : 'bg-slate-700'}`} title="Dispatched" />
                        <div className={`h-1.5 rounded-full ${order.status === 'Delivered' ? 'bg-emerald-500' : 'bg-slate-700'}`} title="Delivered" />
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400 mt-1.5 font-medium">
                        <span className="text-emerald-400 font-bold">Confirmed</span>
                        <span>Packed</span>
                        <span className="text-orange-400">Dispatched</span>
                        <span>Delivered</span>
                      </div>
                    </div>

                    {/* Customer Actions */}
                    <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedSlipOrder(order)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-slate-700 cursor-pointer transition-all active:scale-95"
                      >
                        <Printer className="w-3.5 h-3.5 text-orange-400" />
                        <span>रसीद / इनवॉइस प्रिंट करें</span>
                      </button>
                    </div>

                  </div>
                ))
              )}
            </div>

          </div>
        )}

      </div>

      {/* Customer Delivery Slip Modal */}
      {selectedSlipOrder && (
        <DeliverySlipModal
          order={selectedSlipOrder}
          isOpen={selectedSlipOrder !== null}
          onClose={() => setSelectedSlipOrder(null)}
        />
      )}
    </div>
  );
};
