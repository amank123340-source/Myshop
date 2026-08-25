import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Unlock, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Users, 
  Building2, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Printer, 
  Share2, 
  Copy, 
  Check, 
  ExternalLink, 
  ArrowUpRight, 
  Sliders, 
  Download, 
  RefreshCw, 
  Key, 
  Phone, 
  MapPin, 
  LogOut, 
  Sparkles, 
  Wallet, 
  ArrowRightLeft, 
  CheckCheck,
  ChevronDown,
  Eye,
  EyeOff,
  ShoppingBag,
  CreditCard
} from 'lucide-react';
import { PlacedOrder, Product, VendorProfile } from '../types';
import { DeliverySlipModal } from './DeliverySlipModal';
import { VendorSettlementModal } from './VendorSettlementModal';
import { AdminPaymentRouterControl } from './AdminPaymentRouterControl';
import { safeStorage, safeCopy } from '../utils/storage';

interface MasterAdminDashboardProps {
  orders: PlacedOrder[];
  products: Product[];
  onUpdateOrderStatus: (orderId: string, newStatus: PlacedOrder['status'], courierPartner?: string, trackingNo?: string) => void;
  onUpdateOrderSettlement?: (orderId: string | string[], settled: boolean, txnId?: string) => void;
  onNavigateToShop: () => void;
  onLogoutAdmin: () => void;
}

export const MasterAdminDashboard: React.FC<MasterAdminDashboardProps> = ({
  orders,
  products,
  onUpdateOrderStatus,
  onUpdateOrderSettlement,
  onNavigateToShop,
  onLogoutAdmin
}) => {
  // Navigation Sub-tabs inside Master Admin
  const [activeTab, setActiveTab] = useState<'financial_ledger' | 'vendor_directory' | 'customer_crm' | 'payment_settings' | 'settings'>('financial_ledger');
  
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [payoutFilter, setPayoutFilter] = useState<'all' | 'pending' | 'settled'>('all');
  const [vendorFilter, setVendorFilter] = useState<string>('all');
  
  // Commission settings (Default 8% platform fee)
  const [commissionRate, setCommissionRate] = useState<number>(() => {
    return safeStorage.get<number>('quantum_platform_commission_rate', 8);
  });

  // Modals & Popups
  const [selectedSlipOrder, setSelectedSlipOrder] = useState<PlacedOrder | null>(null);
  const [settlementModalOrder, setSettlementModalOrder] = useState<PlacedOrder | null>(null);
  const [isVendorSettlementModalOpen, setIsVendorSettlementModalOpen] = useState(false);
  const [selectedVendorForSettlementModal, setSelectedVendorForSettlementModal] = useState<string | null>(null);
  const [customSettlementTxn, setCustomSettlementTxn] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [passwordSuccessMsg, setPasswordSuccessMsg] = useState('');

  // Save Commission Rate
  const handleSaveCommission = (rate: number) => {
    setCommissionRate(rate);
    safeStorage.set('quantum_platform_commission_rate', rate);
  };

  // Safe Quick Copy
  const handleCopy = async (text: string, label: string) => {
    const success = await safeCopy(text);
    if (success) {
      setCopiedText(label);
      setTimeout(() => setCopiedText(null), 2000);
    }
  };

  // Calculate High-Level Financial Metrics
  const metrics = useMemo(() => {
    const totalOrdersCount = orders.length;
    const totalGrossSales = orders.reduce((sum, ord) => sum + ord.total, 0);
    
    // Platform / Owner Net Profit
    const ownerNetProfit = Math.round((totalGrossSales * commissionRate) / 100);
    
    // Total vendor share
    const totalVendorShare = totalGrossSales - ownerNetProfit;
    
    // Pending vendor payouts (Orders where payoutSettled is false or undefined)
    const pendingOrders = orders.filter(o => !o.payoutSettled);
    const pendingPayoutAmount = pendingOrders.reduce((sum, ord) => {
      const ordCommission = Math.round((ord.total * (ord.commissionPercent || commissionRate)) / 100);
      return sum + (ord.total - ordCommission);
    }, 0);

    const settledOrders = orders.filter(o => o.payoutSettled);
    const settledPayoutAmount = totalVendorShare - pendingPayoutAmount;

    // Delivery stats
    const deliveredCount = orders.filter(o => o.status === 'Delivered').length;
    const dispatchedCount = orders.filter(o => o.status === 'Dispatched' || o.status === 'Out for Delivery').length;
    const pendingDispatchCount = orders.filter(o => o.status === 'Confirmed' || o.status === 'Packed').length;

    return {
      totalOrdersCount,
      totalGrossSales,
      ownerNetProfit,
      totalVendorShare,
      pendingOrdersCount: pendingOrders.length,
      pendingPayoutAmount: Math.max(0, pendingPayoutAmount),
      settledOrdersCount: settledOrders.length,
      settledPayoutAmount: Math.max(0, settledPayoutAmount),
      deliveredCount,
      dispatchedCount,
      pendingDispatchCount
    };
  }, [orders, commissionRate]);

  // Aggregate Unique Vendors from Products & Orders
  const registeredVendors = useMemo(() => {
    const map = new Map<string, {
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
    }>();

    // Default primary vendor
    map.set('VENDOR-8842', {
      vendorId: 'VENDOR-8842',
      shopName: 'अमन इलेक्ट्रॉनिक्स डिजिटल हब',
      sellerName: 'अमन कुमार (Aman Kumar)',
      phone: '+91 98765 43210',
      upi: 'amankumar@okaxis',
      city: 'नई दिल्ली, Delhi NCR',
      productCount: 0,
      grossSales: 0,
      ordersCount: 0,
      commissionPaidToOwner: 0,
      payoutPending: 0,
      payoutSettled: 0
    });

    // Populate from store products
    products.forEach(p => {
      const vId = p.vendorId || 'VENDOR-8842';
      const vShop = p.sellerName || 'अमन इलेक्ट्रॉनिक्स डिजिटल हब';
      if (!map.has(vId)) {
        map.set(vId, {
          vendorId: vId,
          shopName: vShop,
          sellerName: 'पंजीकृत विक्रेता',
          phone: p.sellerPhone || '+91 98765 43210',
          upi: 'seller@upi',
          city: 'भारत',
          productCount: 0,
          grossSales: 0,
          ordersCount: 0,
          commissionPaidToOwner: 0,
          payoutPending: 0,
          payoutSettled: 0
        });
      }
      const entry = map.get(vId)!;
      entry.productCount += 1;
    });

    // Populate sales and payouts from orders
    orders.forEach(ord => {
      const vId = ord.vendorIds?.[0] || ord.items[0]?.vendorId || 'VENDOR-8842';
      const vShop = ord.items[0]?.sellerName || 'अमन इलेक्ट्रॉनिक्स डिजिटल हब';
      
      if (!map.has(vId)) {
        map.set(vId, {
          vendorId: vId,
          shopName: vShop,
          sellerName: 'पंजीकृत विक्रेता',
          phone: ord.items[0]?.sellerPhone || '+91 98765 43210',
          upi: 'seller@upi',
          city: 'भारत',
          productCount: 0,
          grossSales: 0,
          ordersCount: 0,
          commissionPaidToOwner: 0,
          payoutPending: 0,
          payoutSettled: 0
        });
      }

      const entry = map.get(vId)!;
      entry.ordersCount += 1;
      entry.grossSales += ord.total;

      const comm = Math.round((ord.total * (ord.commissionPercent || commissionRate)) / 100);
      const vendorShare = ord.total - comm;
      entry.commissionPaidToOwner += comm;

      if (ord.payoutSettled) {
        entry.payoutSettled += vendorShare;
      } else {
        entry.payoutPending += vendorShare;
      }
    });

    return Array.from(map.values());
  }, [products, orders, commissionRate]);

  // Aggregate Unique Customers
  const customerList = useMemo(() => {
    const map = new Map<string, {
      name: string;
      phone: string;
      email: string;
      city: string;
      state: string;
      address: string;
      totalSpend: number;
      orderCount: number;
      latestOrderDate: string;
    }>();

    orders.forEach(ord => {
      const key = (ord.customerPhone || ord.customerName || ord.id).toLowerCase().trim();
      if (!map.has(key)) {
        map.set(key, {
          name: ord.customerName || 'ग्राहक',
          phone: ord.customerPhone || 'N/A',
          email: ord.customerEmail || 'N/A',
          city: ord.customerCity || 'N/A',
          state: ord.customerState || 'N/A',
          address: ord.customerAddress || 'N/A',
          totalSpend: 0,
          orderCount: 0,
          latestOrderDate: ord.date
        });
      }

      const cust = map.get(key)!;
      cust.totalSpend += ord.total;
      cust.orderCount += 1;
    });

    return Array.from(map.values());
  }, [orders]);

  // Filtered Orders for the Financial Ledger Table
  const filteredOrders = useMemo(() => {
    return orders.filter(ord => {
      // Payout Filter
      if (payoutFilter === 'pending' && ord.payoutSettled) return false;
      if (payoutFilter === 'settled' && !ord.payoutSettled) return false;

      // Vendor Filter
      if (vendorFilter !== 'all') {
        const vId = ord.vendorIds?.[0] || ord.items[0]?.vendorId || 'VENDOR-8842';
        if (vId !== vendorFilter) return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchId = ord.id.toLowerCase().includes(q);
        const matchCust = (ord.customerName || '').toLowerCase().includes(q);
        const matchPhone = (ord.customerPhone || '').includes(q);
        const matchCity = (ord.customerCity || '').toLowerCase().includes(q);
        const matchSeller = ord.items.some(i => (i.sellerName || '').toLowerCase().includes(q));
        const matchItem = ord.items.some(i => i.name.toLowerCase().includes(q));
        return matchId || matchCust || matchPhone || matchCity || matchSeller || matchItem;
      }

      return true;
    });
  }, [orders, payoutFilter, vendorFilter, searchQuery]);

  // Settlement Handler
  const handleConfirmSettlement = () => {
    if (settlementModalOrder && onUpdateOrderSettlement) {
      onUpdateOrderSettlement(
        settlementModalOrder.id, 
        true, 
        customSettlementTxn || `UPI-SETTLE-${Math.floor(100000000000 + Math.random() * 900000000000)}`
      );
      setSettlementModalOrder(null);
      setCustomSettlementTxn('');
    }
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPasswordInput.trim().length < 4) {
      alert('पासवर्ड कम से कम 4 अक्षरों का होना चाहिए!');
      return;
    }
    safeStorage.set('quantum_master_admin_password', newPasswordInput.trim());
    setPasswordSuccessMsg('✅ मास्टर पासवर्ड सफलतापूर्वक बदल दिया गया है!');
    setNewPasswordInput('');
    setTimeout(() => setPasswordSuccessMsg(''), 4000);
  };

  // Export Financial CSV / JSON
  const handleExportFinancialData = () => {
    const exportData = {
      exportTimestamp: new Date().toISOString(),
      platformCommissionRate: `${commissionRate}%`,
      metrics,
      orders: orders.map(ord => {
        const comm = Math.round((ord.total * (ord.commissionPercent || commissionRate)) / 100);
        return {
          orderId: ord.id,
          date: ord.date,
          customer: ord.customerName,
          phone: ord.customerPhone,
          address: ord.customerAddress,
          seller: ord.items[0]?.sellerName || 'Vendor',
          totalPaid: ord.total,
          ownerCommission: comm,
          vendorPayoutDue: ord.total - comm,
          isPayoutSettled: Boolean(ord.payoutSettled),
          settlementTxnId: ord.settlementTxnId || 'N/A',
          status: ord.status
        };
      })
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `myshop-financial-ledger-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 font-['Outfit'] space-y-6">
      
      {/* Top Banner: Master Control Header */}
      <div className="bg-gradient-to-r from-slate-900 via-[#161d2b] to-slate-900 border border-orange-500/40 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600 via-amber-500 to-yellow-400 p-[2px] shadow-lg shadow-orange-950/50 flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-[#12161f] rounded-[14px] flex items-center justify-center text-orange-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  मालिक मास्टर कंट्रोल डैशबोर्ड
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs font-bold font-mono">
                  OWNER ADMIN
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                  🟢 Live Active
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                वेबसाइट की कुल बिक्री, शुद्ध कमाई, व्यापारी भुगतान (Vendor Payouts) और संपूर्ण ऑर्डर कंट्रोल का मास्टर लेजर।
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handleExportFinancialData}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-all cursor-pointer shadow-sm"
              title="पूरा वित्तीय लेजर JSON में डाउनलोड करें"
            >
              <Download className="w-3.5 h-3.5 text-orange-400" />
              <span>Export Ledger</span>
            </button>

            <button
              onClick={onNavigateToShop}
              className="px-3.5 py-2 rounded-xl bg-orange-600/90 hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-orange-950/40"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>ग्राहक स्टोर देखें</span>
            </button>

            <button
              onClick={onLogoutAdmin}
              className="px-3.5 py-2 rounded-xl bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-800/60 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              title="मास्टर एडमिन से बाहर निकलें"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>लॉगआउट</span>
            </button>
          </div>
        </div>

        {/* Quick Config Bar */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Sliders className="w-3.5 h-3.5 text-orange-400" />
            <span>प्लेटफ़ॉर्म मालिक कमीशन दर:</span>
            <div className="flex items-center gap-1">
              {[5, 8, 10, 12, 15].map(rate => (
                <button
                  key={rate}
                  onClick={() => handleSaveCommission(rate)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold transition-all cursor-pointer ${
                    commissionRate === rate
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>
            <span className="text-[11px] text-slate-500 ml-1">(वर्तमान: <strong className="text-white font-mono">{commissionRate}%</strong>)</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-[11px]">
            <span>पंजीकृत व्यापारी: <strong className="text-white font-bold">{registeredVendors.length}</strong></span>
            <span>कुल खरीदार: <strong className="text-white font-bold">{customerList.length}</strong></span>
            <span>लिस्टेड प्रोडक्ट्स: <strong className="text-white font-bold">{products.length}</strong></span>
          </div>
        </div>
      </div>

      {/* =============================================================== */}
      {/* 2. LIVE EARNINGS & FINANCIAL OVERVIEW CARDS (4 बड़े कार्ड्स)    */}
      {/* =============================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* CARD 1: कुल बिक्री (Total Gross Sales) */}
        <div className="bg-[#151c28] border border-slate-800 rounded-3xl p-5 shadow-xl relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">कुल बिक्री (Total Sales)</span>
            <div className="w-10 h-10 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-3xl sm:text-4xl font-mono font-black text-white tracking-tight">
              ₹{metrics.totalGrossSales.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>कुल <strong className="text-white font-bold">{metrics.totalOrdersCount}</strong> ऑर्डर्स से प्राप्त राशि</span>
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>सफल डिलीवरी: <strong className="text-emerald-400">{metrics.deliveredCount}</strong></span>
            <span>डिस्पैच: <strong className="text-sky-400">{metrics.dispatchedCount}</strong></span>
          </div>
        </div>

        {/* CARD 2: मालिक का शुद्ध कमीशन (Owner Net Profit) */}
        <div className="bg-[#151c28] border border-emerald-900/40 rounded-3xl p-5 shadow-xl relative overflow-hidden group hover:border-emerald-700/60 transition-all bg-gradient-to-b from-[#151c28] to-emerald-950/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>मालिक शुद्ध कमाई (Profit)</span>
            </span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-3xl sm:text-4xl font-mono font-black text-emerald-400 tracking-tight">
              ₹{metrics.ownerNetProfit.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-emerald-300/80 mt-1">
              {commissionRate}% फ़्लैट प्लेटफ़ॉर्म कमीशन पर शुद्ध मुनाफ़ा
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-emerald-900/50 flex items-center justify-between text-[11px] text-emerald-400/90">
            <span>कमीशन दर: <strong>{commissionRate}%</strong></span>
            <span>100% रिस्क-फ़्री रेवेन्यू</span>
          </div>
        </div>

        {/* CARD 3: व्यापारियों को देने वाला बकाया (Pending Vendor Payouts) */}
        <div className="bg-[#151c28] border border-amber-900/40 rounded-3xl p-5 shadow-xl relative overflow-hidden group hover:border-amber-700/60 transition-all bg-gradient-to-b from-[#151c28] to-amber-950/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">व्यापारी बकाया (Payouts Due)</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-3xl sm:text-4xl font-mono font-black text-amber-400 tracking-tight">
              ₹{metrics.pendingPayoutAmount.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-amber-300/80 mt-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span><strong className="text-white font-bold">{metrics.pendingOrdersCount}</strong> ऑर्डर्स का सेटलमेंट बाकी</span>
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-amber-900/50 flex items-center justify-between text-[11px] text-amber-400/90">
            <span>चुकता हुआ: <strong>₹{metrics.settledPayoutAmount.toLocaleString('en-IN')}</strong></span>
            <button 
              onClick={() => {
                setSelectedVendorForSettlementModal(null);
                setIsVendorSettlementModalOpen(true);
              }}
              className="text-amber-300 underline font-bold cursor-pointer hover:text-white"
            >
              सेट करें →
            </button>
          </div>
        </div>

        {/* CARD 4: कुल पूर्ण ऑर्डर्स (Total Orders Count) */}
        <div className="bg-[#151c28] border border-slate-800 rounded-3xl p-5 shadow-xl relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">कुल पूर्ण ऑर्डर्स (Orders)</span>
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-3xl sm:text-4xl font-mono font-black text-sky-400 tracking-tight">
              {metrics.totalOrdersCount} <span className="text-base text-slate-400 font-normal font-sans">ऑर्डर्स</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {metrics.pendingDispatchCount} पेंडिंग पैकिंग / कूरियर डिस्पैच
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>डिलीवर: <strong className="text-emerald-400 font-mono">{metrics.deliveredCount}</strong></span>
            <span>चुकता भुगतान: <strong className="text-emerald-400 font-mono">{metrics.settledOrdersCount}</strong></span>
          </div>
        </div>

      </div>

      {/* =============================================================== */}
      {/* 3. NAVIGATION TABS (लेजर, व्यापारी डायरेक्टरी, कस्टमर, सेटिंग्स) */}
      {/* =============================================================== */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('financial_ledger')}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'financial_ledger'
              ? 'bg-orange-600 text-white shadow-lg shadow-orange-950/40'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <ArrowRightLeft className="w-4 h-4" />
          <span>सम्पूर्ण ऑर्डर व व्यापारी ब्रेकडाउन ({orders.length})</span>
          {metrics.pendingOrdersCount > 0 && (
            <span className="px-2 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
              {metrics.pendingOrdersCount} बकाया
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('vendor_directory')}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'vendor_directory'
              ? 'bg-orange-600 text-white shadow-lg shadow-orange-950/40'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>पंजीकृत व्यापारी डायरेक्टरी ({registeredVendors.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('customer_crm')}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'customer_crm'
              ? 'bg-orange-600 text-white shadow-lg shadow-orange-950/40'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>ग्राहक डेटाबेस CRM ({customerList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('payment_settings')}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'payment_settings'
              ? 'bg-orange-600 text-white shadow-lg shadow-orange-950/40'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <CreditCard className="w-4 h-4 text-amber-400" />
          <span>लाइव पेमेंट रिसीवर कंट्रोल ⚙️</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'settings'
              ? 'bg-orange-600 text-white shadow-lg shadow-orange-950/40'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <Key className="w-4 h-4" />
          <span>पासवर्ड व सुरक्षा सेटिंग्स</span>
        </button>
      </div>

      {/* =============================================================== */}
      {/* TAB 1: सम्पूर्ण ऑर्डर व व्यापारी ब्रेकडाउन लेजर टेबल (FINANCIAL)   */}
      {/* =============================================================== */}
      {activeTab === 'financial_ledger' && (
        <div className="space-y-4">
          
          {/* Search & Filter Bar */}
          <div className="bg-[#151c28] border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-3">
            
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ऑर्डर ID, ग्राहक, मोबाइल, शहर या व्यापारी का नाम खोजें..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Payout Status Tabs */}
              <div className="flex items-center bg-slate-900 rounded-xl p-1 border border-slate-700">
                <button
                  onClick={() => setPayoutFilter('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    payoutFilter === 'all' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  सभी ({orders.length})
                </button>
                <button
                  onClick={() => setPayoutFilter('pending')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    payoutFilter === 'pending' ? 'bg-amber-500 text-slate-950 font-black' : 'text-amber-400 hover:text-amber-300'
                  }`}
                >
                  <span>बकाया ({metrics.pendingOrdersCount})</span>
                </button>
                <button
                  onClick={() => setPayoutFilter('settled')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    payoutFilter === 'settled' ? 'bg-emerald-600 text-white' : 'text-emerald-400 hover:text-emerald-300'
                  }`}
                >
                  चुकता ({metrics.settledOrdersCount})
                </button>
              </div>

              {/* Filter by Vendor */}
              <select
                value={vendorFilter}
                onChange={(e) => setVendorFilter(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-orange-500 cursor-pointer"
              >
                <option value="all">सभी व्यापारी (All Vendors)</option>
                {registeredVendors.map(v => (
                  <option key={v.vendorId} value={v.vendorId}>{v.shopName}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Detailed Ledger Cards / Table */}
          {filteredOrders.length === 0 ? (
            <div className="bg-[#151c28] border border-slate-800 rounded-3xl p-12 text-center text-slate-400">
              <ArrowRightLeft className="w-12 h-12 mx-auto text-slate-600 mb-3" />
              <h3 className="text-base font-bold text-white">कोई ऑर्डर रिकॉर्ड नहीं मिला</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                {searchQuery ? `"${searchQuery}" के लिए कोई परिणाम नहीं मिला।` : 'वर्तमान में इस फ़िल्टर में कोई ऑर्डर दर्ज नहीं है।'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredOrders.map(order => {
                const currentCommissionPercent = order.commissionPercent || commissionRate;
                const ownerCommission = Math.round((order.total * currentCommissionPercent) / 100);
                const vendorPayable = order.total - ownerCommission;
                const primarySellerName = order.items[0]?.sellerName || 'अमन इलेक्ट्रॉनिक्स डिजिटल हब';
                const sellerPhone = order.items[0]?.sellerPhone || '+91 98765 43210';
                const vendorUpi = order.vendorUpi || 'amankumar@okaxis';

                return (
                  <div
                    key={order.id}
                    className={`bg-[#151c28] border rounded-2xl p-4 sm:p-5 shadow-xl transition-all ${
                      order.payoutSettled 
                        ? 'border-slate-800/80 bg-slate-900/40' 
                        : 'border-amber-500/40 bg-gradient-to-r from-[#151c28] via-[#161d2b] to-[#151c28]'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      
                      {/* 1. Order & Customer Info */}
                      <div className="space-y-1.5 flex-1 min-w-[240px]">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-sm font-black text-white bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700">
                            {order.id}
                          </span>
                          <span className="text-xs text-slate-400">{order.date}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            order.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                            order.status === 'Dispatched' ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30' :
                            'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}>
                            {order.status}
                          </span>
                        </div>

                        <div className="text-xs">
                          <p className="font-extrabold text-slate-200">
                            👤 ग्राहक: <span className="text-white">{order.customerName || 'Customer'}</span>
                            {order.customerPhone && (
                              <span className="text-sky-400 font-mono ml-2 font-bold">{order.customerPhone}</span>
                            )}
                          </p>
                          <p className="text-slate-400 text-[11px] mt-0.5 line-clamp-1">
                            📍 {order.customerAddress}
                          </p>
                        </div>
                      </div>

                      {/* 2. Vendor / Seller Info */}
                      <div className="space-y-1 bg-slate-900/90 rounded-xl p-2.5 border border-slate-800 text-xs min-w-[220px]">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">विक्रेता (Vendor)</span>
                          <span className="text-[10px] font-mono text-orange-400 font-bold">{order.vendorIds?.[0] || 'VENDOR-8842'}</span>
                        </div>
                        <p className="font-bold text-white text-xs truncate">
                          🏢 {primarySellerName}
                        </p>
                        <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800">
                          <span className="text-slate-400">UPI ID:</span>
                          <button
                            onClick={() => handleCopy(vendorUpi, `upi-${order.id}`)}
                            className="font-mono text-sky-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <span>{vendorUpi}</span>
                            {copiedText === `upi-${order.id}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </div>
                      </div>

                      {/* 3. Financial Breakdown: Total | Owner Cut | Net Payable */}
                      <div className="flex items-center gap-3 bg-slate-950/80 rounded-xl p-3 border border-slate-800 shrink-0">
                        {/* Total Payment */}
                        <div className="text-center px-2">
                          <span className="text-[10px] font-bold text-slate-400 block uppercase">कुल पेमेंट</span>
                          <span className="text-sm sm:text-base font-mono font-black text-white">
                            ₹{order.total.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[9px] text-slate-500 block">{order.paymentMethod.slice(0, 10)}...</span>
                        </div>

                        <div className="h-8 w-[1px] bg-slate-800"></div>

                        {/* Owner Commission Cut */}
                        <div className="text-center px-2">
                          <span className="text-[10px] font-bold text-emerald-400 block uppercase">मालिक कमीशन ({currentCommissionPercent}%)</span>
                          <span className="text-sm sm:text-base font-mono font-black text-emerald-400">
                            +₹{ownerCommission.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[9px] text-emerald-500/80 block">शुद्ध मुनाफ़ा</span>
                        </div>

                        <div className="h-8 w-[1px] bg-slate-800"></div>

                        {/* Net Vendor Payout Due */}
                        <div className="text-center px-2">
                          <span className="text-[10px] font-bold text-amber-400 block uppercase">व्यापारी को देय</span>
                          <span className="text-sm sm:text-base font-mono font-black text-amber-400">
                            ₹{vendorPayable.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[9px] text-amber-500/80 block">
                            {order.payoutSettled ? '✅ चुकता' : '⏳ बाकी'}
                          </span>
                        </div>
                      </div>

                      {/* 4. Settlement Action Button */}
                      <div className="flex flex-col sm:flex-row lg:flex-col items-end justify-center gap-2 shrink-0">
                        {order.payoutSettled ? (
                          <div className="flex items-center gap-2">
                            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-1.5">
                              <CheckCheck className="w-3.5 h-3.5" />
                              <span>सेटलमेंट पूर्ण (Paid)</span>
                            </div>
                            <button
                              onClick={() => onUpdateOrderSettlement && onUpdateOrderSettlement(order.id, false)}
                              className="text-[10px] text-slate-500 hover:text-red-400 underline cursor-pointer"
                              title="सेटलमेंट पूर्ववत करें"
                            >
                              Undo
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            {/* Direct UPI Pay Link */}
                            <a
                              href={`upi://pay?pa=${encodeURIComponent(vendorUpi)}&pn=${encodeURIComponent(primarySellerName)}&am=${vendorPayable}&cu=INR&tn=${encodeURIComponent(`MyShop Payout Order ${order.id}`)}`}
                              className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1 shadow-sm transition-all cursor-pointer active:scale-95"
                              title="UPI ऐप में सीधे भुगतान खोलें"
                            >
                              <Wallet className="w-3 h-3" />
                              <span>Pay UPI</span>
                            </a>

                            <button
                              onClick={() => {
                                setSettlementModalOrder(order);
                                setCustomSettlementTxn(`UPI-SETTLE-${Math.floor(100000000000 + Math.random() * 900000000000)}`);
                              }}
                              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md shadow-emerald-950/40 cursor-pointer transition-all active:scale-95"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Mark Settled</span>
                            </button>
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedSlipOrder(order)}
                            className="text-[11px] font-bold text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                          >
                            <Printer className="w-3 h-3 text-orange-400" />
                            <span>Slip / Invoice</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      )}

      {/* =============================================================== */}
      {/* TAB 2: पंजीकृत व्यापारी डायरेक्टरी (VENDOR DIRECTORY)          */}
      {/* =============================================================== */}
      {activeTab === 'vendor_directory' && (
        <div className="space-y-4">
          <div className="bg-[#151c28] border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">पंजीकृत व्यापारी डायरेक्टरी (Registered Vendors)</h3>
              <p className="text-xs text-slate-400">वेबसाइट पर लिस्टेड सभी सेलर्स, उनकी कुल बिक्री और पेंडिंग पेआउट्स का विवरण।</p>
            </div>
            <span className="px-3 py-1 rounded-xl bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30">
              {registeredVendors.length} सक्रिय व्यापारी
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {registeredVendors.map(vendor => (
              <div key={vendor.vendorId} className="bg-[#151c28] border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
                
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-black text-sm shrink-0">
                      {vendor.shopName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-1.5">
                        <span>{vendor.shopName}</span>
                        <span className="text-xs text-emerald-400" title="वेरिफाइड">✅</span>
                      </h4>
                      <p className="text-xs text-slate-400">मालिक: <strong className="text-slate-200">{vendor.sellerName}</strong></p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-md bg-slate-800 text-[11px] font-mono text-slate-300 border border-slate-700">
                    {vendor.vendorId}
                  </span>
                </div>

                {/* Contact & Banking */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-500 block">संपर्क नंबर</span>
                    <a href={`tel:${vendor.phone}`} className="text-sky-400 font-bold font-mono hover:underline truncate block">
                      {vendor.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">UPI / बैंक सेटलमेंट</span>
                    <span className="text-emerald-400 font-bold font-mono truncate block">
                      {vendor.upi}
                    </span>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-slate-800 text-[11px] text-slate-400">
                    📍 {vendor.city}
                  </div>
                </div>

                {/* Sales & Commission Summary */}
                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">लिस्टेड सामान</span>
                    <span className="text-sm font-bold text-white">{vendor.productCount} आइटम्स</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">कुल बिक्री</span>
                    <span className="text-sm font-mono font-black text-orange-400">₹{vendor.grossSales.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">मालिक को दिया</span>
                    <span className="text-sm font-mono font-black text-emerald-400">₹{vendor.commissionPaidToOwner.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Payout Status & Settle Action */}
                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/80">
                  <div className="text-slate-400">
                    बकाया भुगतान: <strong className="text-amber-400 font-mono">₹{vendor.payoutPending.toLocaleString('en-IN')}</strong>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">
                      चुकता: <strong className="text-emerald-400 font-mono">₹{vendor.payoutSettled.toLocaleString('en-IN')}</strong>
                    </span>
                    {vendor.payoutPending > 0 ? (
                      <button
                        onClick={() => {
                          setSelectedVendorForSettlementModal(vendor.vendorId);
                          setIsVendorSettlementModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-[10px] font-black cursor-pointer shadow-sm transition-all active:scale-95"
                      >
                        पेआउट सेटल करें →
                      </button>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
                        ✓ चुकता
                      </span>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* TAB 3: ग्राहक डेटाबेस CRM (CUSTOMER DATABASE)                  */}
      {/* =============================================================== */}
      {activeTab === 'customer_crm' && (
        <div className="space-y-4">
          <div className="bg-[#151c28] border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">ग्राहक डेटाबेस (Customer Order Records)</h3>
              <p className="text-xs text-slate-400">वेबसाइट से सामान खरीदने वाले सभी भारतीय ग्राहकों की सूची।</p>
            </div>
            <span className="px-3 py-1 rounded-xl bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30">
              {customerList.length} ग्राहक दर्ज
            </span>
          </div>

          <div className="bg-[#151c28] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-800">
                  <tr>
                    <th className="p-3.5">ग्राहक का नाम</th>
                    <th className="p-3.5">मोबाइल नंबर</th>
                    <th className="p-3.5">शहर / राज्य</th>
                    <th className="p-3.5">डिलीवरी पता</th>
                    <th className="p-3.5 text-center">कुल ऑर्डर्स</th>
                    <th className="p-3.5 text-right">कुल खर्च</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300">
                  {customerList.map((cust, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3.5 font-bold text-white">
                        {cust.name}
                      </td>
                      <td className="p-3.5 font-mono text-sky-400 font-bold">
                        <a href={`tel:${cust.phone}`} className="hover:underline">
                          {cust.phone}
                        </a>
                      </td>
                      <td className="p-3.5 text-slate-300">
                        {cust.city}, {cust.state}
                      </td>
                      <td className="p-3.5 text-slate-400 max-w-xs truncate" title={cust.address}>
                        {cust.address}
                      </td>
                      <td className="p-3.5 text-center font-bold text-white">
                        {cust.orderCount}
                      </td>
                      <td className="p-3.5 text-right font-mono font-black text-emerald-400 text-sm">
                        ₹{cust.totalSpend.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =============================================================== */}
      {/* TAB 4: पासवर्ड व सुरक्षा सेटिंग्स (SETTINGS & PASSWORD CHANGE)    */}
      {/* =============================================================== */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Change Master Password */}
          <div className="bg-[#151c28] border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">मास्टर एडमिन पासवर्ड बदलें</h3>
                <p className="text-xs text-slate-400">सुरक्षा हेतु अपना नया सीक्रेट पासवर्ड सेट करें।</p>
              </div>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  नया मास्टर पासवर्ड (New Master Password)
                </label>
                <input
                  type="password"
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  placeholder="उदा. MyStore@Secret2026"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500"
                  required
                />
                <p className="text-[11px] text-slate-500 mt-1">पासवर्ड को सुरक्षित और अत्यंत गोपनीय रखें।</p>
              </div>

              {passwordSuccessMsg && (
                <div className="p-3 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 font-bold">
                  {passwordSuccessMsg}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-orange-950/40 transition-all cursor-pointer"
              >
                नया पासवर्ड सुरक्षित करें (Save Password)
              </button>
            </form>
          </div>

          {/* Commission & Business Rule Guide */}
          <div className="bg-[#151c28] border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">प्लेटफ़ॉर्म बिज़नेस मॉडल</h3>
                <p className="text-xs text-slate-400">वेबसाइट ओनर की कमाई का हिसाब-किताब।</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed bg-slate-900/70 p-4 rounded-2xl border border-slate-800">
              <p>
                • <strong>कमीशन दर ({commissionRate}%):</strong> ग्राहक जब सामान खरीदता है, तो कुल देय राशि से {commissionRate}% मालिक (वेबसाइट ओनर) के खाते में सुरक्षित लाभ के रूप में जुड़ता है।
              </p>
              <p>
                • <strong>व्यापारी भुगतान (Vendor Payout):</strong> बची हुई {100 - commissionRate}% राशि संबंधित व्यापारी (Vendor) को उनके UPI या बैंक खाते में ट्रांसफर करनी होती है।
              </p>
              <p>
                • <strong>मार्किंग सेटलमेंट:</strong> व्यापारी को पैसे भेजने के बाद 'Mark Settled' पर क्लिक करके UTR दर्ज करें ताकि हिसाब हमेशा पारदर्शी रहे।
              </p>
            </div>
          </div>

        </div>
      )}

      {/* =============================================================== */}
      {/* TAB 5: LIVE PAYMENT ROUTER & RECEIVER CONTROL ENGINE             */}
      {/* =============================================================== */}
      {activeTab === 'payment_settings' && (
        <AdminPaymentRouterControl />
      )}

      {/* =============================================================== */}
      {/* SETTLEMENT CONFIRMATION MODAL                                    */}
      {/* =============================================================== */}
      {settlementModalOrder && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#161d2b] border border-slate-700 rounded-3xl w-full max-w-md p-6 text-white shadow-2xl animate-in zoom-in-95 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">व्यापारी को भुगतान कन्फर्म करें</h3>
                <p className="text-xs text-slate-400">Order #{settlementModalOrder.id}</p>
              </div>
            </div>

            <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">विक्रेता:</span>
                <span className="font-bold text-white">{settlementModalOrder.items[0]?.sellerName || 'Vendor'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">UPI ID:</span>
                <span className="font-mono text-sky-400 font-bold">{settlementModalOrder.vendorUpi || 'amankumar@okaxis'}</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                <span className="text-slate-400">भेजने वाली कुल राशि:</span>
                <span className="font-mono text-base font-black text-amber-400">
                  ₹{(settlementModalOrder.total - Math.round((settlementModalOrder.total * (settlementModalOrder.commissionPercent || commissionRate)) / 100)).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                UPI ट्रांसफर UTR / Txn Reference ID
              </label>
              <input
                type="text"
                value={customSettlementTxn}
                onChange={(e) => setCustomSettlementTxn(e.target.value)}
                placeholder="UPI-123456789012"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                onClick={() => setSettlementModalOrder(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
              >
                रद्द करें
              </button>
              <button
                onClick={handleConfirmSettlement}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/40 cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>भुगतान मार्क करें (Settled)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delivery Slip Modal */}
      {selectedSlipOrder && (
        <DeliverySlipModal
          order={selectedSlipOrder}
          isOpen={selectedSlipOrder !== null}
          onClose={() => setSelectedSlipOrder(null)}
        />
      )}

      {/* Dedicated Comprehensive Vendor Settlement Modal */}
      <VendorSettlementModal
        isOpen={isVendorSettlementModalOpen}
        onClose={() => {
          setIsVendorSettlementModalOpen(false);
          setSelectedVendorForSettlementModal(null);
        }}
        orders={orders}
        commissionRate={commissionRate}
        registeredVendors={registeredVendors}
        onUpdateOrderSettlement={onUpdateOrderSettlement}
        initialSelectedVendorId={selectedVendorForSettlementModal}
      />

    </div>
  );
};
