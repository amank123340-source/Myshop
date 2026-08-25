import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Camera, 
  Mic, 
  MapPin, 
  CheckCircle2, 
  X, 
  AlertCircle, 
  Sparkles,
  Lock,
  ChevronRight,
  Info
} from 'lucide-react';
import { safeStorage } from '../utils/storage';

interface UserPermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPermissionsUpdated?: (permissions: {
    camera: boolean;
    mic: boolean;
    location: boolean;
  }) => void;
}

export const UserPermissionModal: React.FC<UserPermissionModalProps> = ({
  isOpen,
  onClose,
  onPermissionsUpdated
}) => {
  const [allowCamera, setAllowCamera] = useState<boolean>(true);
  const [allowMic, setAllowMic] = useState<boolean>(true);
  const [allowLocation, setAllowLocation] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGrantPermissions = async () => {
    setIsProcessing(true);
    setStatusMessage('ब्राउज़र अनुमति दर्ज की जा रही है...');

    let cameraGranted = false;
    let micGranted = false;
    let locationGranted = false;

    // 1. Camera & Microphone Access via WebRTC
    if (allowCamera || allowMic) {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: allowCamera,
            audio: allowMic
          });
          if (allowCamera) cameraGranted = true;
          if (allowMic) micGranted = true;

          // Release tracks immediately so camera/mic light doesn't stay on
          stream.getTracks().forEach((track) => track.stop());
        }
      } catch (err: any) {
        console.warn('Camera/Mic permission declined or not granted:', err);
      }
    }

    // 2. Geolocation Access
    if (allowLocation) {
      try {
        if ('geolocation' in navigator) {
          await new Promise<void>((resolve) => {
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                locationGranted = true;
                resolve();
              },
              (err) => {
                console.warn('Geolocation declined:', err.message);
                resolve();
              },
              { timeout: 5000 }
            );
          });
        }
      } catch (err: any) {
        console.warn('Location error:', err);
      }
    }

    // Save preferences
    const result = {
      camera: cameraGranted,
      mic: micGranted,
      location: locationGranted,
      decided: true,
      timestamp: Date.now()
    };
    safeStorage.set('quantum_user_permissions', result);

    setIsProcessing(false);
    setStatusMessage('धन्यवाद! आपकी प्राथमिकताएं सुरक्षित कर ली गई हैं।');

    if (onPermissionsUpdated) {
      onPermissionsUpdated({
        camera: cameraGranted,
        mic: micGranted,
        location: locationGranted
      });
    }

    setTimeout(() => {
      onClose();
    }, 600);
  };

  const handleSkip = () => {
    // User chose not to grant permissions
    safeStorage.set('quantum_user_permissions', {
      camera: false,
      mic: false,
      location: false,
      decided: true,
      timestamp: Date.now()
    });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-[#0b0f17] border border-orange-500/30 rounded-3xl w-full max-w-lg text-white shadow-2xl overflow-hidden flex flex-col relative my-auto p-4 sm:p-6 space-y-4 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-950/40 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-black text-white tracking-tight">
                  वेबसाइट अनुमति व सुविधा नियंत्रण
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-[10px] font-extrabold uppercase border border-orange-500/30">
                  User Consent
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                बेहतर और सुरक्षित शॉपिंग अनुभव के लिए आपकी अनुमति आवश्यक है
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            title="बंद करें"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Informative description banner */}
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-3 text-xs text-slate-300 space-y-1.5">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Info className="w-4 h-4 shrink-0" />
            <span>आप अपनी इच्छानुसार अनुमतियाँ चुन सकते हैं:</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            यदि आप अनुमति नहीं देना चाहते हैं, तो भी आप वेबसाइट पर बिना किसी रुकावट के सामान्य रूप से उत्पादों को देख और खरीद सकते हैं।
          </p>
        </div>

        {/* 3 Permission Choices with Toggles */}
        <div className="space-y-2.5 text-xs">
          
          {/* 1. Camera Permission */}
          <div className={`p-3 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
            allowCamera 
              ? 'bg-slate-900/90 border-orange-500/40 text-white' 
              : 'bg-slate-950/50 border-slate-800/80 text-slate-400'
          }`}>
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                allowCamera ? 'bg-orange-500/20 text-orange-400' : 'bg-slate-800 text-slate-500'
              }`}>
                <Camera className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white flex items-center gap-1.5">
                  <span>कैमरा एक्सेस (Camera Access)</span>
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  QR कोड स्कैनिंग, लाइव एंटी-फ्रॉड सत्यापन, और वेंडर प्रोडक्ट फोटो अपलोड के लिए।
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input
                type="checkbox"
                checked={allowCamera}
                onChange={(e) => setAllowCamera(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500"></div>
            </label>
          </div>

          {/* 2. Microphone / Voice Permission */}
          <div className={`p-3 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
            allowMic 
              ? 'bg-slate-900/90 border-sky-500/40 text-white' 
              : 'bg-slate-950/50 border-slate-800/80 text-slate-400'
          }`}>
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                allowMic ? 'bg-sky-500/20 text-sky-400' : 'bg-slate-800 text-slate-500'
              }`}>
                <Mic className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white flex items-center gap-1.5">
                  <span>वॉइस / माइक्रोफ़ोन (Voice & Mic Access)</span>
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  बोलकर स्मार्टफ़ोन/इलेक्ट्रॉनिक्स खोजने (Voice Search) और त्वरित वॉइस सहायता के लिए।
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input
                type="checkbox"
                checked={allowMic}
                onChange={(e) => setAllowMic(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-sky-500"></div>
            </label>
          </div>

          {/* 3. Location Permission */}
          <div className={`p-3 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
            allowLocation 
              ? 'bg-slate-900/90 border-emerald-500/40 text-white' 
              : 'bg-slate-950/50 border-slate-800/80 text-slate-400'
          }`}>
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                allowLocation ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
              }`}>
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white flex items-center gap-1.5">
                  <span>लोकेशन व डिवाइस पता (Location Access)</span>
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  चेकआउट के समय 1-क्लिक में डिलीवरी पता, शहर व पिनकोड अपने-आप भरने के लिए।
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input
                type="checkbox"
                checked={allowLocation}
                onChange={(e) => setAllowLocation(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>

        </div>

        {/* Status Feedback */}
        {statusMessage && (
          <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-bold text-center animate-pulse">
            {statusMessage}
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
          <button
            type="button"
            onClick={handleGrantPermissions}
            disabled={isProcessing}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-950/40 cursor-pointer disabled:opacity-50 active:scale-98 transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>अनुमति दें और जारी रखें (Allow Selected)</span>
          </button>

          <button
            type="button"
            onClick={handleSkip}
            disabled={isProcessing}
            className="w-full sm:w-auto py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs cursor-pointer transition-colors"
          >
            <span>अभी नहीं (Skip / Continue Browsing)</span>
          </button>
        </div>

        {/* Privacy Note */}
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 pt-1">
          <Lock className="w-3 h-3 text-slate-400" />
          <span>आपकी गोपनीयता 100% सुरक्षित है। आप किसी भी समय अनुमतियाँ बदल सकते हैं।</span>
        </div>

      </div>
    </div>
  );
};
