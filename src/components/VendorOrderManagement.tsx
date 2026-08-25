import React, { useState } from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Share2, 
  Printer, 
  Copy, 
  Check, 
  Phone, 
  MapPin, 
  CreditCard, 
  Calendar, 
  ShieldCheck, 
  ChevronDown, 
  ExternalLink, 
  Sparkles, 
  AlertCircle,
  TrendingUp,
  UserCheck,
  Building2,
  DollarSign,
  Send,
  Eye,
  RefreshCw,
  CheckCheck
} from 'lucide-react';
import { PlacedOrder, VendorProfile, Product } from '../types';
import { DeliverySlipModal } from './DeliverySlipModal';
import { safeCopy } from '../utils/storage';

interface VendorOrderManagementProps {
  orders: PlacedOrder[];
  vendor: VendorProfile;
  isMasterAdmin?: boolean;
  onUpdateOrderStatus: (orderId: string, newStatus: PlacedOrder['status'], courierPartner?: string, trackingNo?: string) => void;
  onViewProductInStore?: (product: Product) => void;
  allProducts?: Product[];
}

const COURIER_PARTNERS = [
  'Delhivery Express',
  'Blue Dart Air',
  'DTDC Express',
  'India Post (Speed Post)',
  'Ekart Logistics',
  'Shadowfax Hyperlocal',
  'Ecom Express',
  'XpressBees'
];

export const VendorOrderManagement: React.FC<VendorOrderManagementProps> = ({
  orders,
  vendor,
  isMasterAdmin = false,
  onUpdateOrderStatus,
  onViewProductInStore,
  allProducts = []
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVendorFilter, setSelectedVendorFilter] = useState<string>('all');
  
  // Modals & Popups
  const [slipOrder, setSlipOrder] = useState<PlacedOrder | null>(null);
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);
  const [dispatchModalOrder, setDispatchModalOrder] = useState<PlacedOrder | null>(null);
  const [selectedCourier, setSelectedCourier] = useState('Delhivery Express');
  const [customTrackingNo, setCustomTrackingNo] = useState('');

  // Filter orders:
  // If not master admin, show orders belonging to this vendor
  const baseOrders = isMasterAdmin
    ? orders
    : orders.filter(ord => {
        if (!ord.vendorIds || ord.vendorIds.length === 0) return true; // Show general store orders
        return ord.vendorIds.includes(vendor.vendorId) || ord.items.some(item => item.vendorId === vendor.vendorId || item.sellerName === vendor.shopName);
      });

  // Apply Status Filter
  const filteredByStatus = baseOrders.filter(ord => {
    if (selectedStatus === 'all') return true;
    if (selectedStatus === 'pending') return ord.status === 'Confirmed' || ord.status === 'Packed';
    return ord.status.toLowerCase() === selectedStatus.toLowerCase();
  });

  // Apply Search Filter (Order ID, Customer Name, Phone, PIN, Product Name)
  const finalFilteredOrders = filteredByStatus.filter(ord => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;

    const matchesId = ord.id.toLowerCase().includes(q);
    const matchesName = (ord.customerName || '').toLowerCase().includes(q);
    const matchesPhone = (ord.customerPhone || '').includes(q);
    const matchesAddress = (ord.customerAddress || '').toLowerCase().includes(q);
    const matchesTracking = (ord.trackingNumber || '').toLowerCase().includes(q);
    const matchesItem = ord.items.some(i => i.name.toLowerCase().includes(q));

    return matchesId || matchesName || matchesPhone || matchesAddress || matchesTracking || matchesItem;
  });

  // Metrics calculation
  const totalOrdersCount = baseOrders.length;
  const totalRevenue = baseOrders.reduce((sum, ord) => sum + ord.total, 0);
  const pendingDispatchCount = baseOrders.filter(o => o.status === 'Confirmed' || o.status === 'Packed').length;
  const deliveredCount = baseOrders.filter(o => o.status === 'Delivered').length;

  const handleCopyCustomerDetails = async (order: PlacedOrder) => {
    const text = `📦 Order ID: ${order.id}
Customer: ${order.customerName || 'Customer'}
Phone: ${order.customerPhone || 'N/A'}
Address: ${order.customerAddress}
Amount: ₹${order.total.toLocaleString('en-IN')} (${order.paymentMethod})
Items: ${order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}`;

    const success = await safeCopy(text);
    if (success) {
      setCopiedOrderId(order.id);
      setTimeout(() => setCopiedOrderId(null), 2500);
    }
  };

  const handleSendWhatsAppCourier = (order: PlacedOrder) => {
    const isPrepaid = !order.paymentMethod.toLowerCase().includes('cash on delivery') && !order.paymentMethod.toLowerCase().includes('cod');
    const message = `📦 *ORDER DISPATCH & COURIER MANIFEST*
*Order ID:* ${order.id}
*Date:* ${order.date}
*Payment:* ${isPrepaid ? '✅ PREPAID (₹0 to collect)' : `💵 COLLECT COD: ₹${order.total.toLocaleString('en-IN')}`}

📍 *CUSTOMER DELIVERY LOCATION:*
*Name:* ${order.customerName || 'Customer'}
*Phone:* ${order.customerPhone || 'N/A'}
*Address:* ${order.customerAddress}
${order.customerGps ? `*GPS Coordinates:* ${order.customerGps}` : ''}

🛍️ *DISPATCH ITEMS:*
${order.items.map(i => `• ${i.name} [Qty: ${i.quantity}]`).join('\n')}

*AWB / Tracking:* ${order.trackingNumber}
*Seller:* ${vendor.shopName} (${vendor.phone})`;

    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const openDispatchDialog = (order: PlacedOrder) => {
    setDispatchModalOrder(order);
    setSelectedCourier(order.courierPartner || 'Delhivery Express');
    setCustomTrackingNo(order.trackingNumber || 'DEL-EXP-' + Math.floor(1000000 + Math.random() * 9000000));
  };

  const handleConfirmDispatch = () => {
    if (dispatchModalOrder) {
      onUpdateOrderStatus(dispatchModalOrder.id, 'Dispatched', selectedCourier, customTrackingNo);
      setDispatchModalOrder(null);
    }
  };

  return (
    <div className="space-y-6 font-['Outfit']">
      
      {/* Top Header & Metrics Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#161d2b] border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">कुल प्राप्त ऑर्डर्स</span>
            <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            {totalOrdersCount} <span className="text-xs text-slate-400 font-normal">ऑर्डर्स</span>
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            {isMasterAdmin ? 'पूरे स्टोर के कुल ऑर्डर्स' : 'आपके वेंडर खाते में दर्ज'}
          </p>
        </div>

        <div className="bg-[#161d2b] border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">कुल ग्रॉस बिक्री (Revenue)</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-2">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-emerald-500/90 mt-1">
            80% डिस्काउंट रेट पर कन्फर्म सेल्स
          </p>
        </div>

        <div className="bg-[#161d2b] border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">डिस्पैच हेतु पेंडिंग</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 mt-2">
            {pendingDispatchCount} <span className="text-xs text-slate-400 font-normal">आइटम्स</span>
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            पैकिंग व कूरियर असाइनमेंट बाकी
          </p>
        </div>

        <div className="bg-[#161d2b] border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">सफलतापूर्वक डिलीवर</span>
            <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-sky-400 mt-2">
            {deliveredCount} <span className="text-xs text-slate-400 font-normal">डिलीवर</span>
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            ग्राहक तक सुरक्षित पहुँचाया गया
          </p>
        </div>
      </div>

      {/* Control & Filter Bar */}
      <div className="bg-[#161d2b] border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ऑर्डर ID, ग्राहक का नाम, मोबाइल नंबर, शहर या सामान खोजें..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Status Tabs Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'सभी (All)', count: baseOrders.length },
              { id: 'pending', label: 'पेंडिंग (Pending)', count: pendingDispatchCount },
              { id: 'dispatched', label: 'भेज दिया (Dispatched)', count: baseOrders.filter(o => o.status === 'Dispatched' || o.status === 'Out for Delivery').length },
              { id: 'delivered', label: 'डिलीवर (Delivered)', count: deliveredCount }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedStatus(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                  selectedStatus === tab.id
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-950/30'
                    : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  selectedStatus === tab.id ? 'bg-orange-900/80 text-orange-200' : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Orders List / Table */}
      {finalFilteredOrders.length === 0 ? (
        <div className="bg-[#161d2b] border border-slate-800 rounded-2xl p-10 text-center text-slate-400">
          <Package className="w-12 h-12 mx-auto text-slate-600 mb-3" />
          <h3 className="text-lg font-bold text-white">कोई ऑर्डर नहीं मिला</h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-md mx-auto">
            {searchQuery 
              ? `"${searchQuery}" के लिए कोई मैचिंग परिणाम नहीं मिला। कृपया दूसरा शब्द खोजें।`
              : 'इस कैटेगरी में वर्तमान में कोई ऑर्डर दर्ज नहीं है। नए ग्राहक ऑर्डर यहाँ तुरंत दिखाई देंगे।'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {finalFilteredOrders.map((order) => {
            const isPrepaid = !order.paymentMethod.toLowerCase().includes('cash on delivery') && !order.paymentMethod.toLowerCase().includes('cod');
            
            return (
              <div 
                key={order.id}
                className="bg-[#151c28] border border-slate-800/90 hover:border-slate-700/90 rounded-2xl p-4 sm:p-6 shadow-xl transition-all"
              >
                
                {/* Order Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 p-[2px] flex items-center justify-center shrink-0">
                      <div className="w-full h-full bg-[#151c28] rounded-[8px] flex items-center justify-center text-orange-400 font-black text-xs">
                        #{order.id.slice(-4)}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-sm sm:text-base font-extrabold text-white">
                          {order.id}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-[11px] font-medium text-slate-300">
                          {order.date}
                        </span>
                        {isMasterAdmin && order.items[0]?.sellerName && (
                          <span className="px-2 py-0.5 rounded-md bg-sky-500/20 border border-sky-500/30 text-[11px] font-bold text-sky-400">
                            🏢 {order.items[0].sellerName}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2 flex-wrap">
                        <span>AWB / ट्रैकिंग: <strong className="font-mono text-slate-300">{order.trackingNumber}</strong></span>
                        {order.courierPartner && (
                          <span className="text-orange-400">({order.courierPartner})</span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Status Badge & Action Menu */}
                  <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                    <div className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      order.status === 'Confirmed' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                      order.status === 'Packed' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' :
                      order.status === 'Dispatched' || order.status === 'Out for Delivery' ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30' :
                      order.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                      'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {order.status === 'Delivered' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Truck className="w-3.5 h-3.5" />}
                      <span>
                        {order.status === 'Confirmed' ? 'नया ऑर्डर (Pending Packing)' :
                         order.status === 'Packed' ? 'पैकिंग पूर्ण (Ready)' :
                         order.status === 'Dispatched' ? 'कूरियर को भेजा (Dispatched)' :
                         order.status === 'Out for Delivery' ? 'डिलीवरी के लिए निकला' :
                         order.status === 'Delivered' ? 'सफल डिलीवर (Delivered)' : 'रद्द (Cancelled)'}
                      </span>
                    </div>

                    {/* Quick Status Update Select */}
                    <select
                      value={order.status}
                      onChange={(e) => {
                        const newStat = e.target.value as PlacedOrder['status'];
                        if (newStat === 'Dispatched') {
                          openDispatchDialog(order);
                        } else {
                          onUpdateOrderStatus(order.id, newStat);
                        }
                      }}
                      className="bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      <option value="Confirmed">कन्फर्म / पेंडिंग</option>
                      <option value="Packed">पैकिंग जारी (Packed)</option>
                      <option value="Dispatched">भेज दिया (Dispatched)</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">डिलीवर हो गया (Delivered)</option>
                      <option value="Cancelled">रद्द करें (Cancel)</option>
                    </select>
                  </div>
                </div>

                {/* 2-Column Content: Customer Address & Ordered Products */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  
                  {/* Left Column: Customer Details (5 cols) */}
                  <div className="lg:col-span-5 bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-orange-400" />
                        <span>ग्राहक व डिलीवरी पता</span>
                      </span>
                      <button
                        onClick={() => handleCopyCustomerDetails(order)}
                        className="text-[11px] font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1 cursor-pointer"
                      >
                        {copiedOrderId === order.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedOrderId === order.id ? 'कॉपी हुआ' : 'Copy Details'}</span>
                      </button>
                    </div>

                    <div>
                      <h4 className="text-sm font-extrabold text-white">
                        {order.customerName || 'Customer'}
                      </h4>
                      
                      {order.customerPhone && (
                        <a 
                          href={`tel:${order.customerPhone}`}
                          className="text-xs font-bold text-sky-400 hover:underline flex items-center gap-1.5 mt-0.5"
                        >
                          <Phone className="w-3 h-3 text-slate-400" />
                          <span>{order.customerPhone}</span>
                          <span className="text-[10px] text-slate-400 font-normal">(क्लिक करके कॉल करें)</span>
                        </a>
                      )}

                      {order.customerEmail && (
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          ✉️ {order.customerEmail}
                        </p>
                      )}
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                      <p className="font-medium text-slate-200">
                        {order.customerAddress || 'Address on file'}
                      </p>
                      {order.customerGps && (
                        <p className="text-[10px] font-mono text-emerald-400 mt-1 flex items-center gap-1">
                          <span>🛰️ GPS Locked: {order.customerGps}</span>
                        </p>
                      )}
                    </div>

                    {/* Payment Status Tag */}
                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800">
                      <span className="text-slate-400">पेमेंट मोड:</span>
                      <span className={`font-bold font-mono ${isPrepaid ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {order.paymentMethod} {order.utrNumber ? `• UTR: ${order.utrNumber}` : ''}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Ordered Items List (7 cols) */}
                  <div className="lg:col-span-7 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        ऑर्डर किए गए सामान ({order.items.length} आइटम्स):
                      </span>

                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div 
                            key={idx}
                            className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 rounded-lg object-cover bg-slate-800 shrink-0 border border-slate-700"
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                                {item.name}
                              </h5>
                              <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                                <span>मात्रा: <strong className="text-white">{item.quantity}</strong></span>
                                <span>•</span>
                                <span className="font-mono text-emerald-400 font-bold">₹{item.price.toLocaleString('en-IN')} / यूनिट</span>
                                {item.selectedColor && (
                                  <>
                                    <span>•</span>
                                    <span>रंग: {item.selectedColor}</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-xs sm:text-sm font-mono font-extrabold text-orange-400">
                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Action Buttons Bar */}
                    <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-slate-400 font-medium">कुल ऑर्डर वैल्यू:</span>
                          <span className="text-base sm:text-lg font-mono font-black text-orange-400">
                            ₹{order.total.toLocaleString('en-IN')}
                          </span>
                        </div>

                        {order.payoutSettled ? (
                          <div className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold flex items-center gap-1.5" title={`सेटलमेंट दिनांक: ${order.settledAt || 'हाल ही में'} • Ref: ${order.settlementTxnId || 'UPI-SETTLE'}`}>
                            <CheckCheck className="w-3.5 h-3.5" />
                            <span>मालिक द्वारा पेमेंट चुकता (Paid)</span>
                          </div>
                        ) : (
                          <div className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold flex items-center gap-1.5" title="मालिक द्वारा पेमेंट सेटलमेंट प्रक्रियाधीन है">
                            <Clock className="w-3.5 h-3.5" />
                            <span>पेआउट सेटलमेंट बाकी (Pending)</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => handleSendWhatsAppCourier(order)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95"
                          title="कूरियर बॉय या डिलीवरी एजेंट को व्हाट्सएप पर डिटेल्स भेजें"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          <span>WhatsApp Details</span>
                        </button>

                        <button
                          onClick={() => setSlipOrder(order)}
                          className="px-3.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-orange-950/40 transition-all cursor-pointer active:scale-95"
                          title="पैकिंग स्लिप और इनवॉइस प्रिंट करें"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Print Slip</span>
                        </button>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Printable Delivery Slip Modal */}
      {slipOrder && (
        <DeliverySlipModal
          order={slipOrder}
          isOpen={slipOrder !== null}
          onClose={() => setSlipOrder(null)}
          vendor={vendor}
        />
      )}

      {/* Dispatch Popup Dialog */}
      {dispatchModalOrder && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#161d2b] border border-slate-700 rounded-2xl w-full max-w-md p-6 text-white shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">कूरियर डिस्पैच कन्फर्म करें</h3>
                <p className="text-xs text-slate-400">Order #{dispatchModalOrder.id}</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1.5">कूरियर पार्टनर चुनें</label>
                <select
                  value={selectedCourier}
                  onChange={(e) => setSelectedCourier(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-orange-500 font-medium"
                >
                  {COURIER_PARTNERS.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1.5">AWB / कूरियर ट्रैकिंग नंबर</label>
                <input
                  type="text"
                  value={customTrackingNo}
                  onChange={(e) => setCustomTrackingNo(e.target.value)}
                  placeholder="DEL-EXP-1234567"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-mono focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-[11px] text-slate-400">
                ग्राहक को SMS/व्हाट्सएप ट्रैकिंग अपडेट और लाइव ट्रैकिंग लिंक ऑटो-अपडेट हो जाएगी।
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 mt-6">
              <button
                onClick={() => setDispatchModalOrder(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
              >
                रद्द करें
              </button>
              <button
                onClick={handleConfirmDispatch}
                className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold shadow-lg shadow-sky-950/40 cursor-pointer flex items-center gap-1.5"
              >
                <Truck className="w-3.5 h-3.5" />
                <span>डिस्पैच मार्क करें</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
