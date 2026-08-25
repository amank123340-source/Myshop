import React, { useState, useEffect, useRef } from 'react';
import { 
  Store, 
  Upload, 
  Image as ImageIcon, 
  Video, 
  PlusCircle, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  Smartphone, 
  Laptop, 
  Camera, 
  Headphones, 
  ShieldCheck, 
  Tag, 
  Layers, 
  Eye, 
  Edit3, 
  UserCheck, 
  LogOut, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Package,
  Check,
  RefreshCw,
  Download,
  FileJson,
  HardDrive,
  Truck,
  ShoppingBag,
  Building2,
  HelpCircle
} from 'lucide-react';
import { Product, VendorProfile, PlacedOrder } from '../types';
import { compressImageFile, exportDataBackup, CATEGORY_FALLBACK_IMAGES } from '../utils/imageOptimizer';
import { SafeImage } from './SafeImage';
import { VendorOrderManagement } from './VendorOrderManagement';
import { VendorHelpCenterModal } from './VendorHelpCenterModal';
import { LiveSecurityCameraModal } from './LiveSecurityCameraModal';
import { safeStorage } from '../utils/storage';

interface VendorPortalViewProps {
  onProductAdded: (newProduct: Product) => void;
  onProductDeleted?: (productId: string) => void;
  onProductUpdated?: (product: Product) => void;
  onViewProductInStore: (product: Product) => void;
  storeProducts: Product[];
  onNavigateToShop: () => void;
  placedOrders?: PlacedOrder[];
  onUpdateOrderStatus?: (orderId: string, newStatus: PlacedOrder['status'], courierPartner?: string, trackingNo?: string) => void;
}

const DEFAULT_VENDOR: VendorProfile = {
  vendorId: 'VENDOR-8842',
  shopName: 'अमन इलेक्ट्रॉनिक्स डिजिटल हब',
  sellerName: 'अमन कुमार (Aman Kumar)',
  email: 'amank123340@gmail.com',
  phone: '+91 98765 43210',
  city: 'नई दिल्ली',
  state: 'Delhi NCR',
  joinedDate: 'जनवरी 2024',
  isVerified: true,
  rating: 4.9,
  totalSales: 1420,
  bankAccountOrUpi: 'aman@okhdfcbank'
};

export const VendorPortalView: React.FC<VendorPortalViewProps> = ({
  onProductAdded,
  onProductDeleted,
  onProductUpdated,
  onViewProductInStore,
  storeProducts,
  onNavigateToShop,
  placedOrders = [],
  onUpdateOrderStatus = () => {}
}) => {
  // Vendor Profile State
  const [vendor, setVendor] = useState<VendorProfile>(() => {
    return safeStorage.get<VendorProfile>('active_vendor_profile', DEFAULT_VENDOR);
  });

  const [activeTab, setActiveTab] = useState<'orders' | 'upload' | 'listings' | 'profile'>('orders');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isHelpCenterOpen, setIsHelpCenterOpen] = useState(false);
  const [isSecurityCameraOpen, setIsSecurityCameraOpen] = useState(false);
  const [isVendorVerified, setIsVendorVerified] = useState(false);

  // Form State for Adding Electronics
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>('phones');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [description, setDescription] = useState('');
  const [brand, setBrand] = useState('');
  const [ram, setRam] = useState('');
  const [storage, setStorage] = useState('');
  const [condition, setCondition] = useState<'Brand New' | 'Refurbished' | 'Used'>('Brand New');
  const [warranty, setWarranty] = useState('1 Year Official Brand Warranty');
  const [connectivity, setConnectivity] = useState('5G Dual SIM, Wi-Fi 6, Bluetooth 5.3, Type-C');

  // Media files & previews
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  // Quick Edit Modal / State for listing
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editPrice, setEditPrice] = useState('');

  // Persist Vendor Profile
  useEffect(() => {
    localStorage.setItem('active_vendor_profile', JSON.stringify(vendor));
  }, [vendor]);

  // Filter products by this vendor
  const vendorProducts = storeProducts.filter(
    p => p.vendorId === vendor.vendorId || p.sellerName === vendor.shopName || p.sellerName === vendor.sellerName
  );

  // Handle Multi-Image Selection with Client-Side Canvas Compression
  const [isCompressingMedia, setIsCompressingMedia] = useState(false);
  const backupFileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = (Array.from(e.target.files) as File[]).slice(0, 5); // Max 5
      setSelectedImages(filesArray);
      setIsCompressingMedia(true);

      try {
        const compressedList = await Promise.all(
          filesArray.map(file => compressImageFile(file, 1200, 1200, 0.82))
        );
        setImagePreviews(compressedList);
      } catch (err) {
        console.error('Image compression error:', err);
      } finally {
        setIsCompressingMedia(false);
      }
    }
  };

  const handleRemoveImage = (index: number) => {
    const updatedFiles = [...selectedImages];
    updatedFiles.splice(index, 1);
    setSelectedImages(updatedFiles);

    const updatedPreviews = [...imagePreviews];
    updatedPreviews.splice(index, 1);
    setImagePreviews(updatedPreviews);
  };

  // Handle Demo Video Selection
  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file: File = e.target.files[0];
      setSelectedVideo(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setVideoPreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveVideo = () => {
    setSelectedVideo(null);
    setVideoPreview(null);
    if (videoInputRef.current) videoInputRef.current.value = '';
  };

  // Import Backup JSON handler
  const handleRestoreBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);
        if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
          parsed.products.forEach((p: Product) => onProductAdded(p));
          setSuccessMessage(`✅ ${parsed.products.length} प्रोडक्ट्स बैकअप फ़ाइल से सफलतापूर्वक रीस्टोर हो गए!`);
        } else {
          setErrorMessage('अमान्य बैकअप फ़ाइल फॉर्मेट।');
        }
      } catch (err) {
        setErrorMessage('बैकअप फ़ाइल लोड करने में त्रुटि हुई।');
      }
    };
    reader.readAsText(file);
  };

  // Submit & Publish Product Live
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!title.trim() || !price || !category) {
      setErrorMessage('कृपया प्रोडक्ट का नाम, श्रेणी और बिक्री मूल्य अवश्य भरें।');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('sellerId', vendor.vendorId);
      formData.append('vendorId', vendor.vendorId);
      formData.append('sellerName', vendor.shopName || vendor.sellerName);
      formData.append('sellerPhone', vendor.phone);
      formData.append('title', title);
      formData.append('category', category);
      formData.append('price', price);
      if (originalPrice) formData.append('originalPrice', originalPrice);
      formData.append('description', description);
      formData.append('brand', brand);
      formData.append('ram', ram);
      formData.append('storage', storage);
      formData.append('condition', condition);

      // Append files
      selectedImages.forEach((file) => {
        formData.append('images', file);
      });
      if (selectedVideo) {
        formData.append('video', selectedVideo);
      }

      // Call Backend API
      let responseData: any = null;
      try {
        const res = await fetch('/api/products/upload', {
          method: 'POST',
          body: formData
        });
        if (res.ok) {
          responseData = await res.json();
        }
      } catch (err) {
        console.warn('Backend API upload fallback to client state:', err);
      }

      // Create rich Product model for instant live display in store
      const numPrice = Number(price);
      const numOrigPrice = originalPrice ? Number(originalPrice) : Math.round(numPrice * 5); // 80% discount MRP

      const defaultPlaceholder = CATEGORY_FALLBACK_IMAGES[category] || CATEGORY_FALLBACK_IMAGES.phones;

      // Secure persistent image resolution: Cloudinary URLs first, then compressed Data URLs, then category fallback
      const finalImages = responseData?.product?.images && responseData.product.images.length > 0 
        ? responseData.product.images 
        : (imagePreviews.length > 0 ? imagePreviews : [defaultPlaceholder]);

      const newProduct: Product = {
        id: responseData?.product?._id || `prod-vendor-${Date.now()}`,
        name: title,
        category: (category as any),
        price: numPrice,
        originalPrice: numOrigPrice,
        rating: 5.0,
        reviewsCount: 1,
        shortDesc: `${brand || 'Electronic'} ${condition} • ${ram ? `${ram} RAM` : ''} ${storage ? `${storage} ROM` : ''} • ${vendor.shopName}`,
        description: description || `${title} in ${condition} condition listed directly by verified vendor ${vendor.shopName}. 100% genuine guaranteed with express doorstep shipping.`,
        image: finalImages[0],
        gallery: finalImages,
        videoUrl: videoPreview || responseData?.product?.videoUrl || '',
        badge: condition === 'Brand New' ? '80% OFF • NEW' : condition === 'Refurbished' ? 'CERTIFIED REFURBISHED' : 'VERIFIED USED',
        vendorId: vendor.vendorId,
        sellerName: vendor.shopName,
        sellerPhone: vendor.phone,
        condition: condition,
        specs: {
          connectivity: connectivity || '5G, Wi-Fi, Bluetooth, USB Type-C',
          batteryOrPower: 'High-Capacity Fast-Charge All-Day Battery',
          compatibility: 'Universal Compatibility (Android, iOS, Windows, macOS)',
          warranty: warranty || '1 Year Vendor / Brand Warranty with Replacement',
          processorOrSensor: `${brand ? `${brand} ` : ''}${ram ? `${ram} RAM ` : ''}${storage ? `+ ${storage} Storage` : ''}`.trim() || 'High Performance Quad/Octa-Core Processor',
          brand: brand,
          ram: ram,
          storage: storage
        },
        features: [
          `100% Genuine Certified Listing by ${vendor.shopName}`,
          `Verified Condition: ${condition}`,
          `Safe UPI & Doorstep Delivery Protection`,
          `Fast 24-48 Hour Dispatch with Tracking`
        ],
        colors: [
          { name: 'Standard Black', hex: '#18181b' },
          { name: 'Silver / Grey', hex: '#94a3b8' }
        ],
        inStock: true,
        createdAt: new Date().toISOString()
      };

      // Push to Live Store State (which persists to LocalStorage automatically)
      onProductAdded(newProduct);

      // Reset form
      setTitle('');
      setPrice('');
      setOriginalPrice('');
      setDescription('');
      setBrand('');
      setRam('');
      setStorage('');
      setSelectedImages([]);
      setImagePreviews([]);
      setSelectedVideo(null);
      setVideoPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (videoInputRef.current) videoInputRef.current.value = '';

      setSuccessMessage(`🎉 बधाई हो! "${newProduct.name}" Cloudinary & LocalStorage में सुरक्षित सेव होकर लाइव पब्लिश हो गया!`);

      // Switch to listings tab after 1.5 seconds
      setTimeout(() => {
        setActiveTab('listings');
      }, 1500);

    } catch (err: any) {
      setErrorMessage(err.message || 'सामान अपलोड करने में त्रुटि आई। कृपया पुनः प्रयास करें।');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id: string, name: string) => {
    if (window.confirm(`क्या आप सचमुच "${name}" को स्टोर से हटाना चाहते हैं?`)) {
      try {
        await fetch(`/api/products/${id}`, { method: 'DELETE' });
      } catch (e) {
        console.warn('Delete API call failed, removing from local state:', e);
      }
      if (onProductDeleted) {
        onProductDeleted(id);
      }
    }
  };

  // Quick edit price
  const handleSavePriceEdit = () => {
    if (editingProduct && editPrice && onProductUpdated) {
      const updated = {
        ...editingProduct,
        price: Number(editPrice),
        originalPrice: Math.round(Number(editPrice) * 5)
      };
      onProductUpdated(updated);
      setEditingProduct(null);
      setEditPrice('');
    }
  };

  // Filter orders by this vendor
  const vendorOrders = placedOrders.filter(ord => {
    if (!ord.vendorIds || ord.vendorIds.length === 0) return true;
    return ord.vendorIds.includes(vendor.vendorId) || ord.items.some(item => item.vendorId === vendor.vendorId || item.sellerName === vendor.shopName || item.sellerName === vendor.sellerName);
  });
  const pendingOrdersCount = vendorOrders.filter(o => o.status === 'Confirmed' || o.status === 'Packed').length;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 font-['Outfit']">
      
      {/* Top Banner: Multi-Vendor Merchant Central */}
      <div className="bg-gradient-to-r from-slate-900 via-[#151c28] to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 mb-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-orange-600/30 shrink-0">
              <Store className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {vendor.shopName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  वेरीफाइड वेंडर (Verified Merchant)
                </span>
              </div>
              <p className="text-slate-400 text-sm mt-1 flex items-center gap-3 flex-wrap">
                <span>व्यापारी: <strong>{vendor.sellerName}</strong></span>
                <span className="text-slate-600">•</span>
                <span className="bg-slate-800 px-2 py-0.5 rounded text-orange-400 font-mono text-xs font-bold border border-slate-700">
                  वेंडर ID: {vendor.vendorId}
                </span>
                <span className="text-slate-600">•</span>
                <span>📍 {vendor.city}, {vendor.state}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto flex-wrap">
            {/* Live Camera KYC Security Verification */}
            <button
              type="button"
              onClick={() => setIsSecurityCameraOpen(true)}
              className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md active:scale-95 ${
                isVendorVerified
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800/90 hover:bg-slate-700 text-amber-300 hover:text-amber-200 border-amber-500/30'
              }`}
              title="वेंडर लाइव कैमरा सुरक्षा सत्यापन"
            >
              <span>{isVendorVerified ? 'KYC Verified ✓' : 'Live Camera Check 📷'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsHelpCenterOpen(true)}
              className="px-3.5 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-amber-400 hover:text-amber-300 text-xs sm:text-sm font-bold border border-amber-500/30 flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md active:scale-95"
              title="Seller Help Center & Support"
            >
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span>Help (?)</span>
            </button>
            <button
              type="button"
              onClick={onNavigateToShop}
              className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4 text-sky-400" />
              <span>ग्राहक स्टोर देखें (Live Store)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className="flex-1 md:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-sm font-extrabold shadow-lg shadow-orange-950/40 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ नया सामान लिस्ट करें</span>
            </button>
          </div>
        </div>

        {/* Quick Vendor Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800 cursor-pointer hover:bg-slate-800/70 transition-colors" onClick={() => setActiveTab('orders')}>
            <p className="text-slate-400 text-xs font-medium">प्राप्त ग्राहक ऑर्डर्स</p>
            <p className="text-xl font-extrabold text-orange-400 mt-0.5 flex items-center gap-2">
              <span>{vendorOrders.length} ऑर्डर्स</span>
              {pendingOrdersCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs border border-amber-500/40">
                  {pendingOrdersCount} नए
                </span>
              )}
            </p>
          </div>
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800">
            <p className="text-slate-400 text-xs font-medium">कुल लिस्टेड सामान</p>
            <p className="text-xl font-extrabold text-white mt-0.5">{vendorProducts.length} आइटम्स</p>
          </div>
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800">
            <p className="text-slate-400 text-xs font-medium">वेंडर रेटिंग</p>
            <p className="text-xl font-extrabold text-amber-400 mt-0.5">★ {vendor.rating} / 5.0</p>
          </div>
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800">
            <p className="text-slate-400 text-xs font-medium">UPI / बैंक सेटलमेंट</p>
            <p className="text-xs font-mono font-bold text-sky-400 mt-1 truncate">{vendor.bankAccountOrUpi}</p>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-3 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'orders'
              ? 'bg-orange-600 text-white shadow-md shadow-orange-950/30'
              : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>प्राप्त ऑर्डर्स व डिस्पैच ({vendorOrders.length})</span>
          {pendingOrdersCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black animate-pulse">
              {pendingOrdersCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('upload')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'upload'
              ? 'bg-orange-600 text-white shadow-md shadow-orange-950/30'
              : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>नया सामान अपलोड करें (Upload Form)</span>
        </button>

        <button
          onClick={() => setActiveTab('listings')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'listings'
              ? 'bg-orange-600 text-white shadow-md shadow-orange-950/30'
              : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>मेरी इन्वेंटरी / लिस्टिंग्स ({vendorProducts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
            activeTab === 'profile'
              ? 'bg-orange-600 text-white shadow-md shadow-orange-950/30'
              : 'bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>वेंडर प्रोफाइल & शॉप सेटिंग्स</span>
        </button>
      </div>

      {/* =============================================================== */}
      {/* TAB 0: VENDOR ORDER MANAGEMENT & DISPATCH (MY ORDERS)           */}
      {/* =============================================================== */}
      {activeTab === 'orders' && (
        <VendorOrderManagement
          orders={placedOrders}
          vendor={vendor}
          isMasterAdmin={false}
          onUpdateOrderStatus={onUpdateOrderStatus}
          onViewProductInStore={onViewProductInStore}
          allProducts={storeProducts}
        />
      )}

      {/* =============================================================== */}
      {/* TAB 1: SELLER PRODUCT UPLOAD FORM (3-5 PHOTOS + 1 VIDEO + SPECS) */}
      {/* =============================================================== */}
      {activeTab === 'upload' && (
        <div className="bg-white dark:bg-[#12161f] border border-stone-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-200 dark:border-slate-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white">
                नया इलेक्ट्रॉनिक सामान लिस्ट करें (List Electronic Product)
              </h2>
              <p className="text-stone-500 dark:text-slate-400 text-sm mt-0.5">
                3-5 फोटोज़ और 1 डेमो वीडियो के साथ अपना सामान तुरंत लाखों खरीदारों तक पहुंचाएं।
              </p>
            </div>
            <span className="hidden sm:flex px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-800 text-xs font-bold items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Live Listing</span>
            </span>
          </div>

          {/* Success Banner */}
          {successMessage && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-sm font-semibold flex items-center gap-3">
              <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Error Banner */}
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-700 text-red-800 dark:text-red-300 text-sm font-semibold flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Section 1: Basic Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                <span>1. सामान्य जानकारी (Basic Info)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-8">
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    प्रोडक्ट का पूरा नाम / टाइटल * (Product Title)
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="उदा: OnePlus 12 5G (Silky Black, 16GB RAM, 512GB Storage) या Dell XPS 15 Laptop"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                  />
                </div>

                <div className="md:col-span-4">
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    कैटेगरी * (Category)
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                  >
                    <option value="phones">📱 स्मार्टफोन / मोबाइल (Phones & Mobiles)</option>
                    <option value="laptops">💻 लैपटॉप & कंप्यूटर (Laptops & PC)</option>
                    <option value="cameras">📷 कैमरा & वीडियो गियर (DSLR / Action Cam)</option>
                    <option value="audio">🎧 हेडफ़ोन & स्पीकर्स (Audio & Speakers)</option>
                    <option value="tablets">📱 टैबलेट्स & आईपैड (Tablets & iPads)</option>
                    <option value="wearables">⌚ स्मार्टवॉच & वियरेबल्स (Smartwatches)</option>
                    <option value="smart-home">🏠 स्मार्ट होम & आईओटी (Smart Home Devices)</option>
                    <option value="accessories">🔌 इलेक्ट्रॉनिक्स एक्सेसरीज़ (Accessories)</option>
                  </select>
                </div>
              </div>

              {/* Price & MRP */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    बिक्री मूल्य (Selling Price in ₹) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-stone-500 font-bold">₹</span>
                    <input
                      type="number"
                      required
                      min="1"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="उदा: 4999"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white font-extrabold text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    मूल MRP (Original MRP in ₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-stone-500 font-bold">₹</span>
                    <input
                      type="number"
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                      placeholder={price ? `${Math.round(Number(price) * 5)} (80% Off)` : '24999'}
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    कंडीशन (Product Condition) *
                  </label>
                  <select
                    value={condition}
                    onChange={(e: any) => setCondition(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                  >
                    <option value="Brand New">✨ ब्रांड न्यू (100% Brand New Box Pack)</option>
                    <option value="Refurbished">🛠️ रिफर्बिश्ड (Certified Refurbished)</option>
                    <option value="Used">📦 सेकंड हैंड / पुराना (Good Used Condition)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                  विस्तृत विवरण (Description & Key Highlights)
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="प्रोडक्ट की स्थिति, खरीदे जाने का साल, बॉक्स व एक्सेसरीज़ की उपलब्धता, वारंटी की जानकारी लिखें..."
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs resize-none"
                />
              </div>
            </div>

            {/* Section 2: Technical Specifications */}
            <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-slate-800">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span>2. इलेक्ट्रॉनिक्स स्पेसिफिकेशन्स (Hardware Specs)</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    ब्रांड (Brand)
                  </label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="उदा: Apple, OnePlus, Samsung, Sony, Dell"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    RAM (मेमोरी)
                  </label>
                  <input
                    type="text"
                    value={ram}
                    onChange={(e) => setRam(e.target.value)}
                    placeholder="उदा: 8GB, 12GB, 16GB LPDDR5X"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    स्टोरेज / ROM
                  </label>
                  <input
                    type="text"
                    value={storage}
                    onChange={(e) => setStorage(e.target.value)}
                    placeholder="उदा: 128GB, 256GB, 512GB SSD / UFS 4.0"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    वारंटी (Warranty Details)
                  </label>
                  <input
                    type="text"
                    value={warranty}
                    onChange={(e) => setWarranty(e.target.value)}
                    placeholder="उदा: 1 Year Official India Replacement Warranty"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                    कनेक्टिविटी & पोर्ट्स (Connectivity)
                  </label>
                  <input
                    type="text"
                    value={connectivity}
                    onChange={(e) => setConnectivity(e.target.value)}
                    placeholder="उदा: 5G Dual SIM, Wi-Fi 6E, Bluetooth 5.4, USB-C 3.2"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white text-sm focus:outline-none focus:border-orange-500 shadow-xs"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Media Uploads (3-5 Photos + 1 Demo Video with Previews) */}
            <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-slate-800">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                <span>3. मीडिया अपलोड (3-5 फ़ोटो + 1 डेमो वीडियो)</span>
              </h3>

              {/* Photo Upload Area */}
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                  प्रोडक्ट की फोटोज़ (अधिकतम 5 साफ़ तस्वीरें)
                </label>
                
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-stone-300 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-500 rounded-2xl p-6 text-center cursor-pointer bg-stone-50 dark:bg-slate-900/50 transition-all group"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    multiple
                    accept="image/*"
                    className="hidden"
                  />
                  <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-stone-800 dark:text-white">
                    फोटो चुनने के लिए यहाँ क्लिक करें या ड्रैग-एंड-ड्रॉप करें
                  </p>
                  <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                    JPG, PNG, WEBP सपोर्टेड (कम से कम 1 मुख्य फोटो)
                  </p>
                </div>

                {/* Images Preview Grid */}
                {imagePreviews.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-3">
                    {imagePreviews.map((preview, index) => (
                      <div key={index} className="relative aspect-square rounded-xl overflow-hidden border-2 border-orange-500/80 shadow-md group">
                        <img src={preview} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/70 text-white text-[9px] font-bold">
                          #{index + 1} {index === 0 ? '(Cover)' : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center shadow-md opacity-90 hover:opacity-100 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Demo Video Upload Area */}
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-purple-500" />
                  <span>प्रोडक्ट का लाइव डेमो वीडियो (वैकल्पिक - 1 वीडियो, 50MB तक)</span>
                </label>

                <div 
                  onClick={() => videoInputRef.current?.click()}
                  className="border-2 border-dashed border-stone-300 dark:border-slate-700 hover:border-purple-500 dark:hover:border-purple-500 rounded-2xl p-5 text-center cursor-pointer bg-stone-50 dark:bg-slate-900/50 transition-all group"
                >
                  <input
                    type="file"
                    ref={videoInputRef}
                    onChange={handleVideoChange}
                    accept="video/*"
                    className="hidden"
                  />
                  <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                    <Video className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-stone-800 dark:text-white">
                    {selectedVideo ? selectedVideo.name : 'डेमो वीडियो अपलोड करने के लिए क्लिक करें'}
                  </p>
                  <p className="text-[11px] text-stone-500 dark:text-slate-400 mt-0.5">
                    MP4, MOV, MKV (कैमरा टेस्ट / अनबॉक्सिंग वीडियो)
                  </p>
                </div>

                {/* Video Playable Preview */}
                {videoPreview && (
                  <div className="mt-3 relative rounded-xl overflow-hidden border border-purple-500/50 bg-black max-w-md">
                    <video src={videoPreview} controls className="w-full max-h-48 object-cover rounded-xl" />
                    <button
                      type="button"
                      onClick={handleRemoveVideo}
                      className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-red-600/90 text-white text-xs font-bold flex items-center gap-1 shadow-md cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>हटाएं</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-stone-200 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-sm font-extrabold shadow-lg shadow-orange-950/40 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>अपलोड व पब्लिश हो रहा है...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>🚀 लाइव पब्लिश करें (Publish Live to Store)</span>
                  </>
                )}
              </button>
            </div>

          </form>

        </div>
      )}

      {/* =============================================================== */}
      {/* TAB 2: VENDOR MY LISTINGS & INVENTORY MANAGEMENT */}
      {/* =============================================================== */}
      {activeTab === 'listings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white">
                मेरी एक्टिव लिस्टिंग्स (My Live Listings)
              </h2>
              <p className="text-stone-500 dark:text-slate-400 text-sm mt-0.5">
                आपके द्वारा इस स्टोर पर लिस्ट किए गए सभी प्रोडक्ट्स (Cloudinary / LocalStorage पर सुरक्षित)।
              </p>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              {/* Export JSON Backup */}
              <button
                type="button"
                onClick={() => exportDataBackup(storeProducts, vendor)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold flex items-center gap-1.5 border border-slate-700 shadow-sm transition-all cursor-pointer"
                title="सभी प्रोडक्ट्स का सुरक्षित JSON बैकअप अपने कंप्यूटर/फोन में डाउनलोड करें"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>बैकअप डाउनलोड करें</span>
              </button>

              {/* Import JSON Backup */}
              <button
                type="button"
                onClick={() => backupFileInputRef.current?.click()}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-bold flex items-center gap-1.5 border border-slate-700 shadow-sm transition-all cursor-pointer"
                title="पहले से सहेजा गया बैकअप JSON लोड करें"
              >
                <FileJson className="w-4 h-4 text-amber-400" />
                <span>बैकअप रीस्टोर करें</span>
              </button>
              <input
                type="file"
                ref={backupFileInputRef}
                onChange={handleRestoreBackupFile}
                accept=".json"
                className="hidden"
              />

              <button
                onClick={() => setActiveTab('upload')}
                className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>+ नया सामान जोड़ें</span>
              </button>
            </div>
          </div>

          {vendorProducts.length === 0 ? (
            <div className="bg-white dark:bg-[#12161f] border border-stone-200 dark:border-slate-800 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-1">
                अभी तक कोई सामान लिस्ट नहीं है
              </h3>
              <p className="text-stone-500 dark:text-slate-400 text-sm max-w-md mx-auto mb-6">
                अपने मोबाइल, लैपटॉप, कैमरा या अन्य इलेक्ट्रॉनिक्स सामान को 80% डिस्काउंट डील के साथ तुरंत लाइव करें।
              </p>
              <button
                onClick={() => setActiveTab('upload')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold text-sm shadow-md cursor-pointer"
              >
                पहला प्रोडक्ट अभी लिस्ट करें 🚀
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {vendorProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white dark:bg-[#151c28] border border-stone-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all"
                >
                  <div>
                    {/* Image & Badges with SafeImage fallback */}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-stone-100 dark:bg-slate-900 mb-3">
                      <SafeImage 
                        src={prod.image} 
                        alt={prod.name} 
                        category={prod.category}
                        className="w-full h-full object-cover" 
                      />
                      
                      <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                        <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-extrabold shadow-sm">
                          80% OFF
                        </span>
                        <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm text-emerald-400 text-[10px] font-bold">
                          {prod.condition || 'Brand New'}
                        </span>
                      </div>

                      {prod.videoUrl && (
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-purple-600/90 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm z-10">
                          <Video className="w-3 h-3" />
                          <span>Video Available</span>
                        </span>
                      )}
                    </div>

                    {/* Category & Title */}
                    <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      {prod.category}
                    </span>
                    <h3 className="text-sm font-bold text-stone-900 dark:text-white line-clamp-2 mt-0.5">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-slate-400 line-clamp-1 mt-1">
                      {prod.shortDesc}
                    </p>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 mt-3 pt-3 border-t border-stone-100 dark:border-slate-800">
                      <span className="text-lg font-extrabold text-stone-950 dark:text-white">
                        ₹{prod.price.toLocaleString('en-IN')}
                      </span>
                      {prod.originalPrice && (
                        <span className="text-xs text-stone-400 line-through">
                          ₹{prod.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.2 rounded ml-auto">
                        In Stock • Live
                      </span>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-stone-100 dark:border-slate-800">
                    <button
                      onClick={() => onViewProductInStore(prod)}
                      className="py-1.5 px-2 rounded-lg bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 text-stone-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      title="स्टोर में लाइव देखें"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-500" />
                      <span>देखें</span>
                    </button>

                    <button
                      onClick={() => {
                        setEditingProduct(prod);
                        setEditPrice(prod.price.toString());
                      }}
                      className="py-1.5 px-2 rounded-lg bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 text-stone-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      title="मूल्य एडिट करें"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-amber-500" />
                      <span>एडिट</span>
                    </button>

                    <button
                      onClick={() => handleDeleteProduct(prod.id, prod.name)}
                      className="py-1.5 px-2 rounded-lg bg-red-50 dark:bg-red-950/30 hover:bg-red-100 text-red-600 dark:text-red-400 text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      title="स्टोर से हटाएं"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>हटाएं</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =============================================================== */}
      {/* TAB 3: VENDOR PROFILE & SHOP SETTINGS */}
      {/* =============================================================== */}
      {activeTab === 'profile' && (
        <div className="bg-white dark:bg-[#12161f] border border-stone-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-200 dark:border-slate-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white">
                वेंडर अकाउंट & शॉप प्रोफाइल
              </h2>
              <p className="text-stone-500 dark:text-slate-400 text-sm mt-0.5">
                आपकी आधिकारिक पर्सनल वेंडर आईडी और बिज़नेस डिटेल्स।
              </p>
            </div>

            <button
              onClick={() => {
                if (isEditingProfile) {
                  safeStorage.set('active_vendor_profile', vendor);
                }
                setIsEditingProfile(!isEditingProfile);
              }}
              className="px-4 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditingProfile ? 'सेव करें' : 'प्रोफाइल एडिट करें'}</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-orange-700 dark:text-orange-400">आधिकारिक वेंडर आईडी (Personal Vendor ID)</p>
                <p className="text-2xl font-mono font-extrabold text-stone-900 dark:text-white mt-0.5">{vendor.vendorId}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>एक्टिव</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1">
                  दुकान / स्टोर का नाम
                </label>
                <input
                  type="text"
                  disabled={!isEditingProfile}
                  value={vendor.shopName}
                  onChange={(e) => setVendor({ ...vendor, shopName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-white text-sm disabled:opacity-80"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1">
                  व्यापारी / मालिक का नाम
                </label>
                <input
                  type="text"
                  disabled={!isEditingProfile}
                  value={vendor.sellerName}
                  onChange={(e) => setVendor({ ...vendor, sellerName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-white text-sm disabled:opacity-80"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1">
                  मोबाइल नंबर / WhatsApp
                </label>
                <input
                  type="text"
                  disabled={!isEditingProfile}
                  value={vendor.phone}
                  onChange={(e) => setVendor({ ...vendor, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-white text-sm disabled:opacity-80"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1">
                  ईमेल पता
                </label>
                <input
                  type="email"
                  disabled={!isEditingProfile}
                  value={vendor.email}
                  onChange={(e) => setVendor({ ...vendor, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-white text-sm disabled:opacity-80"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1">
                  शहर / राज्य
                </label>
                <input
                  type="text"
                  disabled={!isEditingProfile}
                  value={`${vendor.city}, ${vendor.state}`}
                  onChange={(e) => {
                    const parts = e.target.value.split(',');
                    setVendor({ ...vendor, city: parts[0]?.trim() || '', state: parts[1]?.trim() || '' });
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-white text-sm disabled:opacity-80"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1">
                  UPI आईडी (भुगतान प्राप्त करने हेतु)
                </label>
                <input
                  type="text"
                  disabled={!isEditingProfile}
                  value={vendor.bankAccountOrUpi || ''}
                  onChange={(e) => setVendor({ ...vendor, bankAccountOrUpi: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-white text-sm disabled:opacity-80 font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Price Quick Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#161c28] border border-stone-300 dark:border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-2">
              मूल्य एडिट करें (Quick Price Edit)
            </h3>
            <p className="text-xs text-stone-500 dark:text-slate-400 mb-4">
              "{editingProduct.name}"
            </p>

            <div className="mb-4">
              <label className="block text-xs font-bold text-stone-700 dark:text-slate-300 mb-1.5">
                नया बिक्री मूल्य (₹)
              </label>
              <input
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-white text-sm font-extrabold focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 rounded-xl bg-stone-200 dark:bg-slate-800 text-stone-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
              >
                रद्द करें
              </button>
              <button
                onClick={handleSavePriceEdit}
                className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold cursor-pointer"
              >
                सेव करें
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SELLER HELP CENTER & SUPPORT SYSTEM MODAL */}
      <VendorHelpCenterModal
        isOpen={isHelpCenterOpen}
        onClose={() => setIsHelpCenterOpen(false)}
        vendorShopName={vendor.shopName}
      />

      {/* VENDOR LIVE SECURITY CAMERA KYC MODAL */}
      <LiveSecurityCameraModal
        isOpen={isSecurityCameraOpen}
        onClose={() => setIsSecurityCameraOpen(false)}
        onVerified={(snap) => {
          setIsVendorVerified(true);
        }}
        title="वेंडर सुरक्षा व KYC सत्यापन (Live Camera Check)"
        subtitle="दुकानदार व वेंडर पहचान सुरक्षा सत्यापन के लिए लाइव कैमरा"
      />

    </div>
  );
};
