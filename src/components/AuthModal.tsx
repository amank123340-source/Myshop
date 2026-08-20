import React, { useState } from 'react';
import { X, User, Mail, Lock, Check, LogOut, ShieldCheck, Sparkles } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserType;
  onLogin: (user: UserType) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout
}) => {
  const [tab, setTab] = useState<'signin' | 'register'>('signin');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = tab === 'register' ? name : (email.split('@')[0] || 'Audiophile Member');
    onLogin({
      name: displayName,
      email: email || 'user@quantumaudio.com',
      isLoggedIn: true
    });
    setSuccessMsg('Successfully authenticated!');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1000);
  };

  const handleQuickDemoLogin = () => {
    onLogin({
      name: 'Alex Morgan',
      email: 'alex.morgan@apex.com',
      isLoggedIn: true
    });
    setSuccessMsg('Logged in as Alex Morgan!');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#12161f] border border-slate-700/80 rounded-2xl w-full max-w-md text-white shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-[#151b26]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold text-sm">
              Q
            </div>
            <h3 className="text-base font-bold text-white font-['Outfit']">Quantum Member Portal</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {currentUser.isLoggedIn ? (
          /* Profile / Logged In State */
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
              <div className="w-14 h-14 rounded-full bg-orange-600/30 border-2 border-orange-500 flex items-center justify-center text-orange-400 text-xl font-bold font-['Outfit']">
                {currentUser.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-base font-bold text-white font-['Outfit']">{currentUser.name}</h4>
                <p className="text-xs text-slate-400">{currentUser.email}</p>
                <span className="inline-flex items-center gap-1 mt-1 text-[11px] text-emerald-400 font-semibold">
                  <ShieldCheck className="w-3 h-3" /> Apex VIP Member (10% Tier)
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/60 flex justify-between items-center">
                <span className="text-slate-300">Registered Devices:</span>
                <span className="font-bold text-white">3 Quantum Products</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/60 flex justify-between items-center">
                <span className="text-slate-300">Active Audio Warranty:</span>
                <span className="text-emerald-400 font-bold">Valid through 2028</span>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-red-950/40 hover:text-red-400 border border-slate-700 hover:border-red-500/40 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          /* Sign In / Register Form */
          <div className="p-6 space-y-5">
            {/* Tab switch */}
            <div className="grid grid-cols-2 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-bold">
              <button
                onClick={() => setTab('signin')}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  tab === 'signin' ? 'bg-orange-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setTab('register')}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  tab === 'register' ? 'bg-orange-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                Register
              </button>
            </div>

            {successMsg ? (
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-xs text-center flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>{successMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {tab === 'register' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 pl-9 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                      />
                      <User className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="you@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 pl-9 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                    />
                    <Mail className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 pl-9 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                    />
                    <Lock className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-lg shadow-orange-950/40 transition-all cursor-pointer mt-2"
                >
                  {tab === 'signin' ? 'Sign In to Quantum' : 'Create Account'}
                </button>

                <div className="pt-3 border-t border-slate-800 text-center">
                  <button
                    type="button"
                    onClick={handleQuickDemoLogin}
                    className="text-xs text-sky-400 hover:text-sky-300 font-semibold cursor-pointer"
                  >
                    ⚡ Quick Demo 1-Click Sign In
                  </button>
                </div>
              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
