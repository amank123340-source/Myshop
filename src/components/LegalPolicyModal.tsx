import React from 'react';
import { 
  X, 
  ShieldCheck, 
  RotateCcw, 
  Truck, 
  FileText, 
  Phone, 
  Mail, 
  MapPin, 
  Building2, 
  AlertCircle, 
  CheckCircle2,
  Lock,
  ExternalLink,
  Clock
} from 'lucide-react';

export type PolicyType = 'privacy' | 'refund' | 'shipping' | 'terms' | 'contact';

interface LegalPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  policyType: PolicyType;
  onSelectPolicy: (type: PolicyType) => void;
}

export const LegalPolicyModal: React.FC<LegalPolicyModalProps> = ({
  isOpen,
  onClose,
  policyType,
  onSelectPolicy
}) => {
  if (!isOpen) return null;

  const policyTitles: Record<PolicyType, { title: string; subtitle: string; icon: any }> = {
    privacy: {
      title: 'गोपनीयता नीति (Privacy Policy)',
      subtitle: 'Data Protection & User Privacy under Indian IT Act 2000 & DPDP Act 2023',
      icon: Lock
    },
    refund: {
      title: 'रिफंड व रिटर्न नीति (Refund & Return Policy)',
      subtitle: '7-Days Replacement & Instant UPI Refund Guarantee',
      icon: RotateCcw
    },
    shipping: {
      title: 'शिपिंग व डिलीवरी नीति (Shipping & Delivery Policy)',
      subtitle: 'Express 2-4 Business Days Transit across India (Delhivery, BlueDart, DTDC)',
      icon: Truck
    },
    terms: {
      title: 'नियम एवं शर्तें (Terms & Conditions)',
      subtitle: 'Customer Agreement, Genuine Electronic Goods & Consumer Protection Act 2019',
      icon: FileText
    },
    contact: {
      title: 'संपर्क व शिकायत निवारण (Contact & Grievance Officer)',
      subtitle: 'Customer Care & Official Grievance Redressal Mechanism',
      icon: Phone
    }
  };

  const current = policyTitles[policyType] || policyTitles.privacy;
  const IconComponent = current.icon;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 font-['Outfit'] animate-in fade-in duration-200">
      <div className="bg-[#121620] border border-slate-700/90 rounded-3xl w-full max-w-3xl text-white shadow-2xl overflow-hidden my-auto flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#161d2b] border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                {current.title}
              </h3>
              <p className="text-[11px] text-slate-400">
                {current.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="बंद करें"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Pill Strip */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800/80 overflow-x-auto no-scrollbar shrink-0">
          {(['refund', 'shipping', 'privacy', 'terms', 'contact'] as PolicyType[]).map((type) => {
            const isSel = policyType === type;
            const labels: Record<PolicyType, string> = {
              refund: '🔄 7-Day Refund',
              shipping: '🚚 Shipping Policy',
              privacy: '🔒 Privacy Policy',
              terms: '📜 Terms of Service',
              contact: '📞 Contact & Grievance'
            };
            return (
              <button
                key={type}
                onClick={() => onSelectPolicy(type)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSel
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-950/40'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60'
                }`}
              >
                {labels[type]}
              </button>
            );
          })}
        </div>

        {/* Scrollable Policy Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
          
          {/* REFUND & RETURN POLICY */}
          {policyType === 'refund' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-emerald-300">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-white text-sm">7-दिवसीय आसान रिप्लेसमेंट व 100% मनी-बैक गारंटी</h4>
                  <p className="text-xs text-emerald-300/90 mt-0.5">
                    यदि आपका सामान डिलीवरी के समय टूटा, खराब या गैर-कार्यशील पाया जाता है, तो हम बिना किसी परेशानी के 7 दिनों के अंदर नया पीस रिप्लेस करते हैं या आपका पूरा पैसा आपके UPI/बैंक खाते में वापस करते हैं।
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-bold text-sm">1. रिफंड व रिटर्न की शर्तें (Eligibility):</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-300 text-xs sm:text-sm">
                  <li>सामान पार्सल डिलीवरी के 7 कैलेंडर दिनों के भीतर रिपोर्ट होना चाहिए।</li>
                  <li>उत्पाद के साथ उसका मूल बॉक्स, सभी केबल, चार्जर, एक्सेसरीज़ और इनवॉइस सुरक्षित होना चाहिए।</li>
                  <li>इलेक्ट्रॉनिक्स (जैसे लैपटॉप, स्मार्टफ़ोन, टीवी, कैमरा) के फिजिकल डैमेज का क्लेम अनबॉक्सिंग वीडियो या डिलीवरी के 24 घंटे के भीतर दर्ज करें।</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-bold text-sm">2. रिफंड प्रक्रिया व टाइमलाइन (Refund Timeline):</h4>
                <p className="text-xs sm:text-sm">
                  रिटर्न पार्सल हमारे विक्रेता वेयरहाउस में प्राप्त और QC चेक होने के <strong>24 से 48 घंटे</strong> के भीतर पूरा रिफंड आपके मूल पेमेंट माध्यम (GPay, PhonePe, Paytm, UPI ID या बैंक खाते) में क्रेडिट कर दिया जाता है।
                </p>
              </div>

              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-xs">
                <p className="font-bold text-white mb-1">रिफंड रिक्वेस्ट कैसे दर्ज करें?</p>
                <p className="text-slate-400">
                  हमारे व्हाट्सएप सपोर्ट या ईमेल <strong className="text-orange-400">support@myshop.in</strong> पर अपना ऑर्डर आईडी और समस्या की छोटी सी वीडियो/फोटो भेजें।
                </p>
              </div>
            </div>
          )}

          {/* SHIPPING & DELIVERY POLICY */}
          {policyType === 'shipping' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-start gap-3 text-sky-300">
                <Truck className="w-5 h-5 shrink-0 text-sky-400 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-white text-sm">ऑल इंडिया सुपर-फास्ट एक्सप्रेस डिलीवरी (2-4 कार्य दिवस)</h4>
                  <p className="text-xs text-sky-300/90 mt-0.5">
                    हम पूरे भारत में 19,000+ पिन कोड्स पर प्रतिष्ठित राष्ट्रीय कूरियर पार्टनर्स (Delhivery, BlueDart, DTDC, ExpressBees और Speed Post) द्वारा 100% सुरक्षित और इंश्योर्ड डिलीवरी करते हैं।
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 text-center">
                  <span className="text-[11px] text-slate-400 block">मेट्रो शहर (Metro Cities)</span>
                  <strong className="text-sm text-white font-bold block mt-1">24 - 48 घंटे</strong>
                  <span className="text-[10px] text-emerald-400">दिल्ली, मुंबई, बेंगलुरु, आदि</span>
                </div>
                <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 text-center">
                  <span className="text-[11px] text-slate-400 block">टियर-2 व टियर-3 शहर</span>
                  <strong className="text-sm text-white font-bold block mt-1">2 - 4 कार्य दिवस</strong>
                  <span className="text-[10px] text-sky-400">सभी राज्य मुख्यालय व जिले</span>
                </div>
                <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 text-center">
                  <span className="text-[11px] text-slate-400 block">ग्रामीण व दूरस्थ क्षेत्र</span>
                  <strong className="text-sm text-white font-bold block mt-1">4 - 6 कार्य दिवस</strong>
                  <span className="text-[10px] text-amber-400">इंडिया पोस्ट स्पीड पोस्ट</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-bold text-sm">शिपिंग शुल्क (Shipping Charges):</h4>
                <p>
                  ₹999 या उससे अधिक के सभी प्रीपेड ऑर्डर्स पर <strong>मुफ़्त शिपिंग (Free Shipping)</strong> प्रदान की जाती है। भारी इलेक्ट्रॉनिक्स (जैसे 8K स्मार्ट टीवी) सुरक्षित लकड़ी की क्रेटिंग के साथ डिलीवर होते हैं।
                </p>
              </div>
            </div>
          )}

          {/* PRIVACY POLICY */}
          {policyType === 'privacy' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-start gap-3 text-purple-300">
                <Lock className="w-5 h-5 shrink-0 text-purple-400 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-white text-sm">भारतीय सूचना प्रौद्योगिकी अधिनियम व DPDP अधिनियम 2023 अनुरूप</h4>
                  <p className="text-xs text-purple-300/90 mt-0.5">
                    हम आपकी व्यक्तिगत पहचान, फोन नंबर, डिलीवरी पता और भुगतान डेटा को 256-बिट SSL एन्क्रिप्शन के साथ सुरक्षित रखते हैं और कभी भी किसी तीसरे पक्ष को नहीं बेचते।
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-bold text-sm">1. डेटा संग्रहण (Information We Collect):</h4>
                <p>
                  जब आप ऑर्डर बुक करते हैं, तो हम केवल आवश्यक विवरण (नाम, डिलीवरी पता, फोन नंबर व ईमेल) शिपिंग पार्सल जनरेशन तथा इनवॉइस बिलिंग के उद्देश्य से एकत्र करते हैं।
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-bold text-sm">2. भुगतान सुरक्षा (Payment Security):</h4>
                <p>
                  सभी ऑनलाइन UPI भुगतान सीधे NPCI और आपके बैंक के सुरक्षित गेटवे (GPay, PhonePe, BHIM) पर प्रोसेस होते हैं। हम आपका कार्ड नंबर, CVV या UPI पिन कभी स्टोर नहीं करते।
                </p>
              </div>
            </div>
          )}

          {/* TERMS & CONDITIONS */}
          {policyType === 'terms' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-amber-300">
                <FileText className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-white text-sm">उपभोक्ता संरक्षण (ई-कॉमर्स) नियम, 2020 अनुरूप नियम</h4>
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    My Shop प्लेटफ़ॉर्म पर सूचीबद्ध सभी उत्पाद 100% असली, निर्माता या विक्रेता वारंटी समर्थित और भारतीय मानक ब्यूरो (BIS) दिशानिर्देशों के अनुरूप हैं।
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-bold text-sm">1. ऑर्डर स्वीकृति व मूल्य निर्धारण:</h4>
                <p>
                  स्टोर पर प्रदर्शित सभी कीमतें भारतीय रुपये (INR ₹) में हैं और लागू वस्तु एवं सेवा कर (GST) सहित हैं। 80% छूट सीमित समय और क्लीयरेंस स्टॉक के लिए मान्य है।
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-bold text-sm">2. वारंटी व सर्विस:</h4>
                <p>
                  ब्रांड न्यू गैजेट्स निर्माता के अधिकृत सर्विस सेंटर से कवर हैं। रिफर्बिश्ड उत्पाद 6 महीने की विक्रेता रिप्लेसमेंट वारंटी के अंतर्गत आते हैं।
                </p>
              </div>
            </div>
          )}

          {/* CONTACT & GRIEVANCE REDRESSAL */}
          {policyType === 'contact' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-start gap-3 text-orange-300">
                <Building2 className="w-5 h-5 shrink-0 text-orange-400 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-white text-sm">My Shop India (माय शॉप) कॉर्पोरेट व ग्राहक सहायता केंद्र</h4>
                  <p className="text-xs text-orange-300/90 mt-0.5">
                    हम 24 घंटे, सातों दिन आपकी सेवा के लिए उपलब्ध हैं। किसी भी ऑर्डर पूछताछ, ट्रैकिंग या वारंटी सहायता के लिए सीधे संपर्क करें।
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider block">कस्टमर हेल्पलाइन</span>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <a href="tel:+919876543210" className="text-sm font-bold text-white hover:underline font-mono">
                      +91 98765 43210 / 1800-884-210
                    </a>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <Mail className="w-4 h-4 text-sky-400" />
                    <a href="mailto:support@myshop.in" className="text-xs text-slate-300 hover:underline">
                      support@myshop.in
                    </a>
                  </div>
                  <p className="text-[11px] text-slate-500 pt-1">समय: 24/7 (हिंदी व अंग्रेजी)</p>
                </div>

                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-sky-400 uppercase tracking-wider block">शिकायत निवारण अधिकारी (Grievance Officer)</span>
                  <p className="text-xs font-bold text-white">श्री अमन कुमार (Aman Kumar)</p>
                  <p className="text-[11px] text-slate-400">पद: नोडल व शिकायत निवारण अधिकारी</p>
                  <p className="text-xs text-slate-300">ईमेल: <strong className="text-orange-400">grievance@myshop.in</strong></p>
                  <p className="text-[11px] text-slate-500">निवारण समय: अधिकतम 48 घंटे के भीतर</p>
                </div>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-xs space-y-1">
                <div className="flex items-center gap-2 text-slate-400 font-bold">
                  <MapPin className="w-4 h-4 text-orange-400" />
                  <span>पंजीकृत कॉर्पोरेट कार्यालय पता (Registered Office):</span>
                </div>
                <p className="text-slate-300 pl-6">
                  My Shop Electronics Private Limited, प्लॉट नंबर 42, इलेक्ट्रॉनिक सिटी, फेज-1, नई दिल्ली, दिल्ली 110020, भारत।
                </p>
                <p className="text-[11px] text-slate-500 pl-6">
                  CIN: U52100DL2024PTC884210 • GSTIN: 07AAACM8842K1Z9
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 bg-[#161d2b] border-t border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% भारतीय कानून व उपभोक्ता संरक्षण अधिनियम 2019 अनुपालित</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-extrabold transition-all cursor-pointer shadow-md shadow-orange-950/40"
          >
            समझ गया (Close)
          </button>
        </div>

      </div>
    </div>
  );
};
