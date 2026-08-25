import React, { useState, useRef, useEffect } from 'react';
import { 
  MoreVertical, 
  X, 
  BookOpen, 
  PlusCircle, 
  Truck, 
  CreditCard, 
  MessageCircle, 
  CheckCircle2, 
  Sparkles,
  Calendar,
  ShieldCheck,
  Store,
  Layers,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface VendorHelpCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  vendorShopName?: string;
}

type HelpSectionKey = 'getting_started' | 'how_to_list' | 'order_fulfillment' | 'payments_payouts';

export const VendorHelpCenterModal: React.FC<VendorHelpCenterModalProps> = ({
  isOpen,
  onClose,
  vendorShopName = 'विक्रेता'
}) => {
  const [activeSection, setActiveSection] = useState<HelpSectionKey>('payments_payouts');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  if (!isOpen) return null;

  const handleSelectSection = (key: HelpSectionKey) => {
    setActiveSection(key);
    setIsMenuOpen(false);
  };

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'getting_started':
        return '1. Getting Started (अकाउंट सेटअप)';
      case 'how_to_list':
        return '2. How to List (प्रोडक्ट अपलोड गाइड)';
      case 'order_fulfillment':
        return '3. Order Fulfillment (पैकिंग व डिलीवरी)';
      case 'payments_payouts':
        return '4. Payments & Payouts (कमाई व सोमवार सेटलमेंट)';
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
    >
      {/* Single Non-Sticky Scroll Container for the entire Modal */}
      <div 
        className="bg-[#0c1017] border border-slate-800/90 rounded-2xl w-full max-w-xl text-white shadow-2xl overflow-y-auto max-h-[88vh] text-left relative my-auto p-4 sm:p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* COMPACT NON-STICKY TOP HEADER */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800/70">
          
          {/* Left-Aligned Compact Title */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
            <h3 className="text-xs sm:text-sm font-bold text-slate-200 tracking-tight truncate">
              Seller Help Center & Support
            </h3>
            <span className="text-[10px] text-slate-500 font-mono hidden sm:inline-block">
              • {vendorShopName}
            </span>
          </div>

          {/* Right-Aligned Controls: Three-Dot Menu (⋮) & Close (X) */}
          <div className="flex items-center gap-1 shrink-0 relative">
            
            {/* Three-Dot Menu (⋮) Button */}
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 flex items-center justify-center transition-colors cursor-pointer"
                title="विकल्प मेनू (Menu)"
                aria-expanded={isMenuOpen}
              >
                <MoreVertical className="w-3.5 h-3.5" />
              </button>

              {/* Dropdown Menu Popover */}
              {isMenuOpen && (
                <div className="absolute right-0 top-8 w-56 bg-[#111827] border border-slate-700/80 rounded-xl shadow-2xl py-1.5 z-50 animate-in fade-in zoom-in-95 text-xs">
                  <div className="px-3 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800/80 mb-1">
                    गाइड विषय (Topics)
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectSection('getting_started')}
                    className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-800 transition-colors cursor-pointer ${
                      activeSection === 'getting_started' ? 'text-orange-400 font-bold bg-orange-500/10' : 'text-slate-300'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Getting Started</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectSection('how_to_list')}
                    className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-800 transition-colors cursor-pointer ${
                      activeSection === 'how_to_list' ? 'text-orange-400 font-bold bg-orange-500/10' : 'text-slate-300'
                    }`}
                  >
                    <PlusCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>How to List</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectSection('order_fulfillment')}
                    className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-800 transition-colors cursor-pointer ${
                      activeSection === 'order_fulfillment' ? 'text-orange-400 font-bold bg-orange-500/10' : 'text-slate-300'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 shrink-0" />
                    <span>Order Fulfillment</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectSection('payments_payouts')}
                    className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-800 transition-colors cursor-pointer ${
                      activeSection === 'payments_payouts' ? 'text-orange-400 font-bold bg-orange-500/10' : 'text-slate-300'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5 shrink-0" />
                    <span>Payments & Payouts</span>
                  </button>

                  <div className="border-t border-slate-800 my-1" />

                  {/* Option 5: Chat on WhatsApp */}
                  <a
                    href="https://wa.me/918840245051"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full px-3 py-2 text-left flex items-center justify-between text-[#25D366] hover:bg-emerald-950/40 transition-colors cursor-pointer font-bold"
                  >
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Chat on WhatsApp</span>
                    </div>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                </div>
              )}
            </div>

            {/* Close (X) Button */}
            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              title="बंद करें"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Current Active Topic Sub-Header */}
        <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950/60 px-3 py-2 rounded-xl border border-slate-900">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-orange-400 uppercase font-mono font-semibold">Active Topic:</span>
            <span className="text-white font-medium">{getSectionTitle()}</span>
          </div>
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="text-[11px] text-orange-400 hover:text-orange-300 underline cursor-pointer flex items-center gap-0.5"
          >
            <span>विषय बदलें (⋮)</span>
          </button>
        </div>

        {/* TOPIC CONTENT DETAILS */}
        <div className="space-y-3.5 text-xs text-slate-300">
          
          {/* TAB 1: GETTING STARTED */}
          {activeSection === 'getting_started' && (
            <div className="space-y-3 animate-in fade-in duration-100">
              <div className="bg-slate-950/70 border border-slate-800 p-3 rounded-xl">
                <h4 className="font-bold text-white flex items-center gap-1.5 mb-0.5">
                  <Store className="w-3.5 h-3.5 text-orange-400" />
                  <span>वेंडर अकाउंट सेटअप के 3 सरल चरण</span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  प्लेटफ़ॉर्म पर सुरक्षित रूप से अपनी इलेक्ट्रॉनिक्स दुकान शुरू करने की पूरी गाइड:
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs">दुकान की प्रोफ़ाइल व संपर्क अपडेट करें</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      'प्रोफ़ाइल' टैब में दुकान का नाम, फ़ोन नंबर, शहर और पता सही भरें ताकि ग्राहकों को आपका विश्वसनीय स्टोर दिखे।
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs">UPI / बैंक सेटलमेंट विवरण जोड़ें</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      अपनी सही UPI ID या बैंक खाता विवरण जोड़ें ताकि ऑर्डर डिलीवर होते ही कमाई सीधे आपके खाते में क्रेडिट हो सके।
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs">पहला इलेक्ट्रॉनिक्स आइटम अपलोड करें</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      'नया सामान अपलोड करें' पर क्लिक करके स्मार्टफोन, लैपटॉप या अन्य गैजेट्स लाइव स्टोर में लिस्ट करें।
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HOW TO LIST */}
          {activeSection === 'how_to_list' && (
            <div className="space-y-3 animate-in fade-in duration-100">
              <div className="bg-slate-950/70 border border-slate-800 p-3 rounded-xl">
                <h4 className="font-bold text-white flex items-center gap-1.5 mb-0.5">
                  <PlusCircle className="w-3.5 h-3.5 text-orange-400" />
                  <span>प्रोडक्ट फोटो अपलोड और लिस्टिंग गाइड</span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  आकर्षक लिस्टिंग से ग्राहकों का भरोसा और बिक्री तेज़ी से बढ़ती है:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800 space-y-0.5">
                  <div className="flex items-center gap-1.5 text-orange-400 font-bold">
                    <Sparkles className="w-3 h-3" />
                    <span>साफ फोटो अपलोड करें</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    प्रोडक्ट की असली और चमकदार रोशनी वाली 2-4 तस्वीरें लगाएं।
                  </p>
                </div>

                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800 space-y-0.5">
                  <div className="flex items-center gap-1.5 text-sky-400 font-bold">
                    <Layers className="w-3 h-3" />
                    <span>स्पेसिफिकेशन्स भरें</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    RAM, Storage, Brand और Condition (New/Refurbished) स्पष्ट चुनें।
                  </p>
                </div>

                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800 space-y-0.5">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>डिस्काउंट प्राइस सेट करें</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    MRP और Offer Price दोनों दर्ज करें ताकि डिस्काउंट बैज दिखे।
                  </p>
                </div>

                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800 space-y-0.5">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    <span>वारंटी विवरण दें</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    आइटम की वारंटी (उदा. 1 Year Brand Warranty) स्पष्ट लिखें।
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ORDER FULFILLMENT */}
          {activeSection === 'order_fulfillment' && (
            <div className="space-y-3 animate-in fade-in duration-100">
              <div className="bg-slate-950/70 border border-slate-800 p-3 rounded-xl">
                <h4 className="font-bold text-white flex items-center gap-1.5 mb-0.5">
                  <Truck className="w-3.5 h-3.5 text-orange-400" />
                  <span>ऑर्डर आने पर पैकिंग और डिस्पैच की प्रक्रिया</span>
                </h4>
                <p className="text-[11px] text-slate-400">
                  ऑर्डर समय पर भेजने से वेंडर रेटिंग 5-स्टार बनी रहती है:
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                    A
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs">ऑर्डर विवरण चेक करें</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      'प्राप्त ऑर्डर्स' में ग्राहक का नाम, फ़ोन, पता और आर्डर किया गया गैजेट देखें।
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                    B
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs">सुरक्षित पैकिंग व डिलीवरी स्लिप</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      गैजेट को बबल रैप में पैक करें और डैशबोर्ड से 'Delivery Slip' प्रिंट कर बॉक्स पर लगाएं।
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                    C
                  </span>
                  <div>
                    <h5 className="font-bold text-white text-xs">स्टेटस अपडेट: Shipped व Tracking No.</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      कूरियर को पार्सल सौंपते ही स्टेटस को 'Shipped' मार्क करें और ट्रैकिंग नंबर भरें।
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PAYMENTS & PAYOUTS */}
          {activeSection === 'payments_payouts' && (
            <div className="space-y-2.5 animate-in fade-in duration-100">
              <div className="bg-slate-950/70 border border-orange-500/30 p-3 rounded-xl">
                <h4 className="font-bold text-white flex items-center gap-1.5 mb-0.5">
                  <CreditCard className="w-3.5 h-3.5 text-orange-400" />
                  <span>"मुझे मेरी कमाई कैसे मिलेगी?"</span>
                </h4>
                <p className="text-[11px] text-slate-300">
                  वेंडर पेआउट्स और सोमवार सेटलमेंट की मुख्य जानकारी:
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="p-2.5 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <strong className="text-white font-bold text-xs">प्रोफाइल में UPI/बैंक डिटेल्स सेव करें:</strong>
                    <p className="text-[11px] text-slate-400">अपनी सही UPI ID या बैंक खाता विवरण वेंडर प्रोफ़ाइल में सुरक्षित रखें।</p>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <strong className="text-white font-bold text-xs">डिलीवरी के बाद भुगतान प्रक्रिया शुरू होती है:</strong>
                    <p className="text-[11px] text-slate-400">ग्राहक को सामान सफलतापूर्वक डिलीवर होते ही पेआउट प्रोसेसिंग शुरू होती है।</p>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <strong className="text-white font-bold text-xs">हम कमीशन काटकर शेष राशि भेजते हैं:</strong>
                    <p className="text-[11px] text-slate-400">पारदर्शी प्लेटफ़ॉर्म कमीशन काटकर बची हुई आपकी पूरी शुद्ध कमाई ट्रांसफर होती है।</p>
                  </div>
                </div>

                <div className="p-2.5 bg-emerald-950/30 border border-emerald-500/30 rounded-xl flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    4
                  </span>
                  <div>
                    <strong className="text-emerald-300 font-bold text-xs flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-400" />
                      'पेमेंट साइकिल' (Payment Cycle):
                    </strong>
                    <p className="text-[11px] text-slate-300">
                      सभी पेंडिंग पेमेंट्स का सेटलमेंट <strong>हर सोमवार (Every Monday)</strong> को आपके खाते में किया जाता है।
                    </p>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-950/50 border border-slate-800/80 rounded-xl flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    5
                  </span>
                  <div>
                    <strong className="text-white font-bold text-xs">अपने 'Payout Dashboard' में 'Status' चेक करते रहें:</strong>
                    <p className="text-[11px] text-slate-400">प्रत्येक आर्डर के सामने पेआउट स्थिति और सेटलमेंट रेफरेंस नंबर लाइव उपलब्ध रहता है।</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Compact Quick Topic Switcher at Bottom */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
          <span>सहायता के लिए (⋮) मेनू खोलें</span>
          <a
            href="https://wa.me/918840245051"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#25D366] hover:underline flex items-center gap-1 font-semibold"
          >
            <MessageCircle className="w-3 h-3" />
            <span>WhatsApp Support</span>
          </a>
        </div>

      </div>
    </div>
  );
};
