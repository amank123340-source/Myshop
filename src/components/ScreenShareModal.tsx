import React, { useRef, useState, useEffect } from 'react';
import { 
  Monitor, 
  StopCircle, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Info,
  Maximize2,
  Minimize2
} from 'lucide-react';

interface ScreenShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScreenStateChange?: (isActive: boolean) => void;
}

export const ScreenShareModal: React.FC<ScreenShareModalProps> = ({
  isOpen,
  onClose,
  onScreenStateChange
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isSharing, setIsSharing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const stopSharing = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsSharing(false);
    if (onScreenStateChange) {
      onScreenStateChange(false);
    }
  };

  const startScreenShare = async () => {
    setErrorMsg(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        throw new Error('आपके ब्राउज़र में स्क्रीन शेयरिंग (Display Media API) समर्थित नहीं है।');
      }

      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          displaySurface: 'browser'
        },
        audio: false
      });

      streamRef.current = stream;
      setIsSharing(true);
      if (onScreenStateChange) {
        onScreenStateChange(true);
      }

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch((e) => console.log('Autoplay handled:', e));
      }

      // Listen for browser native stop share button
      stream.getVideoTracks()[0].onended = () => {
        stopSharing();
      };
    } catch (err: any) {
      console.warn('Screen share permission error:', err);
      if (err.name === 'NotAllowedError') {
        setErrorMsg('स्क्रीन शेयरिंग अनुमति अस्वीकार कर दी गई (Permission Cancelled)।');
      } else {
        setErrorMsg(err.message || 'स्क्रीन शेयरिंग शुरू करने में त्रुटि आई।');
      }
      setIsSharing(false);
      if (onScreenStateChange) {
        onScreenStateChange(false);
      }
    }
  };

  const handleClose = () => {
    stopSharing();
    onClose();
  };

  // Cleanup on unmount or close
  useEffect(() => {
    if (!isOpen) {
      stopSharing();
    }
    return () => {
      stopSharing();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div 
        className={`bg-[#0b0f17] border border-indigo-500/30 rounded-3xl w-full text-white shadow-2xl overflow-hidden flex flex-col relative my-auto p-4 sm:p-6 transition-all ${
          isFullscreen ? 'max-w-6xl' : 'max-w-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-950/50 shrink-0">
              <Monitor className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-black text-white tracking-tight">
                  स्क्रीन शेयरिंग व लाइव प्रेजेंटेशन
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-extrabold uppercase border border-indigo-500/30">
                  DisplayMedia API
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                कस्टमर सपोर्ट या प्रोडक्ट प्रेजेंटेशन के लिए उपयोगकर्ता सहमति से लाइव स्क्रीन साझा करें
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isSharing && (
              <button
                type="button"
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title={isFullscreen ? 'सामान्य दृश्य' : 'बड़ा दृश्य'}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              title="बंद करें"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Canvas Container */}
        <div className="my-4 relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center min-h-[220px] max-h-[480px]">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-contain ${isSharing ? 'block' : 'hidden'}`}
          />

          {!isSharing && (
            <div className="p-6 text-center space-y-3 max-w-md">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center mx-auto">
                <Monitor className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-200">
                  स्क्रीन शेयरिंग अभी बंद है
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  शुरू करने के लिए नीचे दिए गए बटन पर क्लिक करें। ब्राउज़र आपसे साझा करने के लिए स्क्रीन या टैब चुनने की अनुमति मांगेगा।
                </p>
              </div>
            </div>
          )}

          {/* Active Live Badge */}
          {isSharing && (
            <div className="absolute top-3 left-3 bg-red-600/90 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-lg backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span>LIVE SCREEN SHARING</span>
            </div>
          )}
        </div>

        {/* Error Feedback */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Security & Control Notice */}
        <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-2.5 text-xs text-slate-400 flex items-start gap-2">
          <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            यह केवल देखने योग्य (View-Only) स्क्रीन साझाकरण है। आपकी अनुमति के बिना कोई नियंत्रण नहीं किया जा सकता। आप कभी भी स्टॉप बटन दबाकर इसे समाप्त कर सकते हैं।
          </p>
        </div>

        {/* Action Controls */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
          {!isSharing ? (
            <button
              type="button"
              onClick={startScreenShare}
              className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/50 cursor-pointer active:scale-98 transition-all"
            >
              <Monitor className="w-4 h-4" />
              <span>स्क्रीन शेयर शुरू करें (Start Screen Share)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopSharing}
              className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-950/50 cursor-pointer active:scale-98 transition-all"
            >
              <StopCircle className="w-4 h-4" />
              <span>स्क्रीन शेयरिंग बंद करें (Stop Sharing)</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleClose}
            className="w-full sm:w-auto py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs cursor-pointer transition-colors"
          >
            <span>बंद करें (Close)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
