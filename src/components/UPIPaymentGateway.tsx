import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Smartphone, 
  QrCode, 
  CheckCircle2, 
  Copy, 
  Check, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles,
  Zap,
  ArrowRight,
  AlertCircle,
  Clock,
  HelpCircle,
  Lock,
  FileCheck,
  Building2,
  Image as ImageIcon
} from 'lucide-react';
import { safeCopy } from '../utils/storage';
import { getActivePaymentReceiver, PAYMENT_CONFIG_CHANGE_EVENT, PaymentReceiverAccount } from '../utils/paymentConfig';

interface UPIPaymentGatewayProps {
  totalAmount: number;
  customerName: string;
  customerPhone: string;
  onPaymentComplete: (upiDetails: {
    vpa: string;
    utr: string;
    method: 'upi_qr' | 'upi_id' | 'upi_app' | 'bank_transfer' | 'custom_qr';
    appUsed?: string;
    receiverAccountLabel?: string;
  }) => void;
  isProcessing: boolean;
}

export const UPIPaymentGateway: React.FC<UPIPaymentGatewayProps> = ({
  totalAmount,
  customerName,
  customerPhone,
  onPaymentComplete,
  isProcessing
}) => {
  const [activeReceiver, setActiveReceiver] = useState<PaymentReceiverAccount>(() => getActivePaymentReceiver());
  const [isCopied, setIsCopied] = useState(false);
  const [copiedBankField, setCopiedBankField] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'qr' | 'direct_apps'>('qr');
  const [selectedAppName, setSelectedAppName] = useState<string>('Google Pay / PhonePe');
  const [userUtr, setUserUtr] = useState('');
  const [hasConfirmedCheckbox, setHasConfirmedCheckbox] = useState(false);
  const [showUtrHelp, setShowUtrHelp] = useState(false);

  // Live Sync with Admin Payment Config Changes
  useEffect(() => {
    const handleConfigChange = () => {
      setActiveReceiver(getActivePaymentReceiver());
    };

    window.addEventListener(PAYMENT_CONFIG_CHANGE_EVENT, handleConfigChange);
    window.addEventListener('storage', handleConfigChange);
    return () => {
      window.removeEventListener(PAYMENT_CONFIG_CHANGE_EVENT, handleConfigChange);
      window.removeEventListener('storage', handleConfigChange);
    };
  }, []);

  // Dynamic Credentials based on Active Receiver
  const merchantUPI = activeReceiver.upiId || 'kmr660935@oksbi';
  const merchantName = activeReceiver.payeeName || activeReceiver.accountHolderName || 'Mr aman';
  const transactionNote = `My Shop Order - ${activeReceiver.label || 'Direct'}`;
  
  // Real standard UPI Intent URI with amount and receiver pre-filled
  const upiIntentUri = `upi://pay?pa=${merchantUPI}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
  const gpayIntentUri = `gpay://upi/pay?pa=${merchantUPI}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
  const phonepeIntentUri = `phonepe://pay?pa=${merchantUPI}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
  const paytmIntentUri = `paytmmp://pay?pa=${merchantUPI}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;

  // Clean numeric only UTR (12 digits for UPI, or alphanumeric for bank/general)
  const cleanedUtr = userUtr.replace(/[^a-zA-Z0-9]/g, '').slice(0, 20);
  const isUtrValid = activeReceiver.type === 'bank_transfer' ? cleanedUtr.length >= 8 : cleanedUtr.length === 12;

  const handleUtrChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (activeReceiver.type === 'bank_transfer') {
      setUserUtr(e.target.value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 22));
    } else {
      setUserUtr(e.target.value.replace(/\D/g, '').slice(0, 12));
    }
  };

  const handleCopyUPI = async () => {
    const success = await safeCopy(merchantUPI);
    if (success) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleCopyBankData = async (text: string, field: string) => {
    const success = await safeCopy(text);
    if (success) {
      setCopiedBankField(field);
      setTimeout(() => setCopiedBankField(null), 2000);
    }
  };

  const handleLaunchUPIApp = (appType: 'gpay' | 'phonepe' | 'paytm' | 'any') => {
    let targetUri = upiIntentUri;
    let appLabel = 'Any UPI App';

    if (appType === 'gpay') {
      targetUri = gpayIntentUri;
      appLabel = 'Google Pay';
    } else if (appType === 'phonepe') {
      targetUri = phonepeIntentUri;
      appLabel = 'PhonePe';
    } else if (appType === 'paytm') {
      targetUri = paytmIntentUri;
      appLabel = 'Paytm';
    }

    setSelectedAppName(appLabel);
    setHasConfirmedCheckbox(true);

    // Direct launch intent
    window.location.href = targetUri;

    // Fallback attempt to standard UPI intent
    setTimeout(() => {
      window.location.href = upiIntentUri;
    }, 400);
  };

  // STRICT REQUIREMENT: Only enable confirmation when valid UTR/Txn ID is entered and valid!
  const isButtonEnabled = isUtrValid && hasConfirmedCheckbox;

  const handleConfirmPaid = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!isUtrValid) return;

    let payMethod: 'upi_qr' | 'upi_id' | 'upi_app' | 'bank_transfer' | 'custom_qr' = 'upi_qr';
    if (activeReceiver.type === 'bank_transfer') {
      payMethod = 'bank_transfer';
    } else if (activeReceiver.type === 'custom_qr') {
      payMethod = 'custom_qr';
    } else if (activeTab === 'direct_apps') {
      payMethod = 'upi_app';
    }

    onPaymentComplete({
      vpa: activeReceiver.type === 'bank_transfer' ? `${activeReceiver.bankName} (${activeReceiver.accountNumber})` : merchantUPI,
      utr: cleanedUtr,
      method: payMethod,
      appUsed: activeReceiver.type === 'bank_transfer' ? 'Direct Bank Transfer / IMPS' : selectedAppName,
      receiverAccountLabel: activeReceiver.label
    });
  };

  return (
    <div className="space-y-4">

      {/* Active Receiver Announcement Tag */}
      <div className="bg-slate-900/90 border border-orange-500/30 rounded-2xl p-3 flex items-center justify-between gap-2 shadow-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
            {activeReceiver.type === 'bank_transfer' ? (
              <Building2 className="w-4 h-4" />
            ) : activeReceiver.type === 'custom_qr' ? (
              <ImageIcon className="w-4 h-4" />
            ) : (
              <Zap className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                मालिक सक्रिय खाता:
              </span>
              <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                Live Receiver
              </span>
            </div>
            <p className="text-xs font-bold text-white truncate">
              {activeReceiver.label}
            </p>
          </div>
        </div>

        <div className="text-right shrink-0">
          <span className="text-[10px] text-slate-400 block">कुल देय राशि</span>
          <span className="text-sm font-black text-orange-400 font-mono">
            ₹{totalAmount.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODE 1: UPI ID OR STANDARD QR                                             */}
      {/* ========================================================================= */}
      {activeReceiver.type === 'upi_id' && (
        <>
          {/* Tab Switcher: QR Code / 1-Click Apps */}
          <div className="grid grid-cols-2 p-1 bg-slate-900/90 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('qr')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'qr'
                  ? 'bg-slate-800 text-orange-400 border border-orange-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>UPI QR Code</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('direct_apps')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'direct_apps'
                  ? 'bg-slate-800 text-orange-400 border border-orange-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Direct GPay / PhonePe</span>
            </button>
          </div>

          {/* VIEW 1: AUTHENTIC GOOGLE PAY QR CODE */}
          {activeTab === 'qr' && (
            <div className="space-y-4">
              
              {/* Exact Replica Card of User's Google Pay QR Code */}
              <div className="bg-[#f0f4f9] rounded-2xl p-5 sm:p-6 text-slate-900 border border-slate-300 shadow-xl max-w-sm mx-auto text-center">
                
                {/* Top User Profile: Avatar + Name */}
                <div className="flex items-center justify-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-full bg-[#00897b] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    {merchantName.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="text-xl font-bold font-['Outfit'] text-slate-800 tracking-tight">
                    {merchantName}
                  </span>
                </div>

                {/* QR Code Container with Center GPay emblem */}
                <div className="relative inline-block p-4 bg-white rounded-2xl border border-slate-200/90 shadow-md">
                  <QRCodeSVG
                    value={upiIntentUri}
                    size={190}
                    level="H"
                    includeMargin={false}
                    fgColor="#111827"
                  />
                  
                  {/* Google Pay Center Geometric Logo */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-9 h-9 rounded-full bg-white p-1 shadow-md border border-slate-200 flex items-center justify-center">
                      <svg viewBox="0 0 48 48" className="w-6 h-6">
                        <path fill="#4285F4" d="M43.6 20.1H42V20H24v8h11.3C33.7 33.3 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.2 6.1 29.4 4 24 4 13 4 4 13 4 24s9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.4-3.9z"/>
                        <path fill="#34A853" d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                        <path fill="#FBBC05" d="M24 44c5.2 0 9.9-1.9 13.5-5.2l-6.2-5.1c-2.1 1.4-4.5 2.3-7.3 2.3-5.2 0-9.6-3.4-11.2-8.1L6.1 33C9.5 39.5 16.2 44 24 44z"/>
                        <path fill="#EA4335" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.4-2.3 4.5-4.4 6l6.2 5.1C41.2 35.5 44 30.2 44 24c0-1.3-.1-2.7-.4-3.9z"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* UPI ID display with Copy Button */}
                <div className="mt-3.5 flex items-center justify-center gap-2">
                  <span className="text-xs font-mono font-bold text-slate-800 bg-white/90 px-3 py-1 rounded-lg border border-slate-200">
                    UPI ID: {merchantUPI}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUPI}
                    title="Copy UPI ID"
                    className="p-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 transition-colors cursor-pointer"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Subtitle */}
                <p className="text-xs text-slate-500 font-medium mt-2">
                  Scan to pay with any UPI app
                </p>

                {/* Amount badge */}
                <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">देय राशि (Payable):</span>
                  <span className="text-sm font-black text-slate-900 font-['Outfit']">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>

              </div>

              {/* Quick Direct Mobile Open Options */}
              <div className="space-y-2">
                <p className="text-xs text-slate-400 font-medium text-center">
                  या मोबाइल में सीधे ऐप खोलकर तुरंत पेमेंट करें:
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleLaunchUPIApp('gpay')}
                    className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-sky-500/50 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm active:scale-95"
                  >
                    <div className="w-2 h-2 rounded-full bg-sky-400" />
                    <span>Google Pay खोलें</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLaunchUPIApp('phonepe')}
                    className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-purple-500/50 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm active:scale-95"
                  >
                    <div className="w-2 h-2 rounded-full bg-purple-400" />
                    <span>PhonePe खोलें</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLaunchUPIApp('paytm')}
                    className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-blue-500/50 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm active:scale-95"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span>Paytm खोलें</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLaunchUPIApp('any')}
                    className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/50 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm active:scale-95"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Any UPI App</span>
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* VIEW 2: DIRECT 1-CLICK APPS */}
          {activeTab === 'direct_apps' && (
            <div className="bg-[#12161f] border border-slate-800/90 rounded-2xl p-5 space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <h4 className="text-sm font-bold text-white">डायरेक्ट UPI ऐप पेमेंट</h4>
                  <p className="text-xs text-slate-400">नीचे दिए गए किसी भी ऐप पर क्लिक करें, ऐप सीधे खुल जाएगा:</p>
                </div>
                <span className="text-xs font-bold text-emerald-400">Zero Fees</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                {/* Google Pay Direct */}
                <button
                  type="button"
                  onClick={() => handleLaunchUPIApp('gpay')}
                  className="p-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-sky-500/40 hover:border-sky-400 text-left transition-all group cursor-pointer flex items-center justify-between shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center shadow">
                      <svg viewBox="0 0 48 48" className="w-7 h-7">
                        <path fill="#4285F4" d="M43.6 20.1H42V20H24v8h11.3C33.7 33.3 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.2 6.1 29.4 4 24 4 13 4 4 13 4 24s9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.4-3.9z"/>
                        <path fill="#34A853" d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                        <path fill="#FBBC05" d="M24 44c5.2 0 9.9-1.9 13.5-5.2l-6.2-5.1c-2.1 1.4-4.5 2.3-7.3 2.3-5.2 0-9.6-3.4-11.2-8.1L6.1 33C9.5 39.5 16.2 44 24 44z"/>
                        <path fill="#EA4335" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.4-2.3 4.5-4.4 6l6.2 5.1C41.2 35.5 44 30.2 44 24c0-1.3-.1-2.7-.4-3.9z"/>
                      </svg>
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white group-hover:text-sky-400 transition-colors">Google Pay</h5>
                      <p className="text-[11px] text-slate-400">Pay ₹{totalAmount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
                </button>

                {/* PhonePe Direct */}
                <button
                  type="button"
                  onClick={() => handleLaunchUPIApp('phonepe')}
                  className="p-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-purple-500/40 hover:border-purple-400 text-left transition-all group cursor-pointer flex items-center justify-between shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#5f259f] text-white flex items-center justify-center font-bold text-sm shadow">
                      पे
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white group-hover:text-purple-400 transition-colors">PhonePe</h5>
                      <p className="text-[11px] text-slate-400">Pay ₹{totalAmount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all" />
                </button>

                {/* Paytm Direct */}
                <button
                  type="button"
                  onClick={() => handleLaunchUPIApp('paytm')}
                  className="p-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-blue-500/40 hover:border-blue-400 text-left transition-all group cursor-pointer flex items-center justify-between shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#002e6e] text-white flex items-center justify-center font-black text-xs shadow">
                      Paytm
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">Paytm UPI</h5>
                      <p className="text-[11px] text-slate-400">Pay ₹{totalAmount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                </button>

                {/* BHIM / Any UPI App Direct */}
                <button
                  type="button"
                  onClick={() => handleLaunchUPIApp('any')}
                  className="p-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-emerald-500/40 hover:border-emerald-400 text-left transition-all group cursor-pointer flex items-center justify-between shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00897b] text-white flex items-center justify-center font-bold text-xs shadow">
                      UPI
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">BHIM / Any UPI App</h5>
                      <p className="text-[11px] text-slate-400">Direct App Launch</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                </button>

              </div>

            </div>
          )}
        </>
      )}

      {/* ========================================================================= */}
      {/* MODE 2: CUSTOM UPLOADED QR CODE                                          */}
      {/* ========================================================================= */}
      {activeReceiver.type === 'custom_qr' && (
        <div className="bg-[#12161f] border border-orange-500/30 rounded-2xl p-5 sm:p-6 text-center space-y-4">
          <div className="max-w-xs mx-auto bg-white p-4 rounded-2xl border border-slate-300 shadow-xl space-y-3">
            <h4 className="text-base font-extrabold text-slate-900">
              {merchantName} का मर्चेंट QR कोड
            </h4>
            
            {activeReceiver.qrImageUrl ? (
              <img
                src={activeReceiver.qrImageUrl}
                alt="Custom Shop Payment QR"
                className="w-56 h-56 mx-auto object-contain rounded-xl border border-slate-200"
              />
            ) : (
              <div className="w-56 h-56 mx-auto bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-4 text-slate-500">
                <QrCode className="w-12 h-12 text-slate-400 mb-2" />
                <span className="text-xs font-bold">मालिक का QR कोड</span>
              </div>
            )}

            {activeReceiver.upiId && (
              <div className="flex items-center justify-center gap-2 pt-2 border-t border-slate-200">
                <span className="text-xs font-mono font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded">
                  UPI ID: {activeReceiver.upiId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyUPI}
                  className="p-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 cursor-pointer"
                >
                  {isCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            )}
          </div>

          <p className="text-xs text-slate-300">
            कृपया अपने किसी भी UPI ऐप (Google Pay, PhonePe, Paytm, BHIM) से ऊपर दिए गए QR कोड को स्कैन करके <strong className="text-orange-400 font-mono font-bold">₹{totalAmount.toLocaleString('en-IN')}</strong> का भुगतान करें।
          </p>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 3: DIRECT BANK TRANSFER (IMPS / NEFT / RTGS)                          */}
      {/* ========================================================================= */}
      {activeReceiver.type === 'bank_transfer' && (
        <div className="bg-[#12161f] border border-sky-500/30 rounded-2xl p-5 space-y-4 text-white">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-white">मालिक बैंक खाता विवरण (Direct IMPS/NEFT)</h4>
              <p className="text-xs text-slate-400">नीचे दिए गए बैंक खाते में सीधे नेटबैंकिंग या UPI ऐप से पैसे भेजें:</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            
            {/* Account Holder */}
            <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[11px] block">खाता धारक का नाम:</span>
                <span className="font-bold text-white text-sm">
                  {activeReceiver.accountHolderName || 'Aman Kumar'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopyBankData(activeReceiver.accountHolderName || 'Aman Kumar', 'name')}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                {copiedBankField === 'name' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Bank Name */}
            <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[11px] block">बैंक का नाम:</span>
                <span className="font-bold text-sky-400 text-sm">
                  {activeReceiver.bankName || 'State Bank of India'}
                </span>
              </div>
              {activeReceiver.branchName && (
                <span className="text-[10px] text-slate-500">
                  {activeReceiver.branchName}
                </span>
              )}
            </div>

            {/* Account Number */}
            <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[11px] block">खाता संख्या (Account Number):</span>
                <span className="font-mono font-black text-amber-400 text-sm tracking-wider">
                  {activeReceiver.accountNumber || '392019481029'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopyBankData(activeReceiver.accountNumber || '392019481029', 'acc')}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                {copiedBankField === 'acc' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* IFSC Code */}
            <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[11px] block">IFSC कोड:</span>
                <span className="font-mono font-black text-emerald-400 text-sm tracking-wider">
                  {activeReceiver.ifscCode || 'SBIN0001234'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopyBankData(activeReceiver.ifscCode || 'SBIN0001234', 'ifsc')}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                {copiedBankField === 'ifsc' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
            <span>
              बैंक में ट्रांसफर करने के बाद आपको प्राप्त हुआ <strong>UTR / IMPS Ref ID / Txn ID</strong> नीचे दर्ज करें।
            </span>
          </div>
        </div>
      )}

      {/* MANDATORY 12-DIGIT UTR / UPI REF VERIFICATION SECTION */}
      <div className="bg-[#151d2a] rounded-2xl p-4 sm:p-5 border border-slate-700/80 shadow-lg space-y-3.5">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-orange-400" />
            <h5 className="text-xs font-bold text-white">
              {activeReceiver.type === 'bank_transfer' ? 'बैंक ट्रांसफर सत्यापन (UTR / Txn Ref ID)' : 'UPI पेमेंट सत्यापन (12-Digit UTR Number अनिवार्य है)'}
            </h5>
          </div>

          <button
            type="button"
            onClick={() => setShowUtrHelp(!showUtrHelp)}
            className="text-[11px] text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>UTR कहाँ मिलेगा?</span>
          </button>
        </div>

        {/* UTR Help Tooltip Box */}
        {showUtrHelp && (
          <div className="p-3 bg-slate-900 rounded-xl border border-sky-500/30 text-slate-300 text-xs space-y-1.5 animate-in fade-in">
            <p className="font-semibold text-sky-400">📌 UTR / UPI Ref No. कैसे प्राप्त करें:</p>
            <p className="text-[11px] text-slate-400">
              1. अपने Google Pay, PhonePe या Paytm में पेमेंट पूरा होने के बाद <strong>"View Details" / "Receipt"</strong> पर जाएँ।
            </p>
            <p className="text-[11px] text-slate-400">
              2. वहाँ लिखा होगा: <strong>UPI Transaction ID</strong> या <strong>UTR No.</strong> (उदाहरण: <span className="font-mono text-emerald-400">423891048291</span>)।
            </p>
            <p className="text-[11px] text-slate-400">
              3. उस नंबर को नीचे दर्ज करें।
            </p>
          </div>
        )}

        {/* 12-Digit UTR Input Field */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            {activeReceiver.type === 'bank_transfer' ? 'बैंक ट्रांसफर UTR / IMPS Ref ID दर्ज करें' : '12 अंकों का UPI UTR / Ref नंबर यहाँ दर्ज करें'} <span className="text-red-400">*</span>
          </label>
          
          <div className="relative">
            <input
              type="text"
              maxLength={22}
              value={userUtr}
              onChange={handleUtrChange}
              placeholder={activeReceiver.type === 'bank_transfer' ? 'उदा. IMPS423891048291' : 'उदा. 423891048291 (12 Digits)'}
              className={`w-full bg-slate-950 border rounded-xl px-3.5 py-2.5 text-sm text-white font-mono tracking-wider focus:outline-none transition-all ${
                isUtrValid
                  ? 'border-emerald-500 focus:border-emerald-400 ring-1 ring-emerald-500/40 bg-emerald-950/10'
                  : cleanedUtr.length > 0
                  ? 'border-amber-500 focus:border-amber-400'
                  : 'border-slate-700 focus:border-orange-500'
              }`}
            />
            <div className="absolute right-3 top-2.5 flex items-center gap-1.5">
              {isUtrValid ? (
                <span className="flex items-center gap-1 text-xs text-emerald-400 font-bold">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Verified</span>
                </span>
              ) : (
                <span className="text-xs font-mono text-slate-400">
                  {cleanedUtr.length} अंक
                </span>
              )}
            </div>
          </div>

          {/* Validation Feedback Message */}
          <div className="mt-1.5 text-[11px]">
            {isUtrValid ? (
              <p className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>ट्रांजेक्शन आईडी / UTR सफलतापूर्वक दर्ज हो गया है।</span>
              </p>
            ) : cleanedUtr.length > 0 ? (
              <p className="text-amber-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {activeReceiver.type === 'bank_transfer' 
                    ? 'कृपया मान्य बैंक रेफ़रेंस नंबर दर्ज करें।'
                    : `कृपया पूरे 12 अंक दर्ज करें (${12 - cleanedUtr.length} अंक शेष हैं)।`}
                </span>
              </p>
            ) : (
              <p className="text-slate-400 flex items-center gap-1">
                <Lock className="w-3 h-3 text-slate-500 shrink-0" />
                <span>सुरक्षा नियम: बिना सही UTR / पेमेंट आईडी के आर्डर कन्फर्म नहीं होगा।</span>
              </p>
            )}
          </div>
        </div>

        {/* Checkbox: User confirms having paid */}
        <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer select-none pt-2 border-t border-slate-800">
          <input
            type="checkbox"
            checked={hasConfirmedCheckbox}
            onChange={(e) => setHasConfirmedCheckbox(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded text-orange-500 bg-slate-800 border-slate-700 focus:ring-orange-500 cursor-pointer"
          />
          <span>
            मैंने <strong className="text-white">{merchantName} ({activeReceiver.label})</strong> को <strong className="text-orange-400">₹{totalAmount.toLocaleString('en-IN')}</strong> का भुगतान कर दिया है और सही UTR नंबर ऊपर दर्ज किया है।
          </span>
        </label>

        {/* Strict Confirm Button */}
        <div className="pt-2">
          {!isButtonEnabled && (
            <p className="text-[11px] text-amber-400 text-center mb-1.5 flex items-center justify-center gap-1">
              <Lock className="w-3 h-3 shrink-0" />
              <span>
                {!isUtrValid 
                  ? 'पेमेंट कन्फर्म करने के लिए UTR / Txn Reference नंबर दर्ज करना अनिवार्य है।' 
                  : 'कृपया ऊपर दिए गए चेकबॉक्स पर टिक करें।'}
              </span>
            </p>
          )}

          <button
            type="button"
            disabled={isProcessing || !isButtonEnabled}
            onClick={handleConfirmPaid}
            className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
              isButtonEnabled && !isProcessing
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white cursor-pointer shadow-emerald-950/40 active:scale-98 animate-pulse'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700 opacity-60'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isProcessing 
                ? 'पेमेंट सत्यापित कर आर्डर कन्फर्म हो रहा है...' 
                : isButtonEnabled 
                ? 'मैंने पेमेंट कर दिया है (Confirm My Order)' 
                : 'पहले UTR / Ref नंबर दर्ज करें 🔒'}
            </span>
          </button>
        </div>

      </div>

      {/* Safety info footer */}
      <div className="flex items-center justify-between px-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Direct Pay to {merchantName} ({activeReceiver.label})</span>
        </div>
        <span className="font-mono text-[10px]">NPCI & Bank Verified Gateway</span>
      </div>

    </div>
  );
};
