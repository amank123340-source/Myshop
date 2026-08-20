import React from 'react';
import { Lock, RotateCw } from 'lucide-react';

interface BrowserFrameProps {
  children: React.ReactNode;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0a0d14] flex flex-col items-center justify-start p-0 sm:p-2 md:p-4 selection:bg-orange-500 selection:text-white">
      {/* Outer Browser Window Frame */}
      <div className="w-full max-w-[1536px] bg-[#12161f] rounded-none sm:rounded-2xl border-0 sm:border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Top Browser Bar (Tabs & Window Controls) - Sleek & Hidden on Small Mobile Screens */}
        <div className="hidden sm:flex bg-[#18202d] px-4 py-2 border-b border-slate-800 items-center justify-between select-none">
          
          {/* Mac-style Traffic Light Buttons */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/90 border border-rose-600 shadow-xs" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/90 border border-amber-600 shadow-xs" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/90 border border-emerald-600 shadow-xs" />
            </div>

            {/* Active Browser Tab */}
            <div className="ml-3 flex items-center gap-2 px-3 py-0.5 bg-[#12161f] border-t border-x border-slate-700/80 rounded-t-md text-xs text-slate-200 font-medium max-w-xs shadow-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span className="truncate text-[11px]">My Shop (माय शॉप) • सबसे अधिक डिस्काउंट</span>
            </div>
          </div>

          {/* Browser URL / Address Bar */}
          <div className="hidden md:flex items-center gap-2 bg-[#12161f]/90 border border-slate-700/70 rounded-full px-3 py-0.5 text-xs text-slate-300 w-80 lg:w-96 shadow-inner justify-between">
            <div className="flex items-center gap-2 text-slate-400">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span className="text-slate-200 font-mono text-[11px]">https://myshop.in/official-store</span>
            </div>
            <RotateCw className="w-3 h-3 text-slate-500 hover:text-slate-300 cursor-pointer" />
          </div>

          {/* Window Info */}
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-orange-400 font-semibold border border-slate-700">
              ⚡ 80% DISCOUNT LIVE
            </span>
          </div>

        </div>

        {/* Browser Content Area */}
        <div className="flex-1 w-full overflow-x-hidden bg-[#12161f]">
          {children}
        </div>

      </div>
    </div>
  );
};
