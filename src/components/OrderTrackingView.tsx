import React, { useState, useEffect } from 'react';
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Printer,
  Share2,
  Download,
  AlertCircle,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Building2,
  Calendar,
  FileText,
  CreditCard,
  Copy,
  Check,
  Navigation
} from 'lucide-react';
import { PlacedOrder } from '../types';
import { DeliverySlipModal } from './DeliverySlipModal';
import { safeCopy } from '../utils/storage';

interface OrderTrackingViewProps {
  orders: PlacedOrder[];
  onNavigateToShop: () => void;
  initialSearchQuery?: string;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  orders,
  onNavigateToShop,
  initialSearchQuery = ''
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedOrder, setSelectedOrder] = useState<PlacedOrder | null>(null);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // If initial query provided or placed orders exist, auto-select if matching
  useEffect(() => {
    if (orders.length > 0 && !selectedOrder) {
      if (initialSearchQuery) {
        const found = orders.find(o => 
          o.id.toLowerCase().includes(initialSearchQuery.toLowerCase()) ||
          (o.customerPhone && o.customerPhone.includes(initialSearchQuery))
        );
        if (found) setSelectedOrder(found);
        else setSelectedOrder(orders[0]);
      } else {
        setSelectedOrder(orders[0]);
      }
    }
  }, [orders, initialSearchQuery]);

  const handleCopy = async (text: string, label: string) => {
    const success = await safeCopy(text);
    if (success) {
      setCopiedText(label);
      setTimeout(() => setCopiedText(null), 2000);
    }
  };

  // Filtered list based on search query
  const searchResults = orders.filter(ord => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      ord.id.toLowerCase().includes(q) ||
      (ord.customerPhone || '').includes(q) ||
      (ord.customerName || '').toLowerCase().includes(q) ||
      (ord.trackingNumber || '').toLowerCase().includes(q)
    );
  });

  const getStatusStepIndex = (status: PlacedOrder['status']) => {
    switch (status) {
      case 'Confirmed': return 0;
      case 'Packed': return 1;
      case 'Dispatched': return 2;
      case 'Out for Delivery': return 2;
      case 'Delivered': return 3;
      default: return 0;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 font-['Outfit'] space-y-6 sm:space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#161d2b] to-slate-900 border border-orange-500/30 rounded-3xl p-5 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs font-bold mb-3">
            <Truck className="w-3.5 h-3.5" />
            <span>लाइव कूरियर ट्रैकिंग व डिजिटल रसीद (Live Order Tracking)</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            अपने पार्सल का लाइव स्टेटस ट्रैक करें
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            ऑर्डर आईडी या अपना 10-अंकों का मोबाइल नंबर दर्ज करें और रीयल-टाइम डिस्पैच, कूरियर ट्रैकिंग नंबर व टैक्स इनवॉइस देखें।
          </p>

          {/* Search Box */}
          <div className="mt-5 flex flex-col sm:flex-row items-stretch gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ऑर्डर ID (e.g. QTM-IND-884210) या मोबाइल नंबर दर्ज करें..."
                className="w-full pl-10 pr-4 py-3 bg-slate-900/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-orange-500 font-medium shadow-inner"
              />
            </div>
            <button
              onClick={() => {
                if (searchResults.length > 0) {
                  setSelectedOrder(searchResults[0]);
                }
              }}
              className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-orange-950/40 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>ट्रैक करें</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: Split Layout (Orders List / Selector + Live Tracking Detail Card) */}
      {orders.length === 0 ? (
        <div className="bg-[#151c28] border border-slate-800 rounded-3xl p-10 text-center text-slate-400 space-y-4">
          <Package className="w-14 h-14 mx-auto text-slate-600" />
          <h3 className="text-lg font-bold text-white">अभी तक कोई ऑर्डर नहीं मिला</h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            आपने अभी तक कोई सामान नहीं खरीदा है। हमारे 80% डिस्काउंट स्टोर पर जाएं और भारी छूट का लाभ उठाएं!
          </p>
          <button
            onClick={onNavigateToShop}
            className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-orange-950/40 transition-all cursor-pointer"
          >
            शॉपिंग शुरू करें →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Sidebar: Recent / Matching Orders */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>आपके ऑर्डर्स ({searchResults.length})</span>
              <span className="text-[11px] text-orange-400 lowercase">चुनने के लिए क्लिक करें</span>
            </h3>

            <div className="space-y-2.5 max-h-[550px] overflow-y-auto pr-1">
              {searchResults.length === 0 ? (
                <div className="p-4 bg-slate-900 rounded-2xl text-center text-xs text-slate-500 border border-slate-800">
                  "{searchQuery}" से मेल खाता कोई ऑर्डर नहीं मिला।
                </div>
              ) : (
                searchResults.map(ord => {
                  const isCurrent = selectedOrder?.id === ord.id;
                  return (
                    <button
                      key={ord.id}
                      onClick={() => setSelectedOrder(ord)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-slate-800/90 border-orange-500/60 shadow-lg shadow-orange-950/30'
                          : 'bg-[#151c28] border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-xs font-black text-white">{ord.id}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ord.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                          ord.status === 'Dispatched' ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30' :
                          'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}>
                          {ord.status}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 font-semibold truncate">
                        {ord.items[0]?.name || 'Electronics Product'} {ord.items.length > 1 ? `+${ord.items.length - 1} more` : ''}
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-800/80">
                        <span>₹{ord.total.toLocaleString('en-IN')}</span>
                        <span>{ord.date}</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Main: Comprehensive Live Tracking & Invoice Details */}
          {selectedOrder && (
            <div className="lg:col-span-8 space-y-5">
              
              {/* Active Order Banner Card */}
              <div className="bg-[#151c28] border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-6">
                
                {/* Top Info Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-lg sm:text-xl font-black text-white font-mono">{selectedOrder.id}</span>
                      <span className="text-xs text-slate-400">{selectedOrder.date}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      कूरियर ट्रैकिंग AWB: <strong className="text-sky-400 font-mono">{selectedOrder.trackingNumber}</strong> ({selectedOrder.courierPartner || 'Delhivery Express'})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsInvoiceModalOpen(true)}
                      className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-orange-950/30 transition-all cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>डिजिटल रसीद / इनवॉइस</span>
                    </button>

                    <button
                      onClick={() => handleCopy(`${window.location.origin}?track=${selectedOrder.id}`, 'share-link')}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 transition-all cursor-pointer"
                      title="ट्रैकिंग लिंक कॉपी करें"
                    >
                      {copiedText === 'share-link' ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* 4-Step Live Tracking Stepper Pipeline */}
                <div className="py-2">
                  <div className="relative">
                    {/* Background track line */}
                    <div className="absolute top-5 left-6 right-6 h-1 bg-slate-800 -z-0"></div>
                    {/* Active colored line */}
                    <div 
                      className="absolute top-5 left-6 h-1 bg-gradient-to-r from-orange-500 to-emerald-500 transition-all duration-500 -z-0"
                      style={{
                        width: `${(getStatusStepIndex(selectedOrder.status) / 3) * 100}%`
                      }}
                    ></div>

                    {/* Step Nodes */}
                    <div className="grid grid-cols-4 relative z-10 text-center">
                      
                      {/* Step 1: Placed */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all ${
                          getStatusStepIndex(selectedOrder.status) >= 0
                            ? 'bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-950/60'
                            : 'bg-slate-900 border-slate-700 text-slate-500'
                        }`}>
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-extrabold text-white mt-2">ऑर्डर कन्फर्म</span>
                        <span className="text-[10px] text-slate-400 mt-0.5">{selectedOrder.paymentMethod}</span>
                      </div>

                      {/* Step 2: Packed */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all ${
                          getStatusStepIndex(selectedOrder.status) >= 1
                            ? 'bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-950/60'
                            : 'bg-slate-900 border-slate-700 text-slate-500'
                        }`}>
                          <Package className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-extrabold text-white mt-2">पैकिंग पूर्ण</span>
                        <span className="text-[10px] text-slate-400 mt-0.5">QC पास</span>
                      </div>

                      {/* Step 3: Dispatched */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all ${
                          getStatusStepIndex(selectedOrder.status) >= 2
                            ? 'bg-orange-500 border-orange-400 text-white shadow-lg shadow-orange-950/60'
                            : 'bg-slate-900 border-slate-700 text-slate-500'
                        }`}>
                          <Truck className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-extrabold text-white mt-2">कूरियर ट्रांजिट</span>
                        <span className="text-[10px] text-sky-400 mt-0.5">{selectedOrder.courierPartner || 'Delhivery'}</span>
                      </div>

                      {/* Step 4: Delivered */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all ${
                          getStatusStepIndex(selectedOrder.status) >= 3
                            ? 'bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-950/60'
                            : 'bg-slate-900 border-slate-700 text-slate-500'
                        }`}>
                          <Check className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-extrabold text-white mt-2">सफल डिलीवरी</span>
                        <span className="text-[10px] text-emerald-400 mt-0.5">ETA: {selectedOrder.estimatedDelivery}</span>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Delivery & Customer Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                  
                  {/* Customer Address Details */}
                  <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <span>डिलीवरी पता (Shipping Address)</span>
                      <MapPin className="w-3.5 h-3.5 text-orange-400" />
                    </div>
                    <p className="font-extrabold text-white text-sm">
                      {selectedOrder.customerName || 'Customer'}
                    </p>
                    <p className="text-slate-300">
                      {selectedOrder.customerAddress}
                    </p>
                    <div className="flex items-center gap-3 pt-1 text-slate-400">
                      <span>📞 {selectedOrder.customerPhone || 'N/A'}</span>
                      <span>📮 पिन: {selectedOrder.customerZip || '110001'}</span>
                    </div>
                  </div>

                  {/* Seller & Dispatch Details */}
                  <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <span>विक्रेता व कूरियर पार्टनर (Seller)</span>
                      <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <p className="font-extrabold text-white text-sm">
                      {selectedOrder.items[0]?.sellerName || 'अमन इलेक्ट्रॉनिक्स डिजिटल हब'}
                    </p>
                    <p className="text-slate-400">
                      कूरियर ट्रैकिंग नंबर: <span className="font-mono text-sky-400 font-bold">{selectedOrder.trackingNumber}</span>
                    </p>
                    <div className="pt-1 flex items-center justify-between text-slate-400">
                      <span>अनुमानित डिलीवरी: <strong className="text-white">{selectedOrder.estimatedDelivery}</strong></span>
                      <span className="text-emerald-400 font-semibold">100% इंश्योर्ड पार्सल</span>
                    </div>
                  </div>

                </div>

                {/* Ordered Items List */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    पार्सल में शामिल सामान ({selectedOrder.items.length})
                  </h4>

                  <div className="space-y-2">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 rounded-lg object-cover border border-slate-700"
                          />
                          <div>
                            <p className="text-xs sm:text-sm font-bold text-white">{item.name}</p>
                            <p className="text-[11px] text-slate-400">
                              मात्रा: <span className="text-slate-200 font-mono">{item.quantity}</span> • यूनिट: ₹{item.price.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>

                        <span className="text-xs sm:text-sm font-mono font-black text-orange-400">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs sm:text-sm">
                    <span className="font-bold text-slate-300">कुल भुगतान (Paid in Full):</span>
                    <span className="font-mono font-black text-lg text-emerald-400">
                      ₹{selectedOrder.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>
      )}

      {/* Printable / Viewable Delivery Slip & Tax Invoice Modal */}
      {selectedOrder && (
        <DeliverySlipModal
          order={selectedOrder}
          isOpen={isInvoiceModalOpen}
          onClose={() => setIsInvoiceModalOpen(false)}
        />
      )}

    </div>
  );
};
