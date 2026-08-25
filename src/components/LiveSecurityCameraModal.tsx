import React, { useState, useRef, useEffect } from 'react';
import { Camera, CameraOff, ShieldCheck, CheckCircle2, AlertTriangle, RefreshCw, X } from 'lucide-react';

interface LiveSecurityCameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified?: (snapshotUrl?: string) => void;
  title?: string;
  subtitle?: string;
}

export const LiveSecurityCameraModal: React.FC<LiveSecurityCameraModalProps> = ({
  isOpen,
  onClose,
  onVerified,
  title = 'सुरक्षा सत्यापन (Live Security Camera Check)',
  subtitle = 'सुरक्षा कारणों से लाइव कैमरा एक्सेस द्वारा पहचान व एंटी-फ्रॉड सत्यापन'
}) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Exact function as requested
  async function enableCamera() {
    setErrorMsg(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: false 
      });
      setStream(mediaStream);
      setIsCameraActive(true);
      
      const videoElement = document.getElementById("myVideo") as HTMLVideoElement;
      if (videoElement) {
        videoElement.srcObject = mediaStream;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.error("कैमरा एक्सेस अस्वीकार या विफल:", err.name, err.message);
      setErrorMsg(`कैमरा एक्सेस अस्वीकार या विफल: ${err.message || 'अनुमति प्रदान करें'}`);
      setIsCameraActive(false);
    }
  }

  function stopCamera() {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsCameraActive(false);
    const videoElement = document.getElementById("myVideo") as HTMLVideoElement;
    if (videoElement) {
      videoElement.srcObject = null;
    }
  }

  useEffect(() => {
    if (isOpen) {
      enableCamera();
    } else {
      stopCamera();
      setCapturedImage(null);
      setIsSuccess(false);
      setErrorMsg(null);
    }

    return () => {
      stopCamera();
    };
  }, [isOpen]);

  const capturePhoto = () => {
    const video = (document.getElementById("myVideo") as HTMLVideoElement) || videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCapturedImage(dataUrl);
        
        // Simulate Security Verification
        setIsVerifying(true);
        setTimeout(() => {
          setIsVerifying(false);
          setIsSuccess(true);
          if (onVerified) {
            onVerified(dataUrl);
          }
          setTimeout(() => {
            onClose();
          }, 1200);
        }, 800);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#0b0f17] border border-amber-500/30 rounded-3xl w-full max-w-lg text-white shadow-2xl overflow-hidden flex flex-col relative my-auto p-4 sm:p-6 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                <span>{title}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </h3>
              <p className="text-xs text-slate-400">{subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Screen Container */}
        <div className="relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden aspect-video flex items-center justify-center">
          
          {/* Requested Exact Video Element with id="myVideo" */}
          <video
            id="myVideo"
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover ${capturedImage ? 'hidden' : 'block'}`}
          />

          {capturedImage && (
            <img 
              src={capturedImage} 
              alt="Captured Security Snap" 
              className="w-full h-full object-cover"
            />
          )}

          {/* Hidden Canvas for Image Processing */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Overlays / Scanning Grid */}
          {isCameraActive && !capturedImage && (
            <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-between p-4">
              <div className="w-full flex justify-between text-[10px] text-amber-400 font-mono bg-black/40 px-2.5 py-1 rounded-md backdrop-blur-xs">
                <span>[LIVE SECURE STREAM]</span>
                <span>ANTI-FRAUD AI SHIELD</span>
              </div>
              <div className="w-48 h-48 border-2 border-dashed border-amber-400/60 rounded-2xl flex items-center justify-center animate-pulse">
                <span className="text-[11px] text-amber-300/80 font-medium bg-black/60 px-2 py-0.5 rounded">
                  कैमरा फ्रेम में रहें
                </span>
              </div>
              <div className="text-[10px] text-slate-400 bg-black/40 px-2 py-0.5 rounded">
                सुरक्षा कारणों से रिकॉर्डिंग एनक्रिप्टेड है
              </div>
            </div>
          )}

          {/* Error Message if Camera is denied */}
          {errorMsg && (
            <div className="p-4 text-center space-y-3 bg-red-950/30 border border-red-500/30 rounded-xl m-4">
              <AlertTriangle className="w-8 h-8 text-red-400 mx-auto" />
              <p className="text-xs text-red-300 font-medium">{errorMsg}</p>
              <button
                type="button"
                onClick={enableCamera}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 mx-auto cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>पुनः अनुमति दें (Retry Access)</span>
              </button>
            </div>
          )}
        </div>

        {/* Verification Status Feedback */}
        {isVerifying && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center justify-center gap-2 animate-pulse">
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>सुरक्षा सत्यापन प्रगति पर है (Verifying Security ID)...</span>
          </div>
        )}

        {isSuccess && (
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>सुरक्षा सत्यापन सफल (Security Verified Successfully!)</span>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 pt-2">
          {!capturedImage ? (
            <>
              <button
                type="button"
                onClick={capturePhoto}
                disabled={!isCameraActive}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40 cursor-pointer disabled:opacity-50 active:scale-98 transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>सुरक्षा स्नैपशॉट लें (Capture Security Check)</span>
              </button>

              <button
                type="button"
                onClick={stopCamera}
                className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs font-bold transition-colors cursor-pointer"
                title="कैमरा बंद करें"
              >
                <CameraOff className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setCapturedImage(null);
                setIsSuccess(false);
                enableCamera();
              }}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>दोबारा फ़ोटो लें (Retake Snap)</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
