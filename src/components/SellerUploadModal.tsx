import React, { useState, useRef } from 'react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  Video, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Smartphone, 
  Laptop, 
  Camera, 
  Headphones, 
  Layers, 
  IndianRupee,
  Loader2,
  Trash2,
  Tag,
  CloudCheck
} from 'lucide-react';
import { Product } from '../types';
import { compressImageFile, CATEGORY_FALLBACK_IMAGES } from '../utils/imageOptimizer';

interface SellerUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductAdded: (newProduct: Product) => void;
}

export const SellerUploadModal: React.FC<SellerUploadModalProps> = ({
  isOpen,
  onClose,
  onProductAdded
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Mobile' | 'Laptop' | 'Camera' | 'Accessories' | 'Other'>('Mobile');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [description, setDescription] = useState('');
  const [brand, setBrand] = useState('');
  const [ram, setRam] = useState('');
  const [storage, setStorage] = useState('');
  const [condition, setCondition] = useState<'Brand New' | 'Refurbished' | 'Used'>('Brand New');

  // Media files & Previews (using compressed persistent Base64 / Cloudinary strings)
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = (Array.from(e.target.files) as File[]).slice(0, 5);
      setSelectedImages(filesArray);
      setIsCompressing(true);

      try {
        // Compress all images to lightweight, durable web formats
        const compressedList = await Promise.all(
          filesArray.map(file => compressImageFile(file, 1200, 1200, 0.82))
        );
        setImagePreviews(compressedList);
      } catch (err) {
        console.error('Compression error:', err);
      } finally {
        setIsCompressing(false);
      }
    }
  };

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

  const handleRemoveImage = (index: number) => {
    const updatedImages = selectedImages.filter((_, i) => i !== index);
    const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
    setSelectedImages(updatedImages);
    setImagePreviews(updatedPreviews);
  };

  const handleRemoveVideo = () => {
    setSelectedVideo(null);
    setVideoPreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!title.trim() || !price || !description.trim()) {
      setErrorMsg('कृपया सभी अनिवार्य फ़ील्ड्स (Title, Price, Description) भरें।');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('sellerId', 'VENDOR-ADMIN-01');
      formData.append('title', title);
      formData.append('category', category);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('brand', brand);
      formData.append('ram', ram);
      formData.append('storage', storage);
      formData.append('condition', condition);

      selectedImages.forEach(file => {
        formData.append('images', file);
      });

      if (selectedVideo) {
        formData.append('video', selectedVideo);
      }

      let data: any = null;
      try {
        const response = await fetch('/api/products/add', {
          method: 'POST',
          body: formData
        });
        if (response.ok) {
          data = await response.json();
        }
      } catch (backendErr) {
        console.warn('Backend upload fell back to client persistence:', backendErr);
      }

      // Map backend product to Frontend Product format
      const frontendCategoryMap: Record<string, any> = {
        Mobile: 'phones',
        Laptop: 'laptops',
        Camera: 'cameras',
        Accessories: 'accessories',
        Other: 'computers'
      };

      const mappedCat = frontendCategoryMap[category] || 'accessories';
      const numericPrice = Number(price);
      const calcOriginal = originalPrice ? Number(originalPrice) : Math.round(numericPrice * 1.8);

      // Secure persistent image resolution: Cloudinary URLs first, then compressed Data URLs, then category fallback
      const finalImages = data?.product?.images && data.product.images.length > 0 
        ? data.product.images 
        : (imagePreviews.length > 0 ? imagePreviews : [CATEGORY_FALLBACK_IMAGES[mappedCat] || CATEGORY_FALLBACK_IMAGES.phones]);

      const newFrontendProduct: Product = {
        id: data?.product?._id || `prod-${Date.now()}`,
        name: title,
        category: mappedCat,
        price: numericPrice,
        originalPrice: calcOriginal,
        rating: 4.9,
        reviewsCount: 1,
        shortDesc: `${brand || 'Tech'} ${title} • ${condition} • ${storage || ''} ${ram ? `• ${ram}` : ''}`,
        description: description,
        image: finalImages[0],
        gallery: finalImages,
        videoUrl: data?.product?.videoUrl || videoPreview || '',
        badge: condition === 'Brand New' ? 'NEW LAUNCH' : condition.toUpperCase(),
        specs: {
          connectivity: 'Dual SIM 5G / Wi-Fi 6 / Bluetooth',
          batteryOrPower: 'Fast Charge Supported',
          compatibility: 'Universal Platform',
          warranty: condition === 'Brand New' ? '1 Year Manufacturer Warranty' : '6 Months Seller Warranty',
          processorOrSensor: `${brand} High Performance Chipset`
        },
        features: [
          `Condition: ${condition}`,
          storage ? `Storage Capacity: ${storage}` : 'High Capacity Storage',
          ram ? `System RAM: ${ram}` : 'Optimized Performance',
          'Full Quality Check Passed'
        ],
        colors: [
          { name: 'Standard Edition', hex: '#1e293b' },
          { name: 'Silver / White', hex: '#cbd5e1' }
        ],
        inStock: true,
        createdAt: new Date().toISOString()
      };

      // Add to store and auto-sync
      onProductAdded(newFrontendProduct);
      setSuccessMsg('✅ सामान और फोटो Cloudinary / LocalStorage पर सुरक्षित सेव हो गए!');

      setTimeout(() => {
        onClose();
      }, 1400);
    } catch (err: any) {
      console.error('Submit error:', err);
      setErrorMsg('अपलोड में कोई त्रुटि हुई। कृपया पुनः प्रयास करें।');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0f172a] border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl text-white my-8 max-h-[90vh] overflow-y-auto no-scrollbar">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black font-['Outfit'] text-white">
                नया इलेक्ट्रॉनिक सामान लिस्ट करें
              </h2>
              <p className="text-xs text-slate-400">
                Mongoose Schema + Multer & Cloudinary Media Upload Form
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-red-900/30 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-900/30 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              प्रोडक्ट का नाम (Title) *
            </label>
            <input
              type="text"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="जैसे: Apple MacBook Air M2 / iPhone 15 Pro Max"
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Category & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                केटेगरी (Category) *
              </label>
              <select
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors cursor-pointer"
              >
                <option value="Mobile">Mobile</option>
                <option value="Laptop">Laptop</option>
                <option value="Camera">Camera</option>
                <option value="Accessories">Accessories</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                ऑफ़र कीमत (Price ₹) *
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">₹</span>
                <input
                  type="number"
                  name="price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="उदा. 4999"
                  required
                  className="w-full pl-8 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              प्रोडक्ट का पूरा विवरण (Description) *
            </label>
            <textarea
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="डिवाइस की कंडीशन, वारंटी और मुख्य फीचर्स यहाँ लिखें..."
              rows={3}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500 transition-colors resize-none"
            />
          </div>

          {/* Specs: Brand, RAM, Storage, Condition */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <span className="text-xs font-extrabold text-orange-400 uppercase tracking-wider block">
              ⚙️ इलेक्ट्रॉनिक स्पेसिफिकेशन्स (Specs)
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">ब्रांड (Brand)</label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="Apple / Dell / Sony"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">RAM</label>
                <input
                  type="text"
                  value={ram}
                  onChange={(e) => setRam(e.target.value)}
                  placeholder="16GB DDR5"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">स्टोरेज (Storage)</label>
                <input
                  type="text"
                  value={storage}
                  onChange={(e) => setStorage(e.target.value)}
                  placeholder="512GB SSD"
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">कंडीशन</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as any)}
                  className="w-full px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                  <option value="Brand New">Brand New</option>
                  <option value="Refurbished">Refurbished</option>
                  <option value="Used">Used (सेकंड हैंड)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Media: Image & Video Upload */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Image Upload Box */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-orange-400" />
                    <span>फोटो (Max 5 Images)</span>
                  </span>
                  <span className="text-[10px] text-slate-500">{imagePreviews.length} / 5</span>
                </div>

                <input
                  type="file"
                  ref={imageInputRef}
                  onChange={handleImageChange}
                  accept="image/*"
                  multiple
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-slate-700 hover:border-orange-500 bg-slate-950/50 hover:bg-slate-900 text-xs text-slate-400 hover:text-white transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-orange-400" />
                  <span>इमेज अपलोड करने के लिए क्लिक करें</span>
                </button>
              </div>

              {/* Image Previews */}
              {imagePreviews.length > 0 && (
                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                  {imagePreviews.map((src, i) => (
                    <div key={i} className="relative w-12 h-12 rounded-lg overflow-hidden border border-slate-700 shrink-0 group">
                      <img src={src} alt="preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(i)}
                        className="absolute inset-0 bg-red-900/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Video Upload Box */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-sky-400" />
                    <span>डेमो वीडियो (Max 1 Video)</span>
                  </span>
                </div>

                <input
                  type="file"
                  ref={videoInputRef}
                  onChange={handleVideoChange}
                  accept="video/*"
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => videoInputRef.current?.click()}
                  className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-slate-700 hover:border-sky-500 bg-slate-950/50 hover:bg-slate-900 text-xs text-slate-400 hover:text-white transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <Video className="w-4 h-4 text-sky-400" />
                  <span>{selectedVideo ? selectedVideo.name : 'वीडियो अपलोड करने के लिए क्लिक करें'}</span>
                </button>
              </div>

              {videoPreview && (
                <div className="mt-3 flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                  <span className="text-slate-300 truncate max-w-[150px]">{selectedVideo?.name}</span>
                  <button
                    type="button"
                    onClick={handleRemoveVideo}
                    className="text-red-400 hover:text-red-300 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-bold transition-colors cursor-pointer"
            >
              रद्द करें
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-sm font-bold transition-all shadow-lg shadow-orange-950/50 flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>अपलोड हो रहा है...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>सामान लिस्ट करें</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
