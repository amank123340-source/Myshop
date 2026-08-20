import React, { useState } from 'react';
import { HelpCircle, Mail, MessageSquare, Phone, FileText, CheckCircle2, ChevronDown } from 'lucide-react';

export const SupportView: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const faqs = [
    {
      q: 'How does Quantum multi-room sync ensure zero audio lag?',
      a: 'Quantum devices utilize a proprietary sub-millisecond local Wi-Fi 6 PTP (Precision Time Protocol) broadcast clock sync that prevents echo and phase cancellation across multiple rooms.'
    },
    {
      q: 'What is the return and trial policy?',
      a: 'We offer a 30-day risk-free home audition. If you are not completely spellbound by the sound clarity, return it in original packaging for a 100% full refund with complimentary prepaid return shipping.'
    },
    {
      q: 'Are Quantum speakers compatible with standard 8K & 4K TVs?',
      a: 'Yes, all Quantum audio bars and active monitors include HDMI eARC, Optical Toslink, and Bluetooth 5.4 aptX Low Latency inputs compatible with any modern smart TV.'
    },
    {
      q: 'How do I claim my 2-year warranty?',
      a: 'Your purchase is automatically registered to your Quantum account upon checkout. Simply enter your Order ID or email in the support portal to file an expedited claim.'
    }
  ];

  return (
    <div className="bg-[#12161f] text-white py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight mb-3">
            My Shop (माय शॉप) Support & Helpdesk
          </h1>
          <p className="text-sm text-slate-300">
            सबसे सस्ता, सबसे अधिक डिस्काउंट स्टोर। Dedicated 24/7 assistance for orders, warranty, and express shipping.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#18202d] p-6 rounded-2xl border border-slate-700 text-center">
            <MessageSquare className="w-8 h-8 text-orange-400 mx-auto mb-3" />
            <h4 className="font-bold text-white text-sm mb-1">Live Concierge Chat</h4>
            <p className="text-xs text-slate-400 mb-4">Typical reply in under 2 minutes</p>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold w-full transition-colors cursor-pointer">
              Start Live Chat
            </button>
          </div>

          <div className="bg-[#18202d] p-6 rounded-2xl border border-slate-700 text-center">
            <Mail className="w-8 h-8 text-sky-400 mx-auto mb-3" />
            <h4 className="font-bold text-white text-sm mb-1">Email Acoustics Team</h4>
            <p className="text-xs text-slate-400 mb-4">support@quantumaudio.com</p>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold w-full transition-colors cursor-pointer">
              Send Email
            </button>
          </div>

          <div className="bg-[#18202d] p-6 rounded-2xl border border-slate-700 text-center">
            <FileText className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <h4 className="font-bold text-white text-sm mb-1">Manuals & Firmware</h4>
            <p className="text-xs text-slate-400 mb-4">Download calibration guides</p>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold w-full transition-colors cursor-pointer">
              View Documentation
            </button>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-[#18202d] rounded-2xl border border-slate-700 p-6 sm:p-8">
          <h3 className="text-xl font-bold text-white font-['Outfit'] mb-6 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-orange-400" />
            <span>Frequently Asked Questions</span>
          </h3>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-slate-700/80 rounded-xl overflow-hidden bg-slate-900/60">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-4 text-left flex items-center justify-between text-sm font-bold text-white hover:text-orange-400 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180 text-orange-400' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
