import React, { useRef } from 'react';
import { 
  X, 
  Printer, 
  Share2, 
  Copy, 
  Check, 
  Truck, 
  Package, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Calendar,
  AlertTriangle,
  QrCode
} from 'lucide-react';
import { PlacedOrder, VendorProfile } from '../types';
import { safeCopy } from '../utils/storage';

interface DeliverySlipModalProps {
  order: PlacedOrder | null;
  isOpen: boolean;
  onClose: () => void;
  vendor?: VendorProfile;
}

export const DeliverySlipModal: React.FC<DeliverySlipModalProps> = ({
  order,
  isOpen,
  onClose,
  vendor
}) => {
  const [copied, setCopied] = React.useState(false);
  const printContainerRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !order) return null;

  const sellerName = vendor?.shopName || order.items[0]?.sellerName || 'अमन इलेक्ट्रॉनिक्स डिजिटल हब';
  const sellerPhone = vendor?.phone || order.items[0]?.sellerPhone || '+91 98765 43210';
  const sellerVendorId = vendor?.vendorId || order.items[0]?.vendorId || 'VENDOR-8842';

  const customerName = order.customerName || 'Customer';
  const customerPhone = order.customerPhone || 'N/A';
  const customerAddress = order.customerAddress || 'Address on file';
  const trackingNumber = order.trackingNumber || 'DEL-EXP-' + Math.floor(1000000 + Math.random() * 9000000);
  const isPrepaid = !order.paymentMethod.toLowerCase().includes('cash on delivery') && !order.paymentMethod.toLowerCase().includes('cod');

  const handlePrint = () => {
    try {
      window.print();
    } catch (e) {
      console.warn('Print not supported or blocked in current frame:', e);
    }
  };

  const handleCopyFormattedAddress = async () => {
    const text = `📦 ORDER DISPATCH SLIP - ${order.id}
---------------------------------
Consignee / ग्राहक: ${customerName}
Phone / मोबाइल: ${customerPhone}
Delivery Address / पता: ${customerAddress}
PIN Code: ${order.customerZip || 'As in address'}

ITEMS / सामान:
${order.items.map(i => `- ${i.name} (Qty: ${i.quantity}) - ₹${(i.price * i.quantity).toLocaleString('en-IN')}`).join('\n')}

TOTAL AMOUNT: ₹${order.total.toLocaleString('en-IN')} [${isPrepaid ? 'PREPAID - DO NOT COLLECT CASH' : 'COLLECT CASH ON DELIVERY (COD)'}]
Courier Tracking: ${trackingNumber}
Seller: ${sellerName} (${sellerPhone})
---------------------------------`;

    const success = await safeCopy(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSendWhatsApp = () => {
    const message = `📦 *DELIVERY DISPATCH DETAILS*
*Order ID:* ${order.id}
*Tracking:* ${trackingNumber}
*Payment:* ${isPrepaid ? '✅ PREPAID (DO NOT COLLECT CASH)' : `💵 COLLECT COD ₹${order.total.toLocaleString('en-IN')}`}

📍 *CUSTOMER DELIVERY ADDRESS:*
*Name:* ${customerName}
*Phone:* ${customerPhone}
*Address:* ${customerAddress}

🛍️ *ORDER ITEMS:*
${order.items.map(i => `• ${i.name} x ${i.quantity}`).join('\n')}

*Dispatching Merchant:* ${sellerName} (${sellerPhone})`;

    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white print:static">
      <div className="bg-[#121620] border border-slate-700/90 rounded-2xl w-full max-w-3xl text-white shadow-2xl overflow-hidden my-auto print:border-none print:shadow-none print:bg-white print:text-black print:w-full print:max-w-none">
        
        {/* Top Control Bar (Hidden on Print) */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#161d2b] border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
              <Printer className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                डिलीवरी चालान एवं कूरियर स्लिप (Delivery & Dispatch Slip)
              </h3>
              <p className="text-[11px] text-slate-400">
                Order #{order.id} • {order.date}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyFormattedAddress}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-all"
              title="पूरा पता और डिटेल्स कॉपी करें"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-sky-400" />}
              <span>{copied ? 'कॉपी हो गया' : 'Copy'}</span>
            </button>

            <button
              onClick={handleSendWhatsApp}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
              title="कूरियर या डिलीवरी बॉय को व्हाट्सएप भेजें"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-orange-950/40 cursor-pointer transition-all"
              title="स्लिप का प्रिंट निकालें"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Slip</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Slip Content Area */}
        <div ref={printContainerRef} className="p-6 sm:p-8 bg-white text-slate-900 font-sans print:p-4 text-xs sm:text-sm">
          
          {/* Slip Header */}
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-orange-600 font-['Outfit']">
                  MY SHOP (माय शॉप)
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-[10px] font-black uppercase text-slate-700">
                  STANDARD TAX INVOICE & DISPATCH SLIP
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                Official E-Commerce Super Store • Verified Fast Dispatch
              </p>
            </div>

            <div className="text-right">
              <div className="inline-block px-3 py-1 bg-slate-900 text-white text-xs font-extrabold rounded">
                {isPrepaid ? '✅ PREPAID ORDER' : '💵 CASH ON DELIVERY (COD)'}
              </div>
              <p className="text-[11px] font-mono font-bold text-slate-800 mt-1">
                AWB / Tracking: {trackingNumber}
              </p>
            </div>
          </div>

          {/* 2-Column Addresses: Seller (From) & Customer (To) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-slate-300 rounded-lg p-3.5 mb-4 bg-slate-50/70">
            
            {/* FROM: Seller Details */}
            <div className="border-b sm:border-b-0 sm:border-r border-slate-300 pb-3 sm:pb-0 sm:pr-3">
              <div className="flex items-center gap-1.5 text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">
                <Package className="w-3.5 h-3.5 text-orange-600" />
                <span>प्रेषक (DISPATCHED FROM / SELLER):</span>
              </div>
              <p className="font-extrabold text-sm text-slate-900">{sellerName}</p>
              <p className="text-xs text-slate-700">वेंडर कोड: <strong className="font-mono">{sellerVendorId}</strong></p>
              <p className="text-xs text-slate-700">फ़ोन: {sellerPhone}</p>
              <p className="text-[11px] text-slate-600">डिस्पैच हब: नई दिल्ली - 110001, भारत</p>
            </div>

            {/* TO: Customer Delivery Address */}
            <div className="sm:pl-3">
              <div className="flex items-center gap-1.5 text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>प्राप्तकर्ता (SHIP TO / CONSIGNEE):</span>
              </div>
              <p className="font-black text-sm text-slate-900">{customerName}</p>
              <p className="text-xs font-bold text-slate-800 flex items-center gap-1">
                <Phone className="w-3 h-3 text-slate-500" />
                <span>मो.: {customerPhone}</span>
              </p>
              <p className="text-xs text-slate-800 mt-1 leading-relaxed bg-amber-50/80 p-1.5 rounded border border-amber-200">
                <strong>डिलीवरी पता:</strong> {customerAddress}
              </p>
              {order.customerGps && (
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                  GPS Pin: {order.customerGps}
                </p>
              )}
            </div>

          </div>

          {/* Order Meta Info */}
          <div className="grid grid-cols-3 gap-2 bg-slate-100 p-2.5 rounded-lg text-xs mb-4 border border-slate-200">
            <div>
              <span className="text-[10px] text-slate-500 block">ऑर्डर आईडी</span>
              <strong className="font-mono text-slate-900">{order.id}</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">ऑर्डर तारीख व समय</span>
              <strong className="text-slate-900">{order.date}</strong>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">पेमेंट विवरण</span>
              <strong className="text-slate-900 truncate block">
                {order.paymentMethod} {order.utrNumber ? `(UTR: ${order.utrNumber})` : ''}
              </strong>
            </div>
          </div>

          {/* Product Items Table */}
          <div className="border border-slate-300 rounded-lg overflow-hidden mb-4">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-200/80 text-slate-800 font-bold border-b border-slate-300">
                  <th className="p-2.5">क्र. (No.)</th>
                  <th className="p-2.5">सामान का विवरण (Product Description)</th>
                  <th className="p-2.5 text-center">मात्रा (Qty)</th>
                  <th className="p-2.5 text-right">दर (Price)</th>
                  <th className="p-2.5 text-right">कुल (Amount)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-2.5 font-mono">{idx + 1}</td>
                    <td className="p-2.5">
                      <strong className="text-slate-900 font-bold block">{item.name}</strong>
                      <span className="text-[11px] text-slate-600">
                        {item.selectedColor ? `रंग: ${item.selectedColor} • ` : ''} श्रेणी: {item.category || 'इलेक्ट्रॉनिक्स'}
                      </span>
                    </td>
                    <td className="p-2.5 text-center font-bold">{item.quantity}</td>
                    <td className="p-2.5 text-right font-mono">₹{item.price.toLocaleString('en-IN')}</td>
                    <td className="p-2.5 text-right font-mono font-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 font-bold border-t-2 border-slate-300">
                  <td colSpan={3} className="p-2.5 text-slate-700">
                    एक्सप्रेस होम डिलीवरी (Express Shipping)
                  </td>
                  <td className="p-2.5 text-right text-emerald-700 font-bold">मुफ़्त (FREE)</td>
                  <td className="p-2.5 text-right font-mono font-bold">₹0</td>
                </tr>
                <tr className="bg-slate-900 text-white font-bold text-sm">
                  <td colSpan={4} className="p-2.5 text-right uppercase tracking-wider">
                    कुल देय राशि (Total Invoice Value):
                  </td>
                  <td className="p-2.5 text-right font-mono font-extrabold text-orange-400">
                    ₹{order.total.toLocaleString('en-IN')}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Barcode & Security Stamp Simulation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white p-1 border border-slate-300 rounded flex items-center justify-center">
                <QrCode className="w-10 h-10 text-slate-900" />
              </div>
              <div>
                <div className="font-mono text-xs font-black tracking-widest text-slate-900">
                  ||||| | |||| |||||| || ||||| |||||||
                </div>
                <p className="text-[10px] font-mono text-slate-500 mt-0.5">
                  SECURITY BARCODE • {trackingNumber}
                </p>
              </div>
            </div>

            <div className="text-right text-[11px] border-t sm:border-t-0 sm:border-l border-slate-300 pt-2 sm:pt-0 sm:pl-4">
              <p className="font-bold text-slate-900">अधिकृत वेंडर हस्ताक्षर (Authorized Signatory)</p>
              <p className="text-[10px] text-slate-500 font-mono italic mt-1">
                {sellerName} • Verified Digital Hub
              </p>
            </div>
          </div>

          {/* Bottom Caution Note */}
          <div className="mt-3 text-[10px] text-slate-500 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>
              <strong>सावधानी (Handle with Care):</strong> इसमें संवेदनशील इलेक्ट्रॉनिक उपकरण हैं। कृपया पैकेज को सीलबंद हालत में ही डिलीवरी करें।
            </span>
          </div>

        </div>

        {/* Modal Bottom Footer (Hidden on print) */}
        <div className="p-4 bg-[#161d2b] border-t border-slate-800 flex items-center justify-between print:hidden">
          <p className="text-xs text-slate-400">
            नोट: यह स्लिप सीधे डिलीवरी पैकेट के ऊपर चिपकाने या कूरियर बॉय को सौंपने के लिए तैयार है।
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 transition-colors cursor-pointer"
            >
              बंद करें (Close)
            </button>
            <button
              onClick={handlePrint}
              className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shadow-lg shadow-orange-950/40 flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>प्रिंट / PDF सेव करें</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
