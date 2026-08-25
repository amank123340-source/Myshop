import React, { useState, useMemo, useCallback } from 'react';
import {
  Wallet,
  Check,
  Copy,
  QrCode,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  CheckCheck,
  Sparkles,
  Search,
  ShieldCheck
} from 'lucide-react';
import { PlacedOrder } from '../types';
import { safeCopy } from '../utils/storage';

export interface VendorSettlementSummary {
  vendorId: string;
  shopName: string;
  sellerName: string;
  phone: string;
  upi: string;
  city: string;
  productCount: number;
  grossSales: number;
  ordersCount: number;
  commissionPaidToOwner: number;
  payoutPending: number;
  payoutSettled: number;
}

interface VendorSettlementModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: PlacedOrder[];
  commissionRate: number;
  registeredVendors: VendorSettlementSummary[];
  onUpdateOrderSettlement?: (orderId: string | string[], settled: boolean, txnId?: string) => void;
  initialSelectedVendorId?: string | null;
}

export const VendorSettlementModal: React.FC<VendorSettlementModalProps> = ({
  isOpen,
  onClose,
  orders,
  commissionRate,
  registeredVendors,
  onUpdateOrderSettlement,
  initialSelectedVendorId
}) => {
  // Expanded vendor row for orders breakdown
  const [expandedVendorId, setExpandedVendorId] = useState<string | null>(() => {
    if (initialSelectedVendorId) return initialSelectedVendorId;
    const firstPending = registeredVendors.find(v => v.payoutPending > 0);
    return firstPending ? firstPending.vendorId : (registeredVendors[0]?.vendorId || null);
  });

  const [activeTab, setActiveTab] = useState<'pending' | 'settled'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);
  const [activeQrVendorId, setActiveQrVendorId] = useState<string | null>(null);
  const [vendorTxnInputs, setVendorTxnInputs] = useState<Record<string, string>>({});

  // Safe copy helper
  const handleCopy = useCallback(async (text: string, key: string) => {
    const success = await safeCopy(text);
    if (success) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  }, []);

  // Group orders by vendor
  const vendorOrdersMap = useMemo(() => {
    const map = new Map<string, { pending: PlacedOrder[]; settled: PlacedOrder[] }>();
    
    registeredVendors.forEach(v => {
      map.set(v.vendorId, { pending: [], settled: [] });
    });

    orders.forEach(ord => {
      const vId = ord.vendorIds?.[0] || ord.items[0]?.vendorId || 'VENDOR-8842';
      if (!map.has(vId)) {
        map.set(vId, { pending: [], settled: [] });
      }
      const target = map.get(vId)!;
      if (ord.payoutSettled) {
        target.settled.push(ord);
      } else {
        target.pending.push(ord);
      }
    });

    return map;
  }, [orders, registeredVendors]);

  // Overall calculations
  const overallMetrics = useMemo(() => {
    const totalPendingAmount = registeredVendors.reduce((sum, v) => sum + v.payoutPending, 0);
    const totalSettledAmount = registeredVendors.reduce((sum, v) => sum + v.payoutSettled, 0);
    const vendorsWithPending = registeredVendors.filter(v => v.payoutPending > 0).length;
    const totalPendingOrders = orders.filter(o => !o.payoutSettled).length;

    return {
      totalPendingAmount,
      totalSettledAmount,
      vendorsWithPending,
      totalPendingOrders
    };
  }, [registeredVendors, orders]);

  // Filtered vendors list
  const filteredVendors = useMemo(() => {
    return registeredVendors.filter(v => {
      const matchesSearch = v.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            v.vendorId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            v.sellerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            v.upi.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;
      if (activeTab === 'pending') {
        return v.payoutPending > 0;
      }
      return v.payoutSettled > 0;
    });
  }, [registeredVendors, searchQuery, activeTab]);

  if (!isOpen) return null;

  // Settle single vendor (all their pending orders)
  const handleSettleVendor = (vendor: VendorSettlementSummary) => {
    const vOrders = vendorOrdersMap.get(vendor.vendorId)?.pending || [];
    if (!vOrders.length) return;

    const customTxn = (vendorTxnInputs[vendor.vendorId] || '').trim() || 
                      `UPI-SETTLE-${Math.floor(100000000000 + Math.random() * 900000000000)}`;
    const pendingIds = vOrders.map(o => o.id);

    if (onUpdateOrderSettlement) {
      onUpdateOrderSettlement(pendingIds, true, customTxn);
    }

    setSuccessBanner(`✓ ${vendor.shopName} का ₹${vendor.payoutPending.toLocaleString('en-IN')} सेटल हुआ! (Ref: ${customTxn})`);
    setActiveQrVendorId(null);
    setTimeout(() => setSuccessBanner(null), 3500);
  };

  // Settle all vendors bulk
  const handleSettleAllVendors = () => {
    const allPendingOrders = orders.filter(o => !o.payoutSettled);
    if (!allPendingOrders.length) return;

    const confirm = window.confirm(`क्या आप सभी ${overallMetrics.vendorsWithPending} व्यापारियों का कुल ₹${overallMetrics.totalPendingAmount.toLocaleString('en-IN')} बकाया भुगतान चुकता मार्क करना चाहते हैं?`);
    if (!confirm) return;

    const txn = `UPI-BULK-${Math.floor(100000000000 + Math.random() * 900000000000)}`;
    const allIds = allPendingOrders.map(o => o.id);

    if (onUpdateOrderSettlement) {
      onUpdateOrderSettlement(allIds, true, txn);
    }

    setSuccessBanner(`✓ सभी व्यापारियों का कुल ₹${overallMetrics.totalPendingAmount.toLocaleString('en-IN')} बकाया 100% चुकता कर दिया गया!`);
    setTimeout(() => setSuccessBanner(null), 3500);
  };

  // Settle single order
  const handleSettleSingleOrder = (orderId: string, vendorId: string) => {
    const customTxn = (vendorTxnInputs[vendorId] || '').trim() || 
                      `UPI-SETTLE-${Math.floor(100000000000 + Math.random() * 900000000000)}`;
    if (onUpdateOrderSettlement) {
      onUpdateOrderSettlement(orderId, true, customTxn);
    }
  };

  // Undo single order settlement
  const handleUndoSingleOrder = (orderId: string) => {
    if (onUpdateOrderSettlement) {
      onUpdateOrderSettlement(orderId, false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto font-['Outfit']">
      <div className="bg-[#0b101b] border border-amber-500/30 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col text-white shadow-2xl relative overflow-y-auto animate-in zoom-in-95 my-auto">
        
        {/* TOP HEADER (SCROLLS NATURALLY WITH CONTENT) */}
        <div className="px-4 py-3 bg-[#0e1422] border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-white tracking-tight">
                  व्यापारी पेआउट सेटलमेंट
                </h2>
                <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-xs font-mono font-bold border border-amber-500/30">
                  Payout Console
                </span>
              </div>
            </div>
          </div>

          {/* Quick Metrics in Header */}
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-lg text-xs">
              <span className="text-slate-400">कुल बकाया:</span>
              <span className="font-mono font-black text-amber-400 text-sm">
                ₹{overallMetrics.totalPendingAmount.toLocaleString('en-IN')}
              </span>
              <span className="text-[11px] text-slate-500">
                ({overallMetrics.vendorsWithPending} वेंडर्स)
              </span>
            </div>

            {overallMetrics.totalPendingAmount > 0 && (
              <button
                onClick={handleSettleAllVendors}
                className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs shadow-sm cursor-pointer flex items-center gap-1 active:scale-95 transition-all"
                title="सभी व्यापारियों का हिसाब एक साथ चुकता करें"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>सब एक साथ सेटल</span>
              </button>
            )}
          </div>
        </div>

        {/* NOTIFICATION BANNER */}
        {successBanner && (
          <div className="px-4 py-2 bg-emerald-500/20 border-b border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-between animate-in fade-in shrink-0">
            <div className="flex items-center gap-2">
              <CheckCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successBanner}</span>
            </div>
            <button onClick={() => setSuccessBanner(null)} className="text-emerald-400 hover:text-white text-xs">✕</button>
          </div>
        )}

        {/* SEARCH & TAB FILTER BAR */}
        <div className="px-4 py-2.5 bg-[#0b101b] border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          {/* Tabs */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-3 py-1 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'pending'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>बकाया पेआउट्स</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-mono ${
                activeTab === 'pending' ? 'bg-amber-400 text-stone-950 font-black' : 'bg-slate-800 text-slate-400'
              }`}>
                {registeredVendors.filter(v => v.payoutPending > 0).length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('settled')}
              className={`px-3 py-1 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'settled'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>चुकता लेजर</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-mono ${
                activeTab === 'settled' ? 'bg-emerald-400 text-stone-950 font-bold' : 'bg-slate-800 text-slate-400'
              }`}>
                {registeredVendors.filter(v => v.payoutSettled > 0).length}
              </span>
            </button>
          </div>

          {/* Search Box */}
          <div className="relative min-w-[200px] max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="वेंडर नाम, ID या UPI से खोजें..."
              className="w-full bg-[#121827] border border-slate-800 rounded-lg pl-8 pr-2.5 py-1 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50"
            />
          </div>
        </div>

        {/* FULL HEIGHT ACCOUNTING LEDGER LIST (SCROLLS WITH WHOLE MODAL) */}
        <div className="p-3 sm:p-4 space-y-3">
          {filteredVendors.length === 0 ? (
            <div className="p-8 text-center bg-[#0e1422] border border-slate-800/80 rounded-xl space-y-2">
              <CheckCheck className="w-7 h-7 text-emerald-400 mx-auto" />
              <p className="text-sm font-bold text-white">
                {activeTab === 'pending' ? 'कोई बकाया पेआउट नहीं है!' : 'कोई चुकता रिकॉर्ड नहीं मिला.'}
              </p>
              <p className="text-xs text-slate-400">
                {activeTab === 'pending' ? 'सभी पंजीकृत व्यापारियों का भुगतान 100% चुकता है।' : 'सर्च फ़िल्टर बदल कर देखें।'}
              </p>
            </div>
          ) : (
            filteredVendors.map((vendor) => {
              const vOrders = vendorOrdersMap.get(vendor.vendorId) || { pending: [], settled: [] };
              const isExpanded = expandedVendorId === vendor.vendorId;
              const isQrActive = activeQrVendorId === vendor.vendorId;
              const payableAmount = vendor.payoutPending;
              const upiId = vendor.upi || 'amankumar@okaxis';
              const upiNote = `MyShop Payout ${vendor.vendorId}`;
              const upiPayLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(vendor.shopName)}&am=${payableAmount}&cu=INR&tn=${encodeURIComponent(upiNote)}`;
              const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=6&data=${encodeURIComponent(upiPayLink)}`;

              return (
                <div
                  key={vendor.vendorId}
                  className={`bg-[#0e1422] border rounded-xl transition-all ${
                    isExpanded 
                      ? 'border-amber-500/40 shadow-lg shadow-black/40' 
                      : 'border-slate-800/90 hover:border-slate-700'
                  }`}
                >
                  {/* MAIN ROW - CLEAR AND COMFORTABLE FONT SIZES */}
                  <div className="p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-sm">
                    
                    {/* Col 1: Vendor Name & ID */}
                    <div className="flex items-center gap-3 min-w-[240px]">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600/30 to-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300 font-bold text-sm shrink-0">
                        {vendor.shopName.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-white text-sm sm:text-base truncate">{vendor.shopName}</span>
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700">
                            {vendor.vendorId}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                          <span>{vendor.sellerName}</span>
                          <span>•</span>
                          <span>{vendor.city}</span>
                        </div>
                      </div>
                    </div>

                    {/* Col 2: UPI ID & Copy */}
                    <div className="flex items-center gap-2 bg-[#141b2d] px-3 py-1.5 rounded-lg border border-slate-800">
                      <span className="text-xs text-slate-400 font-medium">UPI:</span>
                      <span className="font-mono text-xs sm:text-sm font-bold text-sky-400 truncate max-w-[150px] sm:max-w-[200px]">
                        {upiId}
                      </span>
                      <button
                        onClick={() => handleCopy(upiId, `upi-${vendor.vendorId}`)}
                        className="p-1 text-slate-400 hover:text-white cursor-pointer ml-1 transition-colors"
                        title="UPI कॉपी करें"
                      >
                        {copiedKey === `upi-${vendor.vendorId}` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Col 3: Pending Balance / Settled Amount */}
                    <div className="flex items-center gap-3 text-right">
                      <div>
                        <span className="text-xs text-slate-500 block uppercase">
                          {activeTab === 'pending' ? 'देय बकाया (Net)' : 'चुकता राशि'}
                        </span>
                        <span className={`font-mono font-black text-base sm:text-lg ${
                          activeTab === 'pending' ? 'text-amber-400' : 'text-emerald-400'
                        }`}>
                          ₹{(activeTab === 'pending' ? payableAmount : vendor.payoutSettled).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Col 4: Quick Action Buttons */}
                    <div className="flex items-center gap-2 flex-wrap justify-end">
                      {activeTab === 'pending' && payableAmount > 0 && (
                        <>
                          {/* 1. Pay via UPI Deep Link */}
                          <a
                            href={upiPayLink}
                            className="px-3 py-1.5 rounded-lg bg-sky-600/90 hover:bg-sky-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm active:scale-95"
                            title="GPay / PhonePe ऐप खोलें"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>UPI Pay</span>
                          </a>

                          {/* 2. QR Code Toggle */}
                          <button
                            onClick={() => setActiveQrVendorId(isQrActive ? null : vendor.vendorId)}
                            className={`p-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                              isQrActive
                                ? 'bg-amber-500 text-stone-950 border-amber-400'
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                            }`}
                            title="QR कोड दिखाएं"
                          >
                            <QrCode className="w-4 h-4" />
                          </button>

                          {/* 3. Mark Settle Button */}
                          <button
                            onClick={() => handleSettleVendor(vendor)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-colors"
                            title="इस व्यापारी का भुगतान चुकता करें"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Settle ✓</span>
                          </button>
                        </>
                      )}

                      {activeTab === 'settled' && (
                        <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                          ✓ Settled
                        </span>
                      )}

                      {/* Expand/Collapse Orders Dropdown */}
                      <button
                        onClick={() => setExpandedVendorId(isExpanded ? null : vendor.vendorId)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                        title={isExpanded ? 'विवरण छुपाएं' : 'ऑर्डर्स विवरण देखें'}
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-amber-400" />}
                      </button>
                    </div>

                  </div>

                  {/* INLINE QR CODE BOX (WHEN TOGGLED) */}
                  {isQrActive && payableAmount > 0 && (
                    <div className="px-4 py-3 bg-[#080c14] border-t border-slate-800/80 flex flex-col sm:flex-row items-center gap-4 animate-in fade-in">
                      <div className="bg-white p-1.5 rounded-xl shadow-md shrink-0">
                        <img
                          src={qrCodeUrl}
                          alt="UPI QR Code"
                          className="w-28 h-28 object-contain"
                        />
                      </div>
                      <div className="space-y-1.5 text-center sm:text-left flex-1 text-xs sm:text-sm">
                        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                          Scan to Pay ₹{payableAmount.toLocaleString('en-IN')}
                        </span>
                        <p className="text-slate-300 text-xs mt-1">
                          फोन के किसी भी UPI ऐप से स्कैन कर <strong>{vendor.shopName}</strong> ({upiId}) को भुगतान करें।
                        </p>
                        <div className="pt-1.5 flex items-center gap-2">
                          <input
                            type="text"
                            value={vendorTxnInputs[vendor.vendorId] || ''}
                            onChange={(e) => setVendorTxnInputs({ ...vendorTxnInputs, [vendor.vendorId]: e.target.value })}
                            placeholder="बैंक UTR / Ref (वैकल्पिक)"
                            className="bg-[#121827] border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 flex-1 max-w-xs"
                          />
                          <button
                            onClick={() => handleSettleVendor(vendor)}
                            className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-black cursor-pointer"
                          >
                            चुकता मार्क करें
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* EXPANDED DETAILED ORDERS LIST (EASY-TO-READ FONT SIZES) */}
                  {isExpanded && (
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-slate-800/70 bg-[#080c14]/60 space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                        <span className="font-semibold text-slate-300">
                          {activeTab === 'pending' ? `पेंडिंग ऑर्डर्स सूची (${vOrders.pending.length})` : `चुकता ऑर्डर्स इतिहास (${vOrders.settled.length})`}
                        </span>
                        <span>प्लेटफ़ॉर्म कमीशन: {commissionRate}%</span>
                      </div>

                      {/* Orders rows */}
                      <div className="space-y-1.5">
                        {(activeTab === 'pending' ? vOrders.pending : vOrders.settled).length === 0 ? (
                          <p className="text-xs text-slate-500 italic py-1">कोई रिकॉर्ड उपलब्ध नहीं है।</p>
                        ) : (
                          (activeTab === 'pending' ? vOrders.pending : vOrders.settled).map((order) => {
                            const comm = Math.round((order.total * (order.commissionPercent || commissionRate)) / 100);
                            const net = order.total - comm;

                            return (
                              <div
                                key={order.id}
                                className="bg-[#101726] border border-slate-800/80 rounded-lg p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="font-mono font-bold text-white text-xs sm:text-sm">#{order.id.slice(-6)}</span>
                                  <span className="text-slate-400 text-xs">{order.date}</span>
                                  <span className="text-slate-200 font-medium truncate max-w-[140px] sm:max-w-[220px]">
                                    {order.items[0]?.name || 'Item'}
                                  </span>
                                </div>

                                <div className="flex items-center gap-3.5 font-mono text-xs sm:text-sm">
                                  <span className="text-slate-400">ग्रॉस: ₹{order.total}</span>
                                  <span className="text-emerald-400 font-semibold">कमीशन: -₹{comm}</span>
                                  <span className="text-amber-400 font-bold">नेट: ₹{net}</span>
                                </div>

                                <div>
                                  {activeTab === 'pending' ? (
                                    <button
                                      onClick={() => handleSettleSingleOrder(order.id, vendor.vendorId)}
                                      className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer transition-colors shadow-sm"
                                    >
                                      चुकता करें
                                    </button>
                                  ) : (
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs text-sky-400 font-mono">
                                        {order.settlementTxnId || 'PAID'}
                                      </span>
                                      <button
                                        onClick={() => handleUndoSingleOrder(order.id)}
                                        className="text-xs text-slate-500 hover:text-red-400 underline cursor-pointer"
                                      >
                                        Undo
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

        {/* SLIM COMPACT FOOTER WITH REFINED 'बंद करें' BUTTON */}
        <div className="px-3.5 py-2.5 bg-[#0e1422] border-t border-slate-800 flex items-center justify-between text-xs shrink-0 mt-auto">
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>लाइव पेआउट लेजर • सुरक्षित हिसाब</span>
          </div>

          <button
            onClick={onClose}
            className="px-3.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer transition-colors border border-slate-700 shadow-sm active:scale-95"
          >
            बंद करें
          </button>
        </div>

      </div>
    </div>
  );
};
