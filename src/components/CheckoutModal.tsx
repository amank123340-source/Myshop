import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  CheckCircle, 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  Lock, 
  ArrowLeft, 
  ArrowRight, 
  Smartphone, 
  Building2, 
  QrCode,
  Download,
  Copy,
  Check,
  Sparkles,
  Receipt,
  MapPin,
  Navigation,
  Crosshair,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Map as MapIcon,
  RotateCw,
  Zap,
  UserCheck,
  PhoneCall
} from 'lucide-react';
import { CartItem, PlacedOrder, User } from '../types';
import { UPIPaymentGateway } from './UPIPaymentGateway';
import { LiveSecurityCameraModal } from './LiveSecurityCameraModal';
import { Camera } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  totalAmount: number;
  currentUser?: User;
  onSuccess: (order: PlacedOrder) => void;
}

interface GeoLocationState {
  lat: number | null;
  lng: number | null;
  accuracy: number | null;
  status: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  totalAmount,
  currentUser,
  onSuccess
}) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  
  // Clean empty initial state for every customer - NO HARDCODED ADMIN/DEV DATA
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    paymentMethod: 'upi' as 'upi' | 'card' | 'netbanking' | 'cod',
  });

  const [geoLocation, setGeoLocation] = useState<GeoLocationState>({
    lat: null,
    lng: null,
    accuracy: null,
    status: 'idle',
    message: ''
  });

  const [isSmartAutofilling, setIsSmartAutofilling] = useState(false);
  const [smartAutofillFeedback, setSmartAutofillFeedback] = useState<string | null>(null);
  const [showLiveMap, setShowLiveMap] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [upiPaymentReceipt, setUpiPaymentReceipt] = useState<{
    vpa: string;
    utr: string;
    method: string;
    appUsed?: string;
    paidAt: string;
  } | null>(null);

  const [copiedUtr, setCopiedUtr] = useState(false);
  const [isSecurityCameraOpen, setIsSecurityCameraOpen] = useState(false);
  const [isSecurityCameraVerified, setIsSecurityCameraVerified] = useState(false);
  const geoTimeoutRef = useRef<number | null>(null);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (geoTimeoutRef.current) {
        window.clearTimeout(geoTimeoutRef.current);
      }
    };
  }, []);

  const handleCloseModal = () => {
    setStep('shipping');
    onClose();
  };

  if (!isOpen) return null;

  const totalMrp = cartItems.reduce((sum, item) => {
    const origPrice = item.product.originalPrice || (item.product.price * 5);
    return sum + (origPrice * item.quantity);
  }, 0);
  const totalSavings = Math.max(0, totalMrp - totalAmount);

  // Helper: Fast Reverse Geocoding Function (Sub-2s, Dual API with Timeout)
  const fetchAddressFromCoords = async (latitude: number, longitude: number): Promise<{
    address: string;
    city: string;
    state: string;
    zip: string;
  }> => {
    let detectedAddress = '';
    let detectedCity = '';
    let detectedState = '';
    let detectedZip = '';

    // Primary: OpenStreetMap Nominatim jsonv2 (fast & detailed)
    try {
      const controller = new AbortController();
      const abortTimer = window.setTimeout(() => controller.abort(), 4000);
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
        { signal: controller.signal }
      );
      window.clearTimeout(abortTimer);

      if (res.ok) {
        const data = await res.json();
        const addr = data.address || {};

        const streetParts = [
          addr.building || addr.amenity || addr.house_number,
          addr.road || addr.street,
          addr.suburb || addr.neighbourhood || addr.residential || addr.subdistrict
        ].filter(Boolean);

        detectedAddress = streetParts.length > 0 ? streetParts.join(', ') : (data.display_name?.split(',').slice(0, 2).join(',') || '');
        detectedCity = addr.city || addr.town || addr.village || addr.city_district || addr.county || addr.state_district || '';
        detectedState = addr.state || addr.region || '';
        detectedZip = addr.postcode ? addr.postcode.replace(/\D/g, '').slice(0, 6) : '';
      }
    } catch (e1) {
      // Nominatim failed or aborted, continue to fallback
    }

    // Secondary Fallback: BigDataCloud Client Reverse Geocoder (Ultra-fast, CORS open)
    if (!detectedCity && !detectedState) {
      try {
        const controller2 = new AbortController();
        const abortTimer2 = window.setTimeout(() => controller2.abort(), 3500);
        const res2 = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
          { signal: controller2.signal }
        );
        window.clearTimeout(abortTimer2);

        if (res2.ok) {
          const data2 = await res2.json();
          detectedCity = data2.city || data2.locality || data2.localityInfo?.administrative?.[2]?.name || '';
          detectedState = data2.principalSubdivision || data2.localityInfo?.administrative?.[1]?.name || '';
          detectedZip = data2.postcode ? data2.postcode.replace(/\D/g, '').slice(0, 6) : '';
          if (!detectedAddress) {
            detectedAddress = data2.locality || `${data2.city || ''}, ${data2.principalSubdivision || ''}`;
          }
        }
      } catch (e2) {
        // Fallback failed
      }
    }

    return {
      address: detectedAddress,
      city: detectedCity,
      state: detectedState,
      zip: detectedZip
    };
  };

  // 1-CLICK SMART AUTOFILL: Fills Personal Details + Live GPS Location
  const handleSmartAutoFillAll = async () => {
    setIsSmartAutofilling(true);
    setSmartAutofillFeedback('Detecting profile & acquiring GPS coordinates...');

    // 1. Populate Profile Details (Active session or localStorage)
    let autoFirstName = formData.firstName;
    let autoLastName = formData.lastName;
    let autoEmail = formData.email;
    let autoPhone = formData.phone;

    if (currentUser && currentUser.isLoggedIn && currentUser.name) {
      const parts = currentUser.name.trim().split(' ');
      autoFirstName = parts[0] || autoFirstName;
      autoLastName = parts.slice(1).join(' ') || autoLastName;
      autoEmail = currentUser.email || autoEmail;
    } else {
      try {
        const savedProfile = localStorage.getItem('quantum_customer_profile');
        if (savedProfile) {
          const parsed = JSON.parse(savedProfile);
          autoFirstName = parsed.firstName || autoFirstName;
          autoLastName = parsed.lastName || autoLastName;
          autoEmail = parsed.email || autoEmail;
          autoPhone = parsed.phone || autoPhone;
        }
      } catch (e) {
        // ignore
      }
    }

    setFormData(prev => ({
      ...prev,
      firstName: autoFirstName,
      lastName: autoLastName,
      email: autoEmail,
      phone: autoPhone
    }));

    // 2. Fetch Live GPS & Reverse Geocoding
    if (!('geolocation' in navigator)) {
      setIsSmartAutofilling(false);
      setSmartAutofillFeedback('✓ Profile auto-filled. (GPS unavailable in browser)');
      setTimeout(() => setSmartAutofillFeedback(null), 4000);
      return;
    }

    // Safety timeout to ensure isSmartAutofilling is reset
    const safetyTimeout = window.setTimeout(() => {
      setIsSmartAutofilling(false);
      setSmartAutofillFeedback('✓ Autofill completed with available details.');
      setTimeout(() => setSmartAutofillFeedback(null), 4000);
    }, 7000);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        window.clearTimeout(safetyTimeout);
        const { latitude, longitude, accuracy } = position.coords;
        const roundedAcc = Math.round(accuracy);

        setGeoLocation({
          lat: latitude,
          lng: longitude,
          accuracy: roundedAcc,
          status: 'loading',
          message: 'Resolving address details...'
        });
        setShowLiveMap(true);

        try {
          const geoRes = await fetchAddressFromCoords(latitude, longitude);

          setFormData(prev => ({
            ...prev,
            firstName: autoFirstName || prev.firstName,
            lastName: autoLastName || prev.lastName,
            email: autoEmail || prev.email,
            phone: autoPhone || prev.phone,
            address: geoRes.address || prev.address || `GPS Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`,
            city: geoRes.city || prev.city || 'Delhi',
            state: geoRes.state || prev.state || 'Delhi',
            zip: geoRes.zip || prev.zip || ''
          }));

          setGeoLocation({
            lat: latitude,
            lng: longitude,
            accuracy: roundedAcc,
            status: 'success',
            message: geoRes.city || geoRes.state 
              ? `✓ GPS Located: ${[geoRes.city, geoRes.state, geoRes.zip].filter(Boolean).join(' • ')}`
              : `✓ GPS coordinates locked: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
          });

          setSmartAutofillFeedback('✓ All details & GPS delivery address successfully auto-filled!');
        } catch (err) {
          setGeoLocation({
            lat: latitude,
            lng: longitude,
            accuracy: roundedAcc,
            status: 'success',
            message: `GPS Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`
          });
          setSmartAutofillFeedback('✓ Profile and GPS location locked.');
        } finally {
          setIsSmartAutofilling(false);
          setTimeout(() => setSmartAutofillFeedback(null), 5000);
        }
      },
      (error) => {
        window.clearTimeout(safetyTimeout);
        setIsSmartAutofilling(false);
        let msg = 'Profile filled. GPS access denied or unavailable.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Profile filled. Location permission denied.';
        }
        setSmartAutofillFeedback(msg);
        setGeoLocation({
          lat: null,
          lng: null,
          accuracy: null,
          status: 'error',
          message: 'Location permission denied or unavailable.'
        });
        setTimeout(() => setSmartAutofillFeedback(null), 4000);
      },
      {
        enableHighAccuracy: true,
        timeout: 6000,
        maximumAge: 60000
      }
    );
  };

  // Dedicated GPS Only Auto-Fetch
  const handleUseCurrentLocation = () => {
    if (geoTimeoutRef.current) {
      window.clearTimeout(geoTimeoutRef.current);
    }

    if (!('geolocation' in navigator)) {
      setGeoLocation({
        lat: null,
        lng: null,
        accuracy: null,
        status: 'error',
        message: 'Location permission denied or unavailable. Please enter your address manually.'
      });
      return;
    }

    setGeoLocation({
      lat: null,
      lng: null,
      accuracy: null,
      status: 'loading',
      message: '🛰️ Detecting live GPS coordinates...'
    });

    geoTimeoutRef.current = window.setTimeout(() => {
      setGeoLocation(prev => {
        if (prev.status === 'loading') {
          return {
            ...prev,
            status: 'error',
            message: 'Location request timed out. Please enter your address manually or retry.'
          };
        }
        return prev;
      });
    }, 8000);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        if (geoTimeoutRef.current) {
          window.clearTimeout(geoTimeoutRef.current);
        }

        const { latitude, longitude, accuracy } = position.coords;
        const roundedAcc = Math.round(accuracy);
        
        setGeoLocation({
          lat: latitude,
          lng: longitude,
          accuracy: roundedAcc,
          status: 'loading',
          message: 'Resolving address details & PIN code...'
        });
        setShowLiveMap(true);

        try {
          const geoRes = await fetchAddressFromCoords(latitude, longitude);

          setFormData(prev => ({
            ...prev,
            address: geoRes.address || prev.address || `GPS Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`,
            city: geoRes.city || prev.city || 'Delhi',
            state: geoRes.state || prev.state || 'Delhi',
            zip: geoRes.zip || prev.zip || ''
          }));

          setGeoLocation({
            lat: latitude,
            lng: longitude,
            accuracy: roundedAcc,
            status: 'success',
            message: geoRes.city || geoRes.state 
              ? `✓ Location detected: ${[geoRes.city, geoRes.state, geoRes.zip].filter(Boolean).join(' • ')}`
              : `✓ GPS coordinates locked: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
          });
        } catch (e) {
          setGeoLocation({
            lat: latitude,
            lng: longitude,
            accuracy: roundedAcc,
            status: 'success',
            message: `GPS Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`
          });
        }
      },
      (error) => {
        if (geoTimeoutRef.current) {
          window.clearTimeout(geoTimeoutRef.current);
        }

        let msg = 'Location permission denied or unavailable. Please enter your address manually.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Location permission denied. Please allow location access or fill address manually.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'GPS signal unavailable. Please enter your address manually.';
        } else if (error.code === error.TIMEOUT) {
          msg = 'Location request timed out. Please enter your address manually.';
        }

        setGeoLocation({
          lat: null,
          lng: null,
          accuracy: null,
          status: 'error',
          message: msg
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 7000,
        maximumAge: 60000
      }
    );
  };

  // Optional: Mobile Web Contact Picker API (where supported on Chrome Android / Safari)
  const handlePickContact = async () => {
    if ('contacts' in navigator && 'ContactsManager' in window) {
      try {
        const props = ['name', 'email', 'tel'];
        const contacts = await (navigator as any).contacts.select(props, { multiple: false });
        if (contacts && contacts.length > 0) {
          const c = contacts[0];
          const fullName = c.name?.[0] || '';
          const nameParts = fullName.trim().split(' ');
          setFormData(prev => ({
            ...prev,
            firstName: nameParts[0] || prev.firstName,
            lastName: nameParts.slice(1).join(' ') || prev.lastName,
            email: c.email?.[0] || prev.email,
            phone: c.tel?.[0] ? c.tel[0].replace(/\D/g, '').slice(-10) : prev.phone
          }));
          setSmartAutofillFeedback('✓ Contact details imported successfully!');
          setTimeout(() => setSmartAutofillFeedback(null), 3000);
        }
      } catch (err) {
        // User canceled contact picker
      }
    }
  };

  const handleSubmitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save shipping profile for future convenient 1-click visits
    try {
      localStorage.setItem('quantum_customer_profile', JSON.stringify({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        state: formData.state,
        zip: formData.zip
      }));
    } catch (err) {
      // localstorage safeguard
    }

    setStep('payment');
  };

  const handleUPIComplete = (upiDetails: {
    vpa: string;
    utr: string;
    method: 'upi_qr' | 'upi_id' | 'upi_app' | 'bank_transfer' | 'custom_qr';
    appUsed?: string;
    receiverAccountLabel?: string;
  }) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newOrderId = 'QTM-IND-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(newOrderId);
      
      const receiptData = {
        ...upiDetails,
        paidAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };
      setUpiPaymentReceipt(receiptData);
      
      const fullCustomerName = `${formData.firstName} ${formData.lastName}`.trim() || 'Customer';
      const fullAddress = `${formData.address}, ${formData.city}, ${formData.state} - ${formData.zip}`.trim();
      const vendorIdList: string[] = Array.from(new Set(cartItems.map(item => item.product.vendorId || 'VENDOR-8842')));

      let methodDisplay = 'UPI Direct';
      if (upiDetails.method === 'bank_transfer') {
        methodDisplay = `Bank Transfer (IMPS/NEFT) - ${upiDetails.receiverAccountLabel || upiDetails.vpa}`;
      } else if (upiDetails.method === 'custom_qr') {
        methodDisplay = `Custom QR - ${upiDetails.receiverAccountLabel || upiDetails.vpa}`;
      } else if (upiDetails.appUsed) {
        methodDisplay = `UPI (${upiDetails.appUsed}) - ${upiDetails.receiverAccountLabel || upiDetails.vpa}`;
      } else {
        methodDisplay = `UPI (${upiDetails.vpa})`;
      }

      const placedOrder: PlacedOrder = {
        id: newOrderId,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        items: cartItems.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          image: item.product.image,
          vendorId: item.product.vendorId || 'VENDOR-8842',
          sellerName: item.product.sellerName || 'अमन इलेक्ट्रॉनिक्स डिजिटल हब',
          sellerPhone: item.product.sellerPhone || '+91 98765 43210',
          category: item.product.category,
          selectedColor: item.selectedColor
        })),
        total: totalAmount,
        paymentMethod: methodDisplay,
        utrNumber: upiDetails.utr,
        status: 'Confirmed',
        trackingNumber: 'DEL-EXP-' + Math.floor(1000000 + Math.random() * 9000000),
        estimatedDelivery: 'Tomorrow by 2:00 PM (Express ₹0)',
        customerName: fullCustomerName,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        customerAddress: fullAddress,
        customerCity: formData.city,
        customerState: formData.state,
        customerZip: formData.zip,
        customerGps: geoLocation.lat && geoLocation.lng ? `${geoLocation.lat.toFixed(5)}, ${geoLocation.lng.toFixed(5)}` : undefined,
        vendorIds: vendorIdList
      };

      setStep('confirmation');
      onSuccess(placedOrder);
    }, 1200);
  };

  const handleCardOrCodPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newOrderId = 'QTM-IND-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(newOrderId);

      const fullCustomerName = `${formData.firstName} ${formData.lastName}`.trim() || 'Customer';
      const fullAddress = `${formData.address}, ${formData.city}, ${formData.state} - ${formData.zip}`.trim();
      const vendorIdList: string[] = Array.from(new Set(cartItems.map(item => item.product.vendorId || 'VENDOR-8842')));

      const placedOrder: PlacedOrder = {
        id: newOrderId,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        items: cartItems.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          image: item.product.image,
          vendorId: item.product.vendorId || 'VENDOR-8842',
          sellerName: item.product.sellerName || 'अमन इलेक्ट्रॉनिक्स डिजिटल हब',
          sellerPhone: item.product.sellerPhone || '+91 98765 43210',
          category: item.product.category,
          selectedColor: item.selectedColor
        })),
        total: totalAmount,
        paymentMethod: formData.paymentMethod === 'card' ? 'Debit/Credit Card (RuPay/Visa)' : formData.paymentMethod === 'netbanking' ? 'NetBanking' : 'Cash on Delivery (COD)',
        status: 'Confirmed',
        trackingNumber: 'DEL-EXP-' + Math.floor(1000000 + Math.random() * 9000000),
        estimatedDelivery: 'Tomorrow by 2:00 PM (Express ₹0)',
        customerName: fullCustomerName,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        customerAddress: fullAddress,
        customerCity: formData.city,
        customerState: formData.state,
        customerZip: formData.zip,
        customerGps: geoLocation.lat && geoLocation.lng ? `${geoLocation.lat.toFixed(5)}, ${geoLocation.lng.toFixed(5)}` : undefined,
        vendorIds: vendorIdList
      };

      setStep('confirmation');
      onSuccess(placedOrder);
    }, 1400);
  };

  const copyUtrToClipboard = () => {
    if (upiPaymentReceipt?.utr) {
      navigator.clipboard.writeText(upiPaymentReceipt.utr);
      setCopiedUtr(true);
      setTimeout(() => setCopiedUtr(false), 2000);
    }
  };

  const hasContactPicker = typeof navigator !== 'undefined' && 'contacts' in navigator && 'ContactsManager' in window;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="bg-[#151b26] border border-slate-700/80 rounded-xl sm:rounded-2xl w-full max-w-2xl text-white shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-auto">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-[#12161f]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 p-[2px] flex items-center justify-center shadow-lg shrink-0">
              <div className="w-full h-full bg-[#12161f] rounded-[8px] flex items-center justify-center">
                <svg className="w-4 h-4 text-orange-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                  My Shop (माय शॉप)
                </h3>
                <span className="px-1.5 py-0.5 rounded bg-orange-500/20 text-[10px] font-bold text-orange-400">
                  Secure Checkout
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Amount Payable: <span className="text-orange-400 font-bold">₹{totalAmount.toLocaleString('en-IN')}</span> (सबसे सस्ता, 80% डिस्काउंट)
              </p>
            </div>
          </div>
          {step !== 'confirmation' && (
            <button 
              id="checkout-close-modal-btn"
              onClick={handleCloseModal}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Step Indicator */}
        {step !== 'confirmation' && (
          <div className="grid grid-cols-2 bg-slate-900/60 border-b border-slate-800 text-xs font-semibold">
            <div className={`p-3 text-center border-r border-slate-800 flex items-center justify-center gap-2 ${step === 'shipping' ? 'text-orange-400 bg-slate-800/50' : 'text-slate-400'}`}>
              <Truck className="w-4 h-4" />
              <span>1. Delivery Address</span>
            </div>
            <div className={`p-3 text-center flex items-center justify-center gap-2 ${step === 'payment' ? 'text-orange-400 bg-slate-800/50' : 'text-slate-400'}`}>
              <Smartphone className="w-4 h-4" />
              <span>2. UPI / Fast Pay</span>
            </div>
          </div>
        )}

        {/* Step 1: Shipping Details with 1-Click Smart Autofill & GPS Geolocation */}
        {step === 'shipping' && (
          <form onSubmit={handleSubmitShipping} className="p-4 sm:p-6 space-y-4">
            
            {/* ⚡ 1-CLICK SMART AUTOFILL MASTER BANNER */}
            <div className="bg-gradient-to-r from-orange-950/40 via-[#182232] to-slate-900 border border-orange-500/50 rounded-xl p-3.5 sm:p-4 shadow-lg relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
                <div className="flex items-start sm:items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center shrink-0 text-orange-400 shadow-inner">
                    <Zap className={`w-5 h-5 ${isSmartAutofilling ? 'animate-bounce text-amber-300' : 'text-orange-400'}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-extrabold text-white font-['Outfit'] flex items-center gap-1.5">
                        <span>1-Click Smart Auto-Fill</span>
                        <span className="px-1.5 py-0.2 rounded bg-orange-500/20 text-orange-400 text-[10px] font-bold border border-orange-500/30">FAST</span>
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Populate your profile details & pinpoint GPS delivery address in 1 click
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {/* Live Camera Security Verification */}
                  <button
                    type="button"
                    onClick={() => setIsSecurityCameraOpen(true)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      isSecurityCameraVerified
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-800 hover:bg-slate-700 border-amber-500/40 text-amber-300 hover:text-amber-200'
                    }`}
                    title="सुरक्षा कारणों से लाइव कैमरा एक्सेस सत्यापन"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>{isSecurityCameraVerified ? 'Camera Verified ✓' : 'Live Camera Check 📷'}</span>
                  </button>

                  {hasContactPicker && (
                    <button
                      type="button"
                      onClick={handlePickContact}
                      className="px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors cursor-pointer"
                      title="Select contact from mobile device"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-sky-400" />
                      <span className="hidden sm:inline">Pick Contact</span>
                    </button>
                  )}

                  <button
                    type="button"
                    id="checkout-smart-autofill-btn"
                    onClick={handleSmartAutoFillAll}
                    disabled={isSmartAutofilling}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:from-slate-700 disabled:to-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-950/50 active:scale-95 cursor-pointer"
                  >
                    {isSmartAutofilling ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Auto-Filling...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
                        <span>Auto-Fill All Details</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Status Message Feedback */}
              {(smartAutofillFeedback || geoLocation.message) && (
                <div className="mt-2.5 pt-2 border-t border-slate-800 text-xs flex items-center justify-between flex-wrap gap-2 text-emerald-400">
                  <div className="flex items-center gap-1.5">
                    {isSmartAutofilling || geoLocation.status === 'loading' ? (
                      <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin text-sky-400" />
                    ) : geoLocation.status === 'error' ? (
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                    )}
                    <span className={`font-medium ${geoLocation.status === 'error' ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {smartAutofillFeedback || geoLocation.message}
                    </span>
                  </div>

                  {geoLocation.lat && geoLocation.lng && (
                    <button
                      type="button"
                      onClick={() => setShowLiveMap(!showLiveMap)}
                      className="text-[11px] underline text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <MapIcon className="w-3 h-3" />
                      <span>{showLiveMap ? 'Hide Map' : 'View Delivery Map'}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Dynamic Interactive Delivery Roadmap Centering on Customer GPS */}
              {showLiveMap && geoLocation.lat && geoLocation.lng && (
                <div className="mt-3 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 relative">
                  <div className="p-2 bg-slate-900 text-[10px] text-slate-300 flex items-center justify-between border-b border-slate-800">
                    <span className="flex items-center gap-1 font-bold text-orange-400">
                      <MapPin className="w-3 h-3 text-orange-400" /> Live Delivery Destination: {geoLocation.lat.toFixed(4)}, {geoLocation.lng.toFixed(4)}
                    </span>
                    <span className="text-emerald-400">GPS Accuracy: ±{geoLocation.accuracy}m</span>
                  </div>
                  <iframe
                    title="Customer Delivery Destination Map"
                    width="100%"
                    height="150"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight={0}
                    marginWidth={0}
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${geoLocation.lng - 0.008}%2C${geoLocation.lat - 0.005}%2C${geoLocation.lng + 0.008}%2C${geoLocation.lat + 0.005}&layer=mapnik&marker=${geoLocation.lat}%2C${geoLocation.lng}`}
                    className="w-full filter invert-[85%] hue-rotate-180 contrast-125"
                  />
                </div>
              )}
            </div>

            {/* Standard Contact & Name Form with HTML Autocomplete (Fully Editable) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label htmlFor="checkout-first-name" className="block text-xs font-medium text-slate-300 mb-1">
                  First Name <span className="text-orange-400">*</span>
                </label>
                <input
                  id="checkout-first-name"
                  name="given-name"
                  type="text"
                  required
                  autoComplete="given-name"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="checkout-last-name" className="block text-xs font-medium text-slate-300 mb-1">
                  Last Name <span className="text-orange-400">*</span>
                </label>
                <input
                  id="checkout-last-name"
                  name="family-name"
                  type="text"
                  required
                  autoComplete="family-name"
                  placeholder="Enter your last name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="checkout-phone" className="block text-xs font-medium text-slate-300 mb-1">
                Phone Number (For Delivery & UPI SMS) <span className="text-orange-400">*</span>
              </label>
              <input
                id="checkout-phone"
                name="tel"
                type="tel"
                required
                autoComplete="tel"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="checkout-address" className="block text-xs font-medium text-slate-300">
                  Doorstep Address / House No. / Street / Landmark <span className="text-orange-400">*</span>
                </label>
                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={geoLocation.status === 'loading'}
                  className="text-[11px] text-orange-400 hover:text-orange-300 flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Navigation className="w-3 h-3" />
                  <span>GPS Auto-Locate Address</span>
                </button>
              </div>
              <input
                id="checkout-address"
                name="street-address"
                type="text"
                required
                autoComplete="street-address"
                placeholder="House / Flat No., Building Name, Street, Landmark"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div>
                <label htmlFor="checkout-city" className="block text-xs font-medium text-slate-300 mb-1">
                  City / District <span className="text-orange-400">*</span>
                </label>
                <input
                  id="checkout-city"
                  name="address-level2"
                  type="text"
                  required
                  autoComplete="address-level2"
                  placeholder="City / District"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="checkout-state" className="block text-xs font-medium text-slate-300 mb-1">
                  State <span className="text-orange-400">*</span>
                </label>
                <input
                  id="checkout-state"
                  name="address-level1"
                  type="text"
                  required
                  autoComplete="address-level1"
                  placeholder="State / Region"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="checkout-zip" className="block text-xs font-medium text-slate-300 mb-1">
                  PIN Code <span className="text-orange-400">*</span>
                </label>
                <input
                  id="checkout-zip"
                  name="postal-code"
                  type="text"
                  required
                  autoComplete="postal-code"
                  placeholder="6-digit PIN"
                  maxLength={6}
                  value={formData.zip}
                  onChange={(e) => setFormData({ ...formData, zip: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 font-mono transition-colors"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>100% Free Express Doorstep Dispatch across India</span>
              </div>

              <button
                type="submit"
                id="checkout-proceed-to-payment-btn"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-950/40 cursor-pointer transition-colors"
              >
                <span>Proceed to UPI Payment (₹{totalAmount.toLocaleString('en-IN')})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Payment Methods (Primary: UPI Gateway) */}
        {step === 'payment' && (
          <div className="p-4 sm:p-6 space-y-4">
            
            {/* 80% Discount Transparent Billing Breakdown */}
            <div className="bg-[#111722] border border-orange-500/30 rounded-xl p-3.5 sm:p-4 text-xs">
              <div className="flex justify-between items-center pb-2 mb-2 border-b border-slate-800">
                <span className="text-slate-400">Total MRP Value (Original):</span>
                <span className="text-slate-400 line-through font-mono">₹{totalMrp.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center pb-2 mb-2 border-b border-slate-800 text-red-400 font-bold">
                <span>Flat 80% Mega Discount:</span>
                <span>-₹{totalSavings.toLocaleString('en-IN')} (80% Off)</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <div>
                  <span className="text-white font-extrabold text-sm block font-['Outfit']">
                    Net Payable Amount:
                  </span>
                  <span className="text-[10px] text-emerald-400 font-medium">
                    ✓ Exact amount to pay via Google Pay / PhonePe / Paytm / QR
                  </span>
                </div>
                <span className="text-xl sm:text-2xl font-extrabold text-orange-400 font-['Outfit']">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                id="payment-tab-upi"
                onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                className={`p-2.5 sm:p-3 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  formData.paymentMethod === 'upi' 
                    ? 'border-orange-500 bg-orange-500/10 text-white shadow-sm ring-1 ring-orange-500/40' 
                    : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1">
                  <Smartphone className="w-3.5 h-3.5 text-orange-400" />
                  <span>UPI / QR</span>
                </div>
                <span className="text-[9px] text-emerald-400 font-normal">Fast & Secure</span>
              </button>

              <button
                type="button"
                id="payment-tab-card"
                onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                className={`p-2.5 sm:p-3 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  formData.paymentMethod === 'card' 
                    ? 'border-orange-500 bg-orange-500/10 text-white shadow-sm' 
                    : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5 text-sky-400" />
                  <span>RuPay / Card</span>
                </div>
                <span className="text-[9px] text-slate-500 font-normal">Debit / Credit</span>
              </button>

              <button
                type="button"
                id="payment-tab-netbanking"
                onClick={() => setFormData({ ...formData, paymentMethod: 'netbanking' })}
                className={`p-2.5 sm:p-3 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  formData.paymentMethod === 'netbanking' 
                    ? 'border-orange-500 bg-orange-500/10 text-white shadow-sm' 
                    : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>NetBanking</span>
                </div>
                <span className="text-[9px] text-slate-500 font-normal">50+ Banks</span>
              </button>

              <button
                type="button"
                id="payment-tab-cod"
                onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                className={`p-2.5 sm:p-3 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  formData.paymentMethod === 'cod' 
                    ? 'border-orange-500 bg-orange-500/10 text-white shadow-sm' 
                    : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-amber-400" />
                  <span>COD</span>
                </div>
                <span className="text-[9px] text-slate-500 font-normal">Doorstep Cash</span>
              </button>
            </div>

            {/* IF UPI SELECTED: Load Interactive UPI Gateway Component */}
            {formData.paymentMethod === 'upi' && (
              <UPIPaymentGateway
                totalAmount={totalAmount}
                customerName={`${formData.firstName} ${formData.lastName}`.trim() || 'Customer'}
                customerPhone={formData.phone}
                onPaymentComplete={handleUPIComplete}
                isProcessing={isProcessing}
              />
            )}

            {/* IF CARD SELECTED */}
            {formData.paymentMethod === 'card' && (
              <form onSubmit={handleCardOrCodPayment} className="space-y-3 bg-[#12161f] p-4 rounded-2xl border border-slate-800">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">RuPay / Visa / MasterCard Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      autoComplete="cc-number"
                      placeholder="•••• •••• •••• ••••"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 pl-10 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                    <CreditCard className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      required
                      autoComplete="cc-exp"
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">CVV</label>
                    <input
                      type="password"
                      required
                      autoComplete="cc-csc"
                      maxLength={4}
                      placeholder="•••"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>

                <div className="pt-3 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm cursor-pointer"
                  >
                    {isProcessing ? 'Processing Card...' : `Pay ₹${totalAmount.toLocaleString('en-IN')}`}
                  </button>
                </div>
              </form>
            )}

            {/* IF NETBANKING SELECTED */}
            {formData.paymentMethod === 'netbanking' && (
              <form onSubmit={handleCardOrCodPayment} className="space-y-3 bg-[#12161f] p-4 rounded-2xl border border-slate-800">
                <label className="block text-xs font-medium text-slate-300">Select Bank for Direct Debit:</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Bank', 'Punjab National Bank', 'Bank of Baroda', 'Other Banks'].map((bank) => (
                    <button
                      key={bank}
                      type="button"
                      className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold hover:border-orange-500 focus:border-orange-500 focus:bg-orange-500/10 focus:text-white transition-all text-center cursor-pointer"
                    >
                      {bank}
                    </button>
                  ))}
                </div>

                <div className="pt-3 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm cursor-pointer"
                  >
                    {isProcessing ? 'Connecting Bank...' : `Pay ₹${totalAmount.toLocaleString('en-IN')} via NetBanking`}
                  </button>
                </div>
              </form>
            )}

            {/* IF COD SELECTED */}
            {formData.paymentMethod === 'cod' && (
              <form onSubmit={handleCardOrCodPayment} className="space-y-3 bg-[#12161f] p-4 rounded-2xl border border-slate-800">
                <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Cash on Delivery available. Pay ₹${totalAmount.toLocaleString('en-IN')} cash upon doorstep delivery.</span>
                </div>

                <div className="pt-3 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm cursor-pointer"
                  >
                    {isProcessing ? 'Placing COD Order...' : `Confirm Cash on Delivery (₹${totalAmount.toLocaleString('en-IN')})`}
                  </button>
                </div>
              </form>
            )}

            {/* Back button if in UPI mode */}
            {formData.paymentMethod === 'upi' && (
              <div className="pt-2 flex justify-start">
                <button
                  type="button"
                  onClick={() => setStep('shipping')}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Change Delivery Address</span>
                </button>
              </div>
            )}

          </div>
        )}

        {/* Step 3: Confirmation Screen with UPI Receipt */}
        {step === 'confirmation' && (
          <div className="p-6 sm:p-8 text-center space-y-4 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-xl shadow-emerald-950/40">
              <CheckCircle className="w-8 h-8" />
            </div>
            
            <h3 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit']">
              Order Confirmed! भुगतान सफल हुआ!
            </h3>
            
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Aapka order successfully confirm ho gaya hai. 80% discount ke sath aapka parcel express courier se dispatch ho raha hai.
            </p>

            {/* UPI Payment Invoice / Receipt Card */}
            <div className="bg-[#12161f] border border-slate-800 rounded-2xl p-4 max-w-md mx-auto text-left text-xs space-y-2.5 text-slate-300 shadow-inner">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-orange-400" />
                  <span className="font-bold text-white">Quantum UPI Tax Invoice</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                  PAID (NPCI)
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Order ID:</span>
                <strong className="text-orange-400 font-mono">{orderId}</strong>
              </div>

              {upiPaymentReceipt && (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">NPCI UTR / Ref No:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-emerald-400 font-bold">{upiPaymentReceipt.utr}</span>
                      <button 
                        onClick={copyUtrToClipboard}
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
                        title="Copy UTR"
                      >
                        {copiedUtr ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">Paid Via:</span>
                    <span className="text-white font-medium">{upiPaymentReceipt.appUsed || 'UPI Instant Pay'}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">Payment Timestamp:</span>
                    <span className="text-slate-300 font-mono">{upiPaymentReceipt.paidAt}</span>
                  </div>
                </>
              )}

              <div className="flex justify-between">
                <span className="text-slate-400">Merchant / Beneficiary:</span>
                <span className="text-white font-medium">Mr aman (<span className="text-orange-400 font-mono">kmr660935@oksbi</span>)</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Total Amount Paid:</span>
                <strong className="text-white font-extrabold text-sm font-['Outfit']">₹{totalAmount.toLocaleString('en-IN')}</strong>
              </div>

              <div className="flex justify-between pt-1 border-t border-slate-800/80">
                <span className="text-slate-400">Customer Delivery Address:</span>
                <span className="text-slate-200 text-right max-w-[200px] truncate">{formData.address || 'Address on file'}, {formData.city}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleCloseModal}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm cursor-pointer shadow-lg transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

        {/* Live Security Camera Modal */}
        <LiveSecurityCameraModal
          isOpen={isSecurityCameraOpen}
          onClose={() => setIsSecurityCameraOpen(false)}
          onVerified={(snap) => {
            setIsSecurityCameraVerified(true);
          }}
          title="चेकआउट सुरक्षा सत्यापन (Live Security Camera Check)"
          subtitle="सुरक्षा कारणों से लाइव कैमरा एक्सेस द्वारा पहचान व एंटी-फ्रॉड सत्यापन"
        />

      </div>
    </div>
  );
};
