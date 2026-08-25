import React, { useState } from 'react';
import { ShieldCheck, Lock, Key, Eye, EyeOff, X, ArrowRight, Sparkles } from 'lucide-react';
import { safeStorage } from '../utils/storage';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    const savedPassword = safeStorage.get<string>('quantum_master_admin_password', '8899');
    const inputClean = password.trim();

    setTimeout(() => {
      // Validate PIN: matches 8899, admin@123, or custom saved password
      if (inputClean === '8899' || inputClean === 'admin@123' || inputClean === savedPassword) {
        setIsLoading(false);
        setPassword('');
        onSuccess();
      } else {
        setIsLoading(false);
        setErrorMsg('गलत मास्टर सिक्योरिटी पिन! कृपया पुनः प्रयास करें।');
      }
    }, 350);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 font-['Outfit']">
      <div className="bg-[#0e1422] border border-amber-500/40 rounded-3xl w-full max-w-md p-6 sm:p-7 text-white shadow-2xl relative overflow-hidden animate-in zoom-in-95">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16"></div>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 p-[1.5px] shadow-lg shadow-amber-950/50 flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-[#0d121f] rounded-[14px] flex items-center justify-center text-amber-400">
              <Lock className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <span>Owner Admin Access</span>
              <span className="px-2 py-0.2 rounded-full bg-amber-500/15 text-[10px] font-bold text-amber-300 border border-amber-400/30">
                🔒 Private
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              वेबसाइट मालिक प्राइवेट कंसोल (ऑल ऑर्डर्स & कमीशन)
            </p>
          </div>
        </div>

        {/* Security Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center justify-between">
              <span>मास्टर पिन / पासवर्ड दर्ज करें:</span>
              <span className="text-[10px] text-slate-400 font-medium">गोपनीय सुरक्षा पिन</span>
            </label>
            
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="मास्टर सिक्योरिटी पिन दर्ज करें..."
                className="w-full pl-10 pr-10 py-3 bg-[#080c14] border border-slate-700 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 rounded-xl text-white placeholder-slate-500 text-sm font-mono tracking-wider focus:outline-none transition-colors"
                autoFocus
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {errorMsg && (
              <p className="text-xs text-red-400 font-bold mt-2 bg-red-500/10 p-2.5 rounded-lg border border-red-500/20">
                {errorMsg}
              </p>
            )}
          </div>

          <div className="p-3 bg-[#080c14] rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <p className="text-slate-200 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>प्राइवेट ओनर ऑथेंटिकेशन (Owner-Only)</span>
            </p>
            <p>
              यह पैनल केवल वेबसाइट के असली मालिक के लिए है। यहाँ से सभी वेंडर्स के कुल ऑर्डर्स, कमीशन और स्टोर सेटिंग्स को नियंत्रित किया जा सकता है।
            </p>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
            >
              रद्द करें
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-950/40 transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <span>वेरिफाइंग...</span>
              ) : (
                <>
                  <span>मास्टर पैनल खोलें</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
