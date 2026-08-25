import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  CreditCard, 
  Twitter, 
  Instagram, 
  Youtube, 
  Linkedin,
  Headphones,
  Mail,
  ArrowRight,
  Lock,
  FileText
} from 'lucide-react';
import { ActiveTab } from '../types';
import { LegalPolicyModal, PolicyType } from './LegalPolicyModal';

interface FooterProps {
  onNavigate: (tab: ActiveTab) => void;
  onOpenAdminLogin?: () => void;
  onOpenPermissionsModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdminLogin, onOpenPermissionsModal }) => {
  const [activePolicyModal, setActivePolicyModal] = useState<PolicyType | null>(null);

  const handleOpenPolicy = (type: PolicyType) => {
    setActivePolicyModal(type);
  };
  return (
    <footer className="bg-[#0f1219] text-slate-400 text-xs border-t border-slate-800">
      
      {/* Trust & Guarantee Banner */}
      <div className="border-b border-slate-800/80 py-8 bg-[#12161f]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Free Express Shipping</p>
                <p className="text-slate-400 text-[11px]">Across India on orders over ₹999</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">30-Day Doorstep Trial</p>
                <p className="text-slate-400 text-[11px]">100% money back guarantee</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">2-Year Brand Warranty</p>
                <p className="text-slate-400 text-[11px]">Comprehensive hardware care</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">24/7 Expert Support</p>
                <p className="text-slate-400 text-[11px]">Hindi & English assistance</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Links Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          
          {/* Brand & Brief Description */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              {/* My Shop Vector Logo */}
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-600 to-amber-400 p-[1.5px] shadow">
                <div className="w-full h-full bg-[#12161f] rounded-[6px] flex items-center justify-center">
                  <svg className="w-4 h-4 text-orange-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold text-white font-['Outfit'] tracking-tight">My Shop</span>
                <span className="px-1.5 py-0.5 rounded bg-orange-500/20 text-[10px] font-bold text-orange-400">
                  माय शॉप
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm mb-4">
              <strong>सबसे सस्ता, सबसे अधिक डिस्काउंट में सामान प्राप्त करें।</strong> भारत का प्रमुख ऑनलाइन इलेक्ट्रॉनिक्स स्टोर जहां आपको मिलते हैं बेस्ट डील्स, 80% तक महा डिस्काउंट और 100% ओरिजिनल प्रोडक्ट्स।
            </p>
            
            {/* Newsletter input */}
            <div className="flex items-center max-w-xs bg-slate-900 border border-slate-800 rounded-xl p-1 focus-within:border-orange-500 transition-colors">
              <Mail className="w-4 h-4 text-slate-500 ml-2 shrink-0" />
              <input
                type="email"
                placeholder="Enter email for 80% coupons..."
                className="w-full bg-transparent px-2 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button 
                className="p-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white transition-colors cursor-pointer"
                title="Subscribe"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Products</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Studio PCs & Rigs</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">OLED Laptops</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">4K DSLR Cameras</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Smartphones</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Studio Microphones</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Headphones & Hubs</button></li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Solutions</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('solutions')} className="hover:text-white transition-colors">Living Room 8K</button></li>
              <li><button onClick={() => onNavigate('solutions')} className="hover:text-white transition-colors">Studio Video Editing</button></li>
              <li><button onClick={() => onNavigate('solutions')} className="hover:text-white transition-colors">Podcasting Setup</button></li>
              <li><button onClick={() => onNavigate('solutions')} className="hover:text-white transition-colors">Smart IoT Sync</button></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Orders & Support</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('track-order')} className="hover:text-white transition-colors text-orange-400 font-bold flex items-center gap-1"><span>🚚 Track Live Order</span></button></li>
              <li><button onClick={() => onNavigate('orders')} className="hover:text-white transition-colors text-slate-300 font-semibold">Orders & Cart Hub</button></li>
              <li><button onClick={() => onNavigate('orders')} className="hover:text-white transition-colors">Instant UPI Payment</button></li>
              <li><button onClick={() => handleOpenPolicy('refund')} className="hover:text-white transition-colors">7-Day Replacement & Claims</button></li>
              <li><button onClick={() => handleOpenPolicy('contact')} className="hover:text-white transition-colors">Contact Support & Grievance</button></li>
            </ul>
          </div>

          {/* Legal / Policy Column */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Legal & Trust</h4>
            <ul className="space-y-2">
              <li><button onClick={() => handleOpenPolicy('privacy')} className="hover:text-white transition-colors cursor-pointer text-left">Privacy Policy</button></li>
              <li><button onClick={() => handleOpenPolicy('refund')} className="hover:text-white transition-colors cursor-pointer text-left">Refund & Return Policy</button></li>
              <li><button onClick={() => handleOpenPolicy('shipping')} className="hover:text-white transition-colors cursor-pointer text-left">Shipping & Delivery Policy</button></li>
              <li><button onClick={() => handleOpenPolicy('terms')} className="hover:text-white transition-colors cursor-pointer text-left">Terms & Conditions</button></li>
              <li><button onClick={() => handleOpenPolicy('contact')} className="hover:text-white transition-colors cursor-pointer text-left">Grievance Redressal</button></li>
            </ul>
          </div>

        </div>

        {/* Bottom Trust Icons & Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Payment Badges */}
          <div className="flex items-center gap-2 text-xs flex-wrap">
            <span className="text-slate-500 mr-1">Accepted Payments (India):</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-2 py-1 bg-slate-800 text-emerald-400 rounded font-mono font-bold text-[10px] border border-slate-700">UPI / QR</span>
              <span className="px-2 py-1 bg-slate-800 text-sky-400 rounded font-mono font-bold text-[10px] border border-slate-700">GPay</span>
              <span className="px-2 py-1 bg-slate-800 text-purple-400 rounded font-mono font-bold text-[10px] border border-slate-700">PhonePe</span>
              <span className="px-2 py-1 bg-slate-800 text-cyan-400 rounded font-mono font-bold text-[10px] border border-slate-700">Paytm</span>
              <span className="px-2 py-1 bg-slate-800 text-orange-400 rounded font-mono font-bold text-[10px] border border-slate-700">RuPay</span>
              <span className="px-2 py-1 bg-slate-800 text-slate-300 rounded font-mono font-bold text-[10px] border border-slate-700">Visa / MC</span>
              <span className="px-2 py-1 bg-slate-800 text-amber-400 rounded font-mono font-bold text-[10px] border border-slate-700">COD</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a href="#twitter" aria-label="Twitter" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a href="#instagram" aria-label="Instagram" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a href="#youtube" aria-label="YouTube" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
              <Youtube className="w-3.5 h-3.5" />
            </a>
            <a href="#linkedin" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <div>
            © 2026 My Shop (माय शॉप) India. सबसे सस्ता, सबसे अधिक डिस्काउंट में सामान प्राप्त करें। All prices in INR (₹) inclusive of GST.
          </div>

          <div className="flex items-center gap-4">
            {onOpenPermissionsModal && (
              <button
                type="button"
                onClick={onOpenPermissionsModal}
                className="text-slate-500 hover:text-orange-400 transition-colors flex items-center gap-1 cursor-pointer text-[10px] tracking-wide"
                title="कैमरा, माइक व लोकेशन अनुमतियाँ"
              >
                <ShieldCheck className="w-3 h-3 text-orange-400/80" />
                <span>वेबसाइट अनुमतियाँ (Permissions)</span>
              </button>
            )}

            <button
              id="footer-owner-admin-link"
              onClick={() => {
                if (onOpenAdminLogin) {
                  onOpenAdminLogin();
                } else {
                  onNavigate('master-admin');
                }
              }}
              className="text-slate-600 hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer text-[10px] tracking-wide"
              title="मालिक प्राइवेट एक्सेस (Owner Admin Access)"
            >
              <Lock className="w-2.5 h-2.5 opacity-60" />
              <span>Owner Admin</span>
            </button>
          </div>
        </div>

      </div>

      {/* Interactive Trust & Compliance Legal Policy Modal */}
      <LegalPolicyModal
        isOpen={Boolean(activePolicyModal)}
        onClose={() => setActivePolicyModal(null)}
        policyType={activePolicyModal || 'privacy'}
        onSelectPolicy={(t) => setActivePolicyModal(t)}
      />
    </footer>
  );
};
