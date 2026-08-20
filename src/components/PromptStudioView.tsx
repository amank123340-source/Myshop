import React, { useState } from 'react';
import { 
  Sparkles, 
  Copy, 
  Check, 
  Code, 
  Terminal, 
  Smartphone, 
  Cpu, 
  Headphones, 
  Camera, 
  Zap, 
  Percent, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  QrCode
} from 'lucide-react';

interface PromptStudioViewProps {
  onShopNow: () => void;
}

export const PromptStudioView: React.FC<PromptStudioViewProps> = ({ onShopNow }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState('Apple');
  const [selectedProduct, setSelectedProduct] = useState('iPhone 15 Pro Max Natural Titanium');
  const [customPrice, setCustomPrice] = useState<number>(2000);
  const [activeCategoryTab, setActiveCategoryTab] = useState<'all' | 'phones' | 'computers' | 'audio' | 'cameras'>('all');

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const dynamicPromptGenerated = `High-resolution commercial product photography of ${selectedBrand} ${selectedProduct}, studio lighting, crisp white minimalist background, 8k resolution, photorealistic, sharp focus, clean reflections, no watermark, professional e-commerce shot --ar 1:1`;

  const promptCategories = [
    {
      category: 'Smartphones & Mobiles',
      catId: 'phones',
      icon: Smartphone,
      items: [
        {
          id: 'prompt-iphone',
          name: 'Apple iPhone 15 Pro Max',
          prompt: 'Commercial studio shot of Apple iPhone 15 Pro Max in Natural Titanium, sleek glossy finish, floating isometric angle, clean white background, soft shadow, 8k product photography.',
          mrp: 20000,
          offerPrice: 4000,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'prompt-oneplus',
          name: 'OnePlus 12 (Emerald Green)',
          prompt: 'Ultra-realistic product photo of OnePlus 12 Emerald Green, matte back texture, triple camera module highlighted, bright studio softbox lighting, clean white backdrop.',
          mrp: 15000,
          offerPrice: 3000,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'prompt-samsung',
          name: 'Samsung Galaxy S24 Ultra',
          prompt: 'Minimalist commercial shot of Samsung Galaxy S24 Ultra Titanium Black, front and angled view with S-Pen, crisp edge lighting, pure white background, 4k photorealistic.',
          mrp: 22500,
          offerPrice: 4500,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'prompt-vivo',
          name: 'Vivo X100 Pro',
          prompt: 'Studio product photography of Vivo X100 Pro, premium glass back with Zeiss camera housing in sharp focus, luxury tech aesthetic, bright clean background.',
          mrp: 16000,
          offerPrice: 3200,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80'
        }
      ]
    },
    {
      category: 'Computer & Hardware Components',
      catId: 'computers',
      icon: Cpu,
      items: [
        {
          id: 'prompt-gaming-pc',
          name: 'Custom Gaming PC / Rig',
          prompt: 'Custom gaming PC tower desktop with tempered glass panel, subtle addressable RGB glow inside, neat cable management, high-end GPU visible, clean commercial white background.',
          mrp: 25000,
          offerPrice: 5000,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'prompt-motherboard',
          name: 'ASUS ROG ATX Motherboard',
          prompt: 'Top-down macro shot of an ASUS ROG ATX Motherboard, detailed circuit board pathways, metallic heatsinks, high clarity, realistic industrial tech photography, pure white background.',
          mrp: 10000,
          offerPrice: 2000,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'prompt-ram-cpu',
          name: 'DDR5 RGB RAM + Core i9',
          prompt: 'Close-up shot of DDR5 RGB RAM sticks and Intel Core i9 processor resting on a clean reflective surface, studio spotlight, crisp edges, 8k resolution.',
          mrp: 8000,
          offerPrice: 1600,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'
        }
      ]
    },
    {
      category: 'Audio & Wearables',
      catId: 'audio',
      icon: Headphones,
      items: [
        {
          id: 'prompt-earbuds',
          name: 'Wireless TWS Earbuds',
          prompt: 'Minimalist studio shot of premium wireless earbuds resting outside their open charging case, sleek matte finish, gentle drop shadow, pure white studio background.',
          mrp: 2000,
          offerPrice: 400,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'prompt-smartwatch',
          name: 'OLED High-End Smartwatch',
          prompt: 'High-end smartwatch with black silicone strap, OLED screen displaying digital watch face, side-angle view, sharp commercial lighting, 4k clean aesthetic.',
          mrp: 3000,
          offerPrice: 600,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'
        }
      ]
    },
    {
      category: 'Displays, Cameras & Car Electronics',
      catId: 'cameras',
      icon: Camera,
      items: [
        {
          id: 'prompt-smart-tv',
          name: '65" 4K OLED Smart TV',
          prompt: 'Modern ultra-slim 65-inch 4K OLED Smart TV with bezelless design on a minimalist tabletop stand, vibrant wallpaper on screen, studio product shot, white background.',
          mrp: 30000,
          offerPrice: 6000,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'prompt-camera',
          name: 'Cinema 4K Mirrorless Camera',
          prompt: 'Front 45-degree angle shot of a professional mirrorless camera with 50mm prime lens, textured grip, detailed dials and lens glass reflection, clean studio white backdrop.',
          mrp: 25000,
          offerPrice: 5000,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80'
        },
        {
          id: 'prompt-camry-dashcam',
          name: 'Camry 4K Dual Car Dashcam',
          prompt: 'Compact modern car dashcam designed for Toyota Camry interior, sleek black mount, front-facing lens with blue anti-glare reflection, floating product view, pure white background.',
          mrp: 2500,
          offerPrice: 500,
          discount: '80% OFF',
          image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80'
        }
      ]
    }
  ];

  const calculatedDiscountedPrice = Math.round(customPrice * 0.20); // 80% Off (Customer pays 20%)

  const pythonCodeSnippet = `# ==========================================================
# QUANTUM E-COMMERCE: DYNAMIC PROMPT & 80% DISCOUNT ENGINE
# ==========================================================
import urllib.parse

def generate_product_prompt(brand: str, product_name: str) -> str:
    """Generates 8K commercial product studio prompt template."""
    return f"High-resolution commercial product photography of {brand} {product_name}, studio lighting, crisp white minimalist background, 8k resolution, photorealistic, sharp focus, clean reflections, no watermark, professional e-commerce shot --ar 1:1"

def calculate_upi_checkout(original_mrp: float, discount_percent: float = 80.0):
    """
    CRITICAL RULE:
    - original_mrp (e.g. Rs. 2,000) is ONLY for display on website with strikethrough.
    - final_payable_amount (e.g. Rs. 400) is the ONLY amount sent to Google Pay / PhonePe UPI link.
    """
    discount_amount = original_mrp * (discount_percent / 100.0)
    final_payable_amount = original_mrp - discount_amount  # EXACT 80% OFF (e.g., 2000 -> 400)

    # UPI Intent URI configuration
    merchant_vpa = "kmr660935@oksbi"
    merchant_name = "Mr aman"
    
    # UPI Link contains ONLY the discounted payable amount
    upi_intent_url = f"upi://pay?pa={merchant_vpa}&pn={urllib.parse.quote(merchant_name)}&am={final_payable_amount:.2f}&cu=INR"
    
    return {
        "mrp_display_only": f"Rs. {original_mrp:,.2f}",
        "strikethrough": True,
        "discount_badge": f"FLAT {int(discount_percent)}% OFF",
        "customer_pays": f"Rs. {final_payable_amount:,.2f}",
        "upi_payment_link": upi_intent_url
    }

# Example execution:
product_data = calculate_upi_checkout(original_mrp=2000, discount_percent=80)
print("Website Display MRP (Kata Hua):", product_data["mrp_display_only"])
print("Customer Actual UPI Payment:", product_data["customer_pays"])
print("Google Pay / PhonePe Link:", product_data["upi_payment_link"])
`;

  return (
    <div className="bg-[#0e121a] text-white py-10 lg:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>AI Dynamic Prompt Studio & 80% Discount Engine</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight mb-4">
            Realistic Product Photography & Pricing Engine
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Automated prompt generation for 8K studio photography and strictly verified 80% discount billing logic where customers pay only the discounted amount.
          </p>
        </div>

        {/* SECTION 1: UNIVERSAL MASTER PROMPT GENERATOR */}
        <div className="bg-[#161c28] border border-slate-700/80 rounded-2xl p-6 sm:p-8 mb-12 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-700/60 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
                <Code className="w-4 h-4" />
                <span>Universal Master Prompt Template (For Coding / Automation)</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-['Outfit']">
                Dynamic Parameter Replacement Studio
              </h2>
            </div>
            
            <button
              onClick={() => handleCopy(dynamicPromptGenerated, 'master-prompt')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-lg transition-all cursor-pointer"
            >
              {copiedId === 'master-prompt' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Prompt Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Master Prompt</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Parameter Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{'{Brand}'} Variable:</label>
              <input
                type="text"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-[#0d1117] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 font-medium"
                placeholder="e.g. Apple, Samsung, ASUS"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{'{Product_Name}'} Variable:</label>
              <input
                type="text"
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full bg-[#0d1117] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 font-medium"
                placeholder="e.g. iPhone 15 Pro Max in Natural Titanium"
              />
            </div>
          </div>

          {/* Generated Prompt Code Block */}
          <div className="relative bg-[#0d1117] border border-slate-800 rounded-xl p-4 sm:p-5 font-mono text-xs sm:text-sm text-emerald-400 leading-relaxed overflow-x-auto">
            <p className="select-all">{dynamicPromptGenerated}</p>
          </div>
        </div>

        {/* SECTION 2: 80% DISCOUNT FORMULA & BILLING VERIFICATION */}
        <div className="bg-gradient-to-r from-orange-950/40 via-slate-900 to-slate-900 border border-orange-500/30 rounded-2xl p-6 sm:p-8 mb-12 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
            <Percent className="w-4 h-4" />
            <span>80% Chhoot / Discount Billing Verification (अमान्य MRP कभी नहीं जुड़ेगा)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-['Outfit'] mb-3">
            Real Price vs. Final UPI Payable Amount Logic
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mb-6 max-w-3xl leading-relaxed">
            Aapke strict nirdesh ke anusar, <strong>kata hua MRP sirf website par pradarshan ke liye rahega</strong>. Jab customer Google Pay ya PhonePe se payment karega, to usse kewal <strong>80% discount ke baad bacha hua 20% hissa hi pay karna padega</strong> (Jaise ₹2,000 ka 80% discount = ₹400).
          </p>

          {/* Interactive Calculator */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#0d1117]/80 p-4 sm:p-6 rounded-xl border border-slate-800">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Enter Original MRP (वेबसाइट पर कटा हुआ):</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 text-sm font-bold">₹</span>
                <input
                  type="number"
                  value={customPrice}
                  onChange={(e) => setCustomPrice(Number(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-8 pr-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center bg-red-950/30 border border-red-500/30 p-3 rounded-xl">
              <span className="text-[10px] text-red-300 uppercase font-bold">Flat 80% Chhoot (बचत)</span>
              <span className="text-base sm:text-lg font-extrabold text-red-400 font-['Outfit']">
                -₹{Math.round(customPrice * 0.80).toLocaleString('en-IN')} (80% Off)
              </span>
            </div>

            <div className="flex flex-col justify-center bg-emerald-950/40 border border-emerald-500/40 p-3 rounded-xl">
              <span className="text-[10px] text-emerald-300 uppercase font-bold">Google Pay / PhonePe देय राशि (Only Charged)</span>
              <span className="text-lg sm:text-xl font-extrabold text-emerald-400 font-['Outfit']">
                ₹{calculatedDiscountedPrice.toLocaleString('en-IN')} Only
              </span>
            </div>
          </div>
        </div>

        {/* SECTION 3: CATEGORY-SPECIFIC PROMPTS MATRIX */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
                <Layers className="w-4 h-4" />
                <span>Categories Prompt Showcase</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold font-['Outfit']">
                Specific Studio Prompts with 80% Discounted Pricing
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {[
                { id: 'all', label: 'All Categories' },
                { id: 'phones', label: 'Smartphones' },
                { id: 'computers', label: 'Computers & Hardware' },
                { id: 'audio', label: 'Audio & Wearables' },
                { id: 'cameras', label: 'Cameras & Displays' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategoryTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    activeCategoryTab === tab.id
                      ? 'bg-slate-800 text-orange-400 border border-orange-500/40 shadow-xs'
                      : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Render Categories */}
          <div className="space-y-8">
            {promptCategories
              .filter(cat => activeCategoryTab === 'all' || activeCategoryTab === cat.catId)
              .map((category) => {
                const CatIcon = category.icon;
                return (
                  <div key={category.category} className="bg-[#141a24] rounded-2xl border border-slate-800/90 p-5 sm:p-6 shadow-lg">
                    <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-800 text-slate-200">
                      <CatIcon className="w-5 h-5 text-orange-400" />
                      <h3 className="text-lg font-bold font-['Outfit']">{category.category}</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      {category.items.map((item) => (
                        <div
                          key={item.id}
                          className="bg-[#0e131d] rounded-xl border border-slate-800 p-4 flex flex-col justify-between hover:border-slate-700 transition-all"
                        >
                          <div className="flex gap-4 mb-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover bg-slate-900 border border-slate-800 shrink-0"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <h4 className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                                  {item.name}
                                </h4>
                                <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-extrabold shrink-0">
                                  {item.discount}
                                </span>
                              </div>

                              {/* Price Display: MRP crossed out + Final Customer Price */}
                              <div className="flex items-baseline gap-2 mb-2">
                                <span className="text-sm sm:text-lg font-extrabold text-orange-400 font-['Outfit']">
                                  ₹{item.offerPrice.toLocaleString('en-IN')}
                                </span>
                                <span className="text-xs text-slate-500 line-through">
                                  ₹{item.mrp.toLocaleString('en-IN')}
                                </span>
                                <span className="text-[10px] text-emerald-400">Customer pays 20%</span>
                              </div>

                              <button
                                onClick={() => handleCopy(item.prompt, item.id)}
                                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-400 hover:text-sky-300 cursor-pointer"
                              >
                                {copiedId === item.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>Copied!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Copy Prompt</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Prompt String Box */}
                          <div className="p-2.5 rounded-lg bg-[#080b10] border border-slate-800 text-[11px] font-mono text-slate-300 leading-relaxed">
                            {item.prompt}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* SECTION 4: PYTHON AUTOMATION CODE INTEGRATION */}
        <div className="bg-[#141a24] rounded-2xl border border-slate-800 p-6 sm:p-8 mb-12 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
                <Terminal className="w-4 h-4" />
                <span>Coding Integration Logic (Python Example)</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-['Outfit']">
                Backend 80% Pricing & UPI Intent Engine Script
              </h3>
            </div>

            <button
              onClick={() => handleCopy(pythonCodeSnippet, 'python-script')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 cursor-pointer"
            >
              {copiedId === 'python-script' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Script Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" />
                  <span>Copy Python Script</span>
                </>
              )}
            </button>
          </div>

          <pre className="p-4 sm:p-5 rounded-xl bg-[#090d14] border border-slate-800 text-xs sm:text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed">
            <code>{pythonCodeSnippet}</code>
          </pre>
        </div>

        {/* CTA Button to Shop */}
        <div className="text-center py-6">
          <button
            onClick={onShopNow}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-orange-950/50 cursor-pointer transition-all hover:scale-105"
          >
            <span>Explore All 80% Off Products in Shop</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};
