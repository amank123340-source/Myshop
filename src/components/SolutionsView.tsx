import React from 'react';
import { Tv, Radio, Home, Cpu, Layers, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { MultiDeviceMockupSection } from './MultiDeviceMockupSection';

interface SolutionsViewProps {
  onShopClick: () => void;
}

export const SolutionsView: React.FC<SolutionsViewProps> = ({ onShopClick }) => {
  const solutions = [
    {
      icon: Tv,
      title: 'Living Room 8K Cinema Surround',
      desc: 'Seamlessly link your 8K display with the Apex Dolby Atmos soundbar and satellite bookshelf monitors for theatrical spatial immersion.',
      benefits: ['Zero-lag HDMI eARC & wireless optical feed', 'Spatial room acoustic calibration', 'Subwoofer bass management']
    },
    {
      icon: Radio,
      title: 'Whole-Home Lossless Multi-Room',
      desc: 'Synchronize 24 independent audio zones across your house with lossless 24-bit/192kHz resolution and sub-millisecond clock sync.',
      benefits: ['Party mode synchronous playback', 'Independent room volume control', 'AirPlay 2, Spotify Connect & Tidal HiFi']
    },
    {
      icon: Home,
      title: 'Unified Smart IoT Integration',
      desc: 'Matter and Thread-certified ecosystem that unifies lighting, cameras, ambient climate, and audio into one fluid interface.',
      benefits: ['Automated sunrise audio routines', 'Security camera chime triggers', 'Low-power standby mesh']
    }
  ];

  return (
    <div className="bg-[#12161f] text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-sky-400 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>Architecture & Ecosystem</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight mb-4">
            Integrated Audio Solutions for Modern Living
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            From single-room acoustic mastering to full-estate smart mesh integration, explore how Apex Audio transforms environments.
          </p>
        </div>

        {/* 3 Solutions Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {solutions.map((sol, i) => {
            const Icon = sol.icon;
            return (
              <div key={i} className="bg-[#18202d] rounded-2xl border border-slate-700/80 p-6 flex flex-col justify-between shadow-xl">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-orange-400 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-['Outfit'] mb-3">
                    {sol.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {sol.desc}
                  </p>
                  <ul className="space-y-2.5 text-xs text-slate-300 mb-6">
                    {sol.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={onShopClick}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-orange-600 hover:text-white text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Hardware</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Multi-Device Mockup Visualization (Android Tablet, iPhone, Android, Laptop) */}
        <div className="mt-12">
          <MultiDeviceMockupSection onShopClick={onShopClick} />
        </div>

      </div>
    </div>
  );
};
