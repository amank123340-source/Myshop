import React from 'react';
import { Award, Volume2, ShieldCheck, Heart, Sparkles, Users } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="bg-[#12161f] text-white py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-orange-400 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Mission</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight mb-4">
            About My Shop (माय शॉप)
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            सबसे सस्ता, सबसे अधिक डिस्काउंट में सामान प्राप्त करें। Delivering premium technology, high-end electronics, and flagship smartphones directly to customers at unbeatable discounted prices.
          </p>
        </div>

        {/* Hero visual */}
        <div className="relative aspect-[21/9] rounded-2xl overflow-hidden border border-slate-700 mb-12 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1600&q=80"
            alt="Audio Engineering Lab"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12161f] via-transparent to-black/40" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-slate-300 bg-slate-950/70 backdrop-blur-md p-4 rounded-xl border border-white/10">
            <p className="font-semibold text-white">Quantum Acoustic Research & Prototyping Labs</p>
            <span className="text-orange-400 font-bold">Acoustic Mastery Since 2018</span>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#18202d] p-6 rounded-2xl border border-slate-700">
            <Award className="w-8 h-8 text-orange-400 mb-4" />
            <h3 className="text-lg font-bold text-white font-['Outfit'] mb-2">Uncompromising Precision</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every driver cone, magnetic motor structure, and DAC stage is calibrated to laser tolerances of under 0.05% THD.
            </p>
          </div>

          <div className="bg-[#18202d] p-6 rounded-2xl border border-slate-700">
            <ShieldCheck className="w-8 h-8 text-sky-400 mb-4" />
            <h3 className="text-lg font-bold text-white font-['Outfit'] mb-2">Built to Endure</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Solid aluminum enclosures, gold-plated contacts, and sustainable walnut veneers engineered for decades of enjoyment.
            </p>
          </div>

          <div className="bg-[#18202d] p-6 rounded-2xl border border-slate-700">
            <Users className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-lg font-bold text-white font-['Outfit'] mb-2">Community of Audiophiles</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Over 140,000 discerning listeners across 48 countries enjoy Quantum sound every day.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
