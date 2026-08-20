import { Product, Testimonial } from '../types';

export const ONEPLUS_15R_PRODUCT: Product = {
  id: 'prod-oneplus-15r-flagship',
  name: "OnePlus 15R | 12GB+256GB | Charcoal Black | World's First Snapdragon 8 Gen 5 | 7400mAh Battery | Personalized AI | Game-Changing 165Hz Display | IP68, IP69, IP66 & IP69K | 4K 120fps Video",
  category: 'phones',
  price: 4999,
  originalPrice: 24999, // MRP ₹24,999 (Special Launch Discount at ₹4,999 / ₹5,000)
  rating: 4.99,
  reviewsCount: 4890,
  shortDesc: "World's First Snapdragon 8 Gen 5, 7400mAh Glacier Battery, 165Hz 1.5K Flagship Display, 50MP Sony IMX906 OIS & IP69K Industrial Protection.",
  description: "OnePlus 15R 5G (Charcoal Black, 12GB RAM, 256GB Storage) featuring the World's First Qualcomm Snapdragon 8 Gen 5 3nm Tri-Chip platform (with 3200Hz Touch Response Chip & G2 Router-Grade Wi-Fi Chip), massive 7400mAh Glacier Battery with 120W SUPERVOOC charge, Game-Changing 165Hz 1.5K ProXDR Display, Ultra Clear 50MP Sony IMX906 OIS + 32MP AF Selfie + 4K 120fps video, Industry's Most Complete IP66/IP68/IP69/IP69K Quad Water/Dust Protection, and Personalized AI with Plus Mind & Google Gemini.",
  image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=85',
  gallery: [
    'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=85'
  ],
  badge: '80% OFF • SNAPDRAGON 8 GEN 5',
  specs: {
    connectivity: 'Dual 5G SIM + eSIM, G2 Router-Grade Wi-Fi Chip, 3200Hz Touch Chip, Bluetooth 5.4, NFC, 360° Gaming Antenna',
    batteryOrPower: '7400mAh Silicon-Carbon Glacier Battery + 120W SUPERVOOC Flash Charge (Power Up Not Down)',
    compatibility: 'OxygenOS 16 based on Android 16 with Plus Mind & Google Gemini Integration (5 Years Major OS Updates)',
    warranty: '2-Year OnePlus Official India Warranty with Doorstep Replacement & Screen Protection',
    processorOrSensor: "World's First Qualcomm Snapdragon 8 Gen 5 (3nm) + 3200Hz Touch Chip + G2 Wi-Fi Chip + 12GB LPDDR5X + 256GB UFS 4.0"
  },
  features: [
    "World's First Snapdragon® 8 Gen 5 + 3200Hz Touch Response Chip + Router-Grade G2 Wi-Fi Chip",
    "Segment's First 165Hz 1.5K ProXDR Flagship Display (6000 nits peak, Aqua Touch 2.0, Dolby Vision)",
    "Our Biggest Battery Ever: 7400mAh Glacier Battery with 120W SUPERVOOC Ultra-Fast Charging",
    "Ultra Clear Computational Photography with Detailmax Engine: 50MP Sony IMX906 OIS + 32MP AF Front + 8MP 112° Ultrawide + 4K 120fps Video",
    "Industry's Most Complete IP Protection: IP66 (Jet), IP68 (Submersion), IP69 (High-Temp Spray), IP69K (Industrial-Grade)",
    "Save with Plus Mind, Search with Gemini: Personalized AI assistant with 1-tap schedule saving & smart trip planning"
  ],
  colors: [
    { name: 'Charcoal Black', hex: '#18181b' },
    { name: 'Sage Green', hex: '#84a98c' },
    { name: 'Astral Silver', hex: '#cbd5e1' }
  ],
  inStock: true
};

export const PRODUCTS: Product[] = [
  ONEPLUS_15R_PRODUCT,
  // ==========================================
  // SMARTPHONES & MOBILES (80% OFF SPECIALS)
  // ==========================================
  {
    id: 'prod-iphone-15-pro-max',
    name: 'Apple iPhone 15 Pro Max (Natural Titanium)',
    category: 'phones',
    price: 4000,
    originalPrice: 20000, // 80% OFF (MRP ₹20,000 -> Customer Pays ₹4,000)
    rating: 4.96,
    reviewsCount: 2450,
    shortDesc: 'A17 Pro 3nm chip, Grade 5 Natural Titanium frame, 48MP ProRaw camera & USB-C 3.0.',
    description: 'Commercial studio shot quality flagship smartphone in Natural Titanium with sleek metallic aerospace finish, floating isometric design, Action Button, 5x Telephoto Optical Zoom, and 120Hz ProMotion Super Retina XDR display.',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF IPHONE',
    specs: {
      connectivity: '5G Dual eSIM, Wi-Fi 6E, Bluetooth 5.3, USB-C 10Gbps',
      batteryOrPower: '4422mAh Battery (29h Video) + 25W MagSafe Wireless',
      compatibility: 'iOS 18 / Apple Ecosystem Sync',
      warranty: '1-Year Apple Care Doorstep Warranty',
      processorOrSensor: 'Apple A17 Pro (6-Core CPU, 6-Core GPU Ray Tracing)'
    },
    features: [
      'Aerospace-grade Natural Titanium design with contoured edges',
      '48MP Main sensor with 24mm, 28mm, and 35mm focal lengths',
      'Spatial video recording for Apple Vision Pro'
    ],
    colors: [
      { name: 'Natural Titanium', hex: '#8a8886' },
      { name: 'Black Titanium', hex: '#212124' },
      { name: 'White Titanium', hex: '#f2f2f2' }
    ],
    inStock: true
  },

  {
    id: 'prod-samsung-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra (Titanium Black + S-Pen)',
    category: 'phones',
    price: 4500,
    originalPrice: 22500, // 80% OFF (MRP ₹22,500 -> Customer Pays ₹4,500)
    rating: 4.94,
    reviewsCount: 1890,
    shortDesc: '200MP AI Quad camera, Built-in S-Pen, Titanium Black chassis & Snapdragon 8 Gen 3.',
    description: 'Minimalist commercial studio shot flagship with front and angled view highlighting the built-in S-Pen, crisp edge lighting, flat 6.8" 120Hz Dynamic AMOLED 2X screen with Corning Gorilla Armor anti-reflective glass.',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF SAMSUNG',
    specs: {
      connectivity: 'Dual 5G SIM + eSIM, Wi-Fi 7, UWB, NFC',
      batteryOrPower: '5000mAh Battery + 45W Super Fast Charging 2.0',
      compatibility: 'Android 15 / One UI 6.1 with Galaxy AI',
      warranty: '2-Year Full Hardware Warranty',
      processorOrSensor: 'Snapdragon 8 Gen 3 for Galaxy + 12GB RAM + 512GB'
    },
    features: [
      'Built-in low-latency S-Pen with remote gesture controls',
      '200MP Main + 50MP 5x Optical Zoom + 10MP 3x Zoom + 12MP Ultra-wide',
      'Galaxy AI Live Translate, Circle to Search & Note Assist'
    ],
    colors: [
      { name: 'Titanium Black', hex: '#1c1c1e' },
      { name: 'Titanium Gray', hex: '#7c7c80' }
    ],
    inStock: true
  },

  {
    id: 'prod-oneplus-12',
    name: 'OnePlus 12 (Emerald Green - 4th Gen Hasselblad)',
    category: 'phones',
    price: 3000,
    originalPrice: 15000, // 80% OFF (MRP ₹15,000 -> Customer Pays ₹3,000)
    rating: 4.9,
    reviewsCount: 1240,
    shortDesc: 'Emerald Green marble texture, 4th Gen Hasselblad Camera, 100W SUPERVOOC charge.',
    description: 'Ultra-realistic product photo of OnePlus 12 in luxury Emerald Green with silky matte glass texture, circular starry triple camera module highlighted with bright studio softbox lighting.',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF ONEPLUS',
    specs: {
      connectivity: 'Dual 5G, Wi-Fi 7, Bluetooth 5.4, IR Blaster',
      batteryOrPower: '5400mAh Battery + 100W Wired (0-100% in 26m) + 50W Wireless',
      compatibility: 'OxygenOS 14 / Android 15',
      warranty: '2-Year Doorstep Warranty',
      processorOrSensor: 'Snapdragon 8 Gen 3 + 16GB LPDDR5X RAM + 512GB UFS 4.0'
    },
    features: [
      '2K 120Hz ProXDR Display with 4500 nits peak brightness and Aqua Touch',
      'Sony LYT-808 50MP sensor + 64MP 3x Periscope Telephoto',
      'Dual Cryo-velocity VC cooling system'
    ],
    colors: [
      { name: 'Emerald Green', hex: '#115e59' },
      { name: 'Silky Black', hex: '#18181b' }
    ],
    inStock: true
  },

  {
    id: 'prod-vivo-x100-pro',
    name: 'Vivo X100 Pro (Zeiss APO 1-inch Camera)',
    category: 'phones',
    price: 3200,
    originalPrice: 16000, // 80% OFF (MRP ₹16,000 -> Customer Pays ₹3,200)
    rating: 4.92,
    reviewsCount: 880,
    shortDesc: '1-inch Sony IMX989 sensor, Zeiss APO Floating Telephoto & Dimensity 9300.',
    description: 'Studio product photography of Vivo X100 Pro with premium curved glass back, sun halo aerospace ring around the Zeiss camera housing in sharp focus, luxury tech aesthetic, bright clean background.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF VIVO',
    specs: {
      connectivity: 'Dual 5G, Wi-Fi 7, NFC, USB-C 3.2',
      batteryOrPower: '5400mAh BlueVolt Battery + 100W FlashCharge',
      compatibility: 'Funtouch OS 14 / Android 15',
      warranty: '2-Year Standard Warranty',
      processorOrSensor: 'MediaTek Dimensity 9300 + Vivo V3 Imaging Chip'
    },
    features: [
      'Zeiss 1-inch Main Camera with T* anti-reflective coating',
      'Zeiss APO Floating Telephoto with macro zoom capability',
      '4K Cinematic Portrait video recording'
    ],
    colors: [
      { name: 'Asteroid Black', hex: '#1f2937' },
      { name: 'Sunset Orange', hex: '#ea580c' }
    ],
    inStock: true
  },

  // ==========================================
  // COMPUTER & HARDWARE COMPONENTS (80% OFF)
  // ==========================================
  {
    id: 'prod-gaming-pc',
    name: 'Custom Gaming PC Tower (Liquid-Cooled RTX 4080)',
    category: 'computers',
    price: 5000,
    originalPrice: 25000, // 80% OFF (MRP ₹25,000 -> Customer Pays ₹5,000)
    rating: 4.98,
    reviewsCount: 1650,
    shortDesc: 'Tempered glass chassis, addressable ARGB loop, Core i9 & RTX 4080 16GB GPU.',
    description: 'Custom gaming PC tower desktop with dual tempered glass panels, subtle addressable RGB glow inside, neat laser-routed cable management, high-end vertical GPU visible on clean commercial white background.',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF GAMING PC',
    specs: {
      connectivity: 'Wi-Fi 7, 10Gbps LAN, Thunderbolt 4, Bluetooth 5.4',
      batteryOrPower: '1000W 80-Plus Gold Fully Modular Power Supply',
      compatibility: 'Windows 11 Pro 64-bit, SteamOS Ready',
      warranty: '3-Year On-Site Quantum Care Warranty',
      processorOrSensor: 'Intel Core i9-14900K (24 Cores) + GeForce RTX 4080 16GB'
    },
    features: [
      '360mm AIO Liquid Cooler with LCD real-time temperature display',
      '64GB DDR5 6000MHz RGB RAM + 2TB Gen4 M.2 NVMe SSD',
      'Dual chamber chassis with 6 high-airflow silent hydraulic fans'
    ],
    colors: [
      { name: 'Stealth Obsidian', hex: '#0f172a' },
      { name: 'Arctic Frost', hex: '#f8fafc' }
    ],
    inStock: true
  },

  {
    id: 'prod-asus-rog-motherboard',
    name: 'ASUS ROG Strix ATX Gaming Motherboard (Wi-Fi 7)',
    category: 'computers',
    price: 2000,
    originalPrice: 10000, // 80% OFF (MRP ₹10,000 -> Customer Pays ₹2,000)
    rating: 4.93,
    reviewsCount: 780,
    shortDesc: 'PCIe 5.0, 4x DDR5 slots, metallic heatsinks, Wi-Fi 7 & ROG SupremeFX 7.1 audio.',
    description: 'Top-down macro commercial shot of an ASUS ROG ATX Motherboard, detailed circuit board pathways, metallic thermal heatsinks, high clarity, realistic industrial tech photography, pure white background.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF MOTHERBOARD',
    specs: {
      connectivity: 'Wi-Fi 7, Intel 2.5Gb Ethernet, Dual USB4 Type-C',
      batteryOrPower: '18+1+2 Power Stages with 8+8 pin ProCool II power connectors',
      compatibility: 'LGA1700 / Intel 14th, 13th & 12th Gen Processors',
      warranty: '3-Year Manufacturer Direct Warranty',
      processorOrSensor: 'Intel Z790 Express Chipset with AI Overclocking'
    },
    features: [
      '5x M.2 slots (1x PCIe 5.0 with oversized heatsink & backplate)',
      'ROG SupremeFX ALC4080 codec with Savitech SV3H712 amplifier',
      'Q-Release PCIe button for toolless graphics card removal'
    ],
    colors: [
      { name: 'Cyber Black', hex: '#111827' }
    ],
    inStock: true
  },

  {
    id: 'prod-ddr5-ram-core-i9',
    name: 'Corsair DDR5 RGB 64GB RAM + Intel Core i9 Kit',
    category: 'computers',
    price: 1600,
    originalPrice: 8000, // 80% OFF (MRP ₹8,000 -> Customer Pays ₹1,600)
    rating: 4.95,
    reviewsCount: 1120,
    shortDesc: '64GB (2x32GB) DDR5 6400MHz RGB RAM + Intel Core i9 processor hardware bundle.',
    description: 'Close-up studio shot of DDR5 RGB RAM sticks with dynamic 10-zone RGB lighting and Intel Core i9 unlocked processor resting on a clean reflective surface, studio spotlight, crisp edges, 8k resolution.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF RAM & CPU',
    specs: {
      connectivity: 'Intel XMP 3.0 & AMD EXPO profile support',
      batteryOrPower: 'Low operating voltage 1.35V with On-Die ECC',
      compatibility: 'DDR5 Motherboards (Intel 600/700 series & AMD AM5)',
      warranty: 'Lifetime RAM Warranty + 3-Year CPU Boxed Warranty',
      processorOrSensor: 'Intel Core i9 24-Core up to 6.0GHz + 64GB DDR5 6400MHz'
    },
    features: [
      'Ten individually addressable RGB LEDs per module with iCUE control',
      'Solid aluminum heatspreader for rapid heat dissipation',
      'Hand-sorted, tightly-screened memory chips for high-frequency overclocking'
    ],
    colors: [
      { name: 'Titanium Grey', hex: '#4b5563' },
      { name: 'Vengeance Black', hex: '#09090b' }
    ],
    inStock: true
  },

  {
    id: 'prod-studio-laptop',
    name: 'Quantum UltraBook Pro 16" (4K OLED Laptop)',
    category: 'laptops',
    price: 4000,
    originalPrice: 20000, // 80% OFF (MRP ₹20,000 -> Customer Pays ₹4,000)
    rating: 4.91,
    reviewsCount: 940,
    shortDesc: 'Aerospace aluminum body, 16" 4K 120Hz OLED screen, 32GB RAM & 22hr battery.',
    description: 'High-resolution commercial product photography of 16-inch ultra-slim laptop, studio lighting, crisp white minimalist background, sharp focus, clean reflections, no watermark, professional e-commerce shot.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF LAPTOP',
    specs: {
      connectivity: 'Dual Thunderbolt 4, Wi-Fi 6E, HDMI 2.1, SD Card Reader',
      batteryOrPower: '99.9Wh Battery (22 Hours) with 140W GaN Fast Charger',
      compatibility: 'Windows 11 Pro / Linux Dual Boot Ready',
      warranty: '2-Year International Doorstep Warranty',
      processorOrSensor: 'Intel Core Ultra 9 AI Processor + 32GB LPDDR5X + 1TB SSD'
    },
    features: [
      '16" 4K 120Hz Calman-Verified OLED 100% DCI-P3 Color Display',
      'Hexa-speaker acoustic system with spatial sound vibration cancellation',
      '1.39kg Ultra-thin magnesium-aluminum unibody'
    ],
    colors: [
      { name: 'Space Grey', hex: '#374151' },
      { name: 'Silver Mist', hex: '#cbd5e1' }
    ],
    inStock: true
  },

  {
    id: 'prod-foxin-24-monitor',
    name: 'Foxin 24" Elite Flat 100Hz Frameless LED Monitor',
    category: 'computers',
    price: 1800,
    originalPrice: 9000, // 80% OFF (MRP ₹9,000 -> Customer Pays ₹1,800)
    rating: 4.95,
    reviewsCount: 1420,
    shortDesc: '100Hz Refresh Rate, 1080P Full HD, 5ms Response Time, 16.7M Colors, HDMI + VGA & Metal Stand.',
    description: 'Foxin 24-inch Elite Flat Frameless Gaming & Studio LED Monitor featuring 100Hz smooth refresh rate, flicker-free anti-glare panel, 16.7 Million true colors, dual 3Wx2 integrated speakers, wall mountable bracket, HDMI/VGA diverse connectivity and ergonomic -5° to 15° tilt angle.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF 100Hz MONITOR',
    specs: {
      connectivity: 'HDMI Port, VGA Port, 3.5mm Audio In/Out, DC Power',
      batteryOrPower: '<30W Low Power Consumption Eco-Smart',
      compatibility: 'PC, Notebook, Game Console, TV Box, CCTV Setup',
      warranty: '3-Year On-Site Doorstep Warranty',
      processorOrSensor: 'Full HD 1920x1080p IPS Grade Panel @ 100Hz & 5ms'
    },
    features: [
      '100Hz High-Speed Refresh Rate + 5ms Fast Response for zero motion blur',
      'Frameless 3-Side Borderless display with 16.7 Million Colors',
      'Diverse Connectors: Seamless HDMI and VGA compatibility'
    ],
    colors: [
      { name: 'Pure White & Metal', hex: '#e2e8f0' },
      { name: 'Matte Studio Black', hex: '#0f172a' }
    ],
    inStock: true
  },

  {
    id: 'prod-zebronics-19-monitor',
    name: 'Zebronics 19" PurePixel HD LED Monitor (Glossy Panel)',
    category: 'computers',
    price: 1200,
    originalPrice: 6000, // 80% OFF (MRP ₹6,000 -> Customer Pays ₹1,200)
    rating: 4.88,
    reviewsCount: 960,
    shortDesc: '1366x768 HD Wide Screen, 500,000:1 Dynamic Contrast, 220 Nits Brightness, HDMI/VGA.',
    description: 'Zebronics PurePixel 19-inch (46.9cm) HD LED Display with ultra-slim profile, glossy vibrant panel, 500000:1 dynamic contrast ratio, wall mountable backplate, 16.7M display colors, built-in control buttons (Auto, Menu, Up, Down, Power), and dual HDMI/VGA inputs.',
    image: 'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF HD MONITOR',
    specs: {
      connectivity: 'HDMI Interface, VGA Interface, AC Power Direct',
      batteryOrPower: '18W Energy-Efficient Low Consumption',
      compatibility: 'Universal Desktop PC, CCTV NVR/DVR, Laptops',
      warranty: '2-Year Standard Manufacturer Warranty',
      processorOrSensor: '1366x768 WXGA 16:9 Aspect Ratio LED Backlit Panel'
    },
    features: [
      'Ultra Slim Space-Saving Profile with circular stable desktop base',
      '500000:1 Dynamic High Contrast for vivid visuals and rich blacks',
      'Dual Input support with standard HDMI & VGA connectors'
    ],
    colors: [
      { name: 'Glossy Black', hex: '#09090b' }
    ],
    inStock: true
  },

  {
    id: 'prod-gaming-cabinet-lonebrave',
    name: 'LoneBrave ARGB Mid-Tower Gaming Cabinet (Tempered Glass)',
    category: 'computers',
    price: 1400,
    originalPrice: 7000, // 80% OFF (MRP ₹7,000 -> Customer Pays ₹1,400)
    rating: 4.96,
    reviewsCount: 1780,
    shortDesc: 'Smart SSD/HDD Storage, Universal ATX/Micro-ATX Fit, 310mm GPU space, 8 Fan mounts & Front USB 3.0.',
    description: 'LoneBrave High Airflow Mid-Tower Gaming PC Cabinet with full side tempered glass panel, front mesh airflow grill with dynamic ARGB strip, dual SSD + HDD drive bays, 310mm GPU & 156mm CPU cooler clearance, 240mm liquid cooling support, and top front I/O with USB 3.0, USB 2.0, HD Audio and Power/Reset buttons.',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF GAMING CABINET',
    specs: {
      connectivity: 'Front USB 3.0, Dual USB 2.0, Mic & Headphone HD Audio Jack',
      batteryOrPower: 'Dedicated Bottom Power Supply Shroud (Supports standard ATX PSU)',
      compatibility: 'ATX, Micro-ATX, Mini-ITX Universal Motherboard Form Factors',
      warranty: '2-Year Direct Chassis Warranty',
      processorOrSensor: 'Chassis Dimension: 35.8cm (L) x 18cm (W) x 42.3cm (H)'
    },
    features: [
      'Smart Storage: Tool-free mounting for multiple SSDs & HDDs',
      'Supports high-end GPUs up to 310mm & CPU Coolers up to 156mm',
      'Superior cooling with up to 8 Fan mounts and 240mm radiator support'
    ],
    colors: [
      { name: 'Obsidian Armor', hex: '#0f172a' }
    ],
    inStock: true
  },

  // ==========================================
  // AUDIO & WEARABLES (80% OFF)
  // ==========================================
  {
    id: 'prod-tws-earbuds',
    name: 'Apex Studio Pro Wireless Earbuds (TWS ANC)',
    category: 'audio',
    price: 400,
    originalPrice: 2000, // 80% OFF (MRP ₹2,000 -> Customer Pays ₹400)
    rating: 4.94,
    reviewsCount: 3120,
    shortDesc: 'Hybrid Active Noise Cancellation, 48hr battery, spatial 3D audio & Qi wireless case.',
    description: 'Minimalist studio shot of premium wireless earbuds resting outside their open charging case, sleek matte finish, gentle drop shadow, pure white studio background with 8k resolution clarity.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF TWS DEAL',
    specs: {
      connectivity: 'Bluetooth 5.4 LE Audio, LDAC Lossless Codec, Dual Multipoint',
      batteryOrPower: '10h buds + 38h Wireless Charging Case (48h total)',
      compatibility: 'Universal iOS, Android, Mac & Windows',
      warranty: '1-Year Instant Replacement Guarantee',
      processorOrSensor: '11mm Graphene Dual Drivers + 6 ENC Beamforming Mics'
    },
    features: [
      'Up to 48dB Adaptive Hybrid Active Noise Cancellation',
      'Lossless Hi-Res Audio certification with LDAC streaming',
      'IPX5 sweat and water resistance for intense workouts'
    ],
    colors: [
      { name: 'Frost White', hex: '#f8fafc' },
      { name: 'Midnight Matte', hex: '#0f172a' }
    ],
    inStock: true
  },

  {
    id: 'prod-oled-smartwatch',
    name: 'Apex Ultra Smartwatch (OLED Titanium + Silicone)',
    category: 'wearables',
    price: 600,
    originalPrice: 3000, // 80% OFF (MRP ₹3,000 -> Customer Pays ₹600)
    rating: 4.91,
    reviewsCount: 1940,
    shortDesc: '1.96" AMOLED 1000-nit screen, Titanium bezel, ECG, SpO2 & 14-day battery.',
    description: 'High-end smartwatch with black silicone strap, crisp OLED screen displaying digital watch face, side-angle 45-degree view, sharp commercial studio lighting, 4k clean aesthetic on white background.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF SMARTWATCH',
    specs: {
      connectivity: 'Bluetooth 5.3 Calling, Dual-Frequency GPS, NFC Access',
      batteryOrPower: '450mAh Battery (14 Days Normal / 5 Days Always-On)',
      compatibility: 'iOS 14+ and Android 8.0+ Quantum Health App',
      warranty: '1-Year Complete Device Replacement Warranty',
      processorOrSensor: 'Optical Heart Rate, Blood Oxygen (SpO2), Skin Temp, 6-Axis IMU'
    },
    features: [
      '1.96" Sapphire Glass AMOLED with 1000 nits outdoor visibility',
      '120+ Sports modes with automatic workout detection',
      '5ATM 50-meter water resistance for swimming and diving'
    ],
    colors: [
      { name: 'Titanium Black', hex: '#18181b' },
      { name: 'Ocean Orange', hex: '#f97316' }
    ],
    inStock: true
  },

  // ==========================================
  // DISPLAYS, CAMERAS & AUTOMOTIVE (80% OFF)
  // ==========================================
  {
    id: 'prod-65-oled-smart-tv',
    name: 'Quantum 65" 4K OLED Bezelless Smart TV',
    category: 'tvs',
    price: 6000,
    originalPrice: 30000, // 80% OFF (MRP ₹30,000 -> Customer Pays ₹6,000)
    rating: 4.97,
    reviewsCount: 820,
    shortDesc: '65-inch 4K Self-Lit OLED, 144Hz VRR Gaming, Dolby Vision IQ & Google TV.',
    description: 'Modern ultra-slim 65-inch 4K OLED Smart TV with bezelless design on a minimalist tabletop stand, vibrant screen wallpaper, commercial studio product shot on clean white background.',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF 4K TV',
    specs: {
      connectivity: '4x HDMI 2.1 (4K@144Hz eARC), Wi-Fi 6, Optical Audio Out',
      batteryOrPower: 'Ultra-efficient power rating with AI Auto Dimming',
      compatibility: 'Google TV, Apple AirPlay 2, HomeKit, Alexa',
      warranty: '3-Year Screen & Panel On-Site Guarantee',
      processorOrSensor: 'Quantum α9 AI Processor 4K Gen 7'
    },
    features: [
      'Self-lit OLED pixels with infinite contrast and true pitch black',
      'Dolby Atmos 60W 4.2 channel integrated acoustic soundbar',
      '0.1ms response time with AMD FreeSync Premium & NVIDIA G-Sync'
    ],
    colors: [
      { name: 'Graphite Metal', hex: '#27272a' }
    ],
    inStock: true
  },

  {
    id: 'prod-mirrorless-dslr',
    name: 'Cinema 4K Mirrorless Camera (50mm Prime Lens)',
    category: 'cameras',
    price: 5000,
    originalPrice: 25000, // 80% OFF (MRP ₹25,000 -> Customer Pays ₹5,000)
    rating: 4.93,
    reviewsCount: 710,
    shortDesc: '48MP Full-Frame sensor, 50mm f/1.4 lens, 5-axis IBIS & 4K 120fps video.',
    description: 'Front 45-degree angle commercial shot of a professional mirrorless camera with 50mm prime lens, textured grip, detailed dials and lens glass reflection on clean studio white backdrop.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF CAMERA',
    specs: {
      connectivity: 'Full HDMI Out, USB-C 3.2 Gen 2 (Power Delivery), 3.5mm Mic & Headphone',
      batteryOrPower: 'High-density Li-ion (850 shots / 3.5h 4K recording)',
      compatibility: 'E-Mount & Full-Frame Cinema Lenses',
      warranty: '2-Year Sensor & Body Replacement Warranty',
      processorOrSensor: '48MP BSI Full-Frame Sensor + Dual AI Processing Engine'
    },
    features: [
      '8-stop In-Body Image Stabilization (IBIS) for handheld shooting',
      'Real-time Eye AF tracking for humans, animals, and vehicles',
      'Weather-sealed magnesium alloy chassis'
    ],
    colors: [
      { name: 'Matte Black', hex: '#0f172a' }
    ],
    inStock: true
  },

  {
    id: 'prod-camry-car-dashcam',
    name: 'Camry Pro 4K Dual HDR Car Dashcam (ADAS & Night Vision)',
    category: 'security',
    price: 500,
    originalPrice: 2500, // 80% OFF (MRP ₹2,500 -> Customer Pays ₹500)
    rating: 4.89,
    reviewsCount: 1540,
    shortDesc: 'Dual 4K Front + 1080p Rear cameras, Sony STARVIS 2, GPS logger & 24h Parking Guard.',
    description: 'Compact modern car dashcam designed for Toyota Camry and all car interiors, sleek black suction mount, front-facing 170° wide angle lens with blue anti-glare reflection, floating product view on pure white background.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF DASHCAM',
    specs: {
      connectivity: '5GHz Wi-Fi App Sync, GPS Tracker, Loop Recording G-Sensor',
      batteryOrPower: 'Super Capacitor (Heat resistant up to 75°C) + OBD Hardwire Kit',
      compatibility: 'Universal 12V-24V for Toyota Camry, Sedans, SUVs & Trucks',
      warranty: '2-Year Instant Replacement Warranty',
      processorOrSensor: 'Sony STARVIS 2 IMX678 Sensor with F/1.6 7-Layer Glass Lens'
    },
    features: [
      'Front 4K Ultra HD 3840x2160P + Rear 1080P Full HD recording',
      'Super Night Vision with True WDR automatic light balancing',
      '24/7 G-Sensor parking collision monitor and timelapse recording'
    ],
    colors: [
      { name: 'Stealth Black', hex: '#0f172a' }
    ],
    inStock: true
  },

  {
    id: 'prod-foxin-27-curved-monitor',
    name: 'Foxin 27" Curved 165Hz Pro Gaming LED Monitor (R1500 Curvature)',
    category: 'computers',
    price: 2400,
    originalPrice: 12000, // 80% OFF (MRP ₹12,000 -> Customer Pays ₹2,400)
    rating: 4.97,
    reviewsCount: 2150,
    shortDesc: '165Hz Ultra-Fast Refresh, 1ms MPRT, R1500 Immersive Curve, HDR10, Dual HDMI 2.0 + DP.',
    description: 'Foxin 27-inch Curved Pro Gaming Monitor with R1500 human eye arc curvature, 165Hz ultra-high refresh rate, 1ms rapid response, AMD FreeSync Premium, anti-flicker blue light filter, rear RGB ambient lighting ring, and dual HDMI + DisplayPort connectors on solid aluminum base.',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF 165Hz CURVED',
    specs: {
      connectivity: 'Dual HDMI 2.0, DisplayPort 1.4, 3.5mm Headphone Jack',
      batteryOrPower: '<36W Energy Star Low Power Rating',
      compatibility: 'PS5, Xbox Series X, PC Gaming Rigs, Mac via DP/HDMI',
      warranty: '3-Year Complete Replacement Warranty',
      processorOrSensor: '27" FHD 1920x1080 R1500 Curved VA Panel (165Hz/1ms)'
    },
    features: [
      'R1500 Immersive wrap-around curvature designed for gaming and editing',
      '165Hz Refresh Rate + 1ms Response Time with Zero Ghosting',
      'HDR10 Dynamic contrast with 16.7 Million true colors'
    ],
    colors: [
      { name: 'Matte Gunmetal', hex: '#1e293b' }
    ],
    inStock: true
  },

  {
    id: 'prod-zebronics-24-fhd-monitor',
    name: 'Zebronics 24" Ultra-Slim FHD IPS LED Monitor (Stereo Speakers)',
    category: 'computers',
    price: 1600,
    originalPrice: 8000, // 80% OFF (MRP ₹8,000 -> Customer Pays ₹1,600)
    rating: 4.91,
    reviewsCount: 1330,
    shortDesc: '1080P Full HD IPS, 75Hz, 99% sRGB, Dual 2W Speakers, HDMI/VGA, Wall Mountable.',
    description: 'Zebronics 24-inch (60.4cm) Ultra-Slim IPS Display with edge-to-edge frameless glass, 178° ultra-wide viewing angles, 99% sRGB color reproduction for designers, built-in dual stereo speakers, HDMI/VGA inputs, and sleek silver metallic base stand.',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF IPS MONITOR',
    specs: {
      connectivity: 'HDMI, VGA, 3.5mm Audio In/Out, DC In',
      batteryOrPower: '24W Low Power Eco Consumption',
      compatibility: 'All Desktops, CCTV Setup, Laptops & Workstations',
      warranty: '2-Year On-Site Doorstep Warranty',
      processorOrSensor: '1920x1080 Full HD IPS Panel @ 75Hz & 4ms'
    },
    features: [
      'Frameless 3-Side IPS Panel with 178° horizontal & vertical viewing angle',
      'Dual 2W built-in stereo speakers for instant audio without extra wires',
      'Wall Mountable 75x75 VESA bracket compatibility'
    ],
    colors: [
      { name: 'Silver Metallic', hex: '#94a3b8' },
      { name: 'Piano Black', hex: '#0f172a' }
    ],
    inStock: true
  },

  {
    id: 'prod-ant-esports-ice511-cabinet',
    name: 'Ant Esports ICE-511 Max ARGB Gaming Cabinet (4x ARGB Fans)',
    category: 'computers',
    price: 1500,
    originalPrice: 7500, // 80% OFF (MRP ₹7,500 -> Customer Pays ₹1,500)
    rating: 4.96,
    reviewsCount: 1890,
    shortDesc: 'Triple Auto-RGB Front Fans, 4mm Tempered Glass, 360mm Radiator Support, Front USB 3.0.',
    description: 'Premium Mid-Tower PC gaming chassis equipped with high-airflow mesh front fascia, 4 pre-installed 120mm auto-RGB silent fans, edge-to-edge 4mm tempered glass side panel, supports up to 380mm long GPUs and 360mm AIO liquid coolers with dedicated PSU chamber.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF ARGB CABINET',
    specs: {
      connectivity: 'Top USB 3.0, Dual USB 2.0, HD Audio In/Out, LED Mode Button',
      batteryOrPower: 'Bottom ATX Power Supply Shroud with Dust Filters',
      compatibility: 'E-ATX, ATX, Micro-ATX, Mini-ITX Motherboards',
      warranty: '2-Year Direct Brand Warranty',
      processorOrSensor: 'Chassis Dimension: 41.5cm x 21cm x 46cm'
    },
    features: [
      'High-Airflow Diamond Mesh Front with 3x 120mm ARGB Fans included',
      'Seamless 4mm Edge-to-Edge Tempered Glass side window',
      'Magnetic top and bottom anti-dust filters for effortless maintenance'
    ],
    colors: [
      { name: 'Carbon Black', hex: '#0f172a' },
      { name: 'Snow White', hex: '#f8fafc' }
    ],
    inStock: true
  },

  {
    id: 'prod-rgb-mechanical-keyboard-mouse',
    name: 'Apex Pro RGB Mechanical Keyboard & 12800 DPI Gaming Mouse Kit',
    category: 'accessories',
    price: 800,
    originalPrice: 4000, // 80% OFF (MRP ₹4,000 -> Customer Pays ₹800)
    rating: 4.93,
    reviewsCount: 2890,
    shortDesc: 'Blue Clicky Mechanical Switches, 104-Key Anti-Ghosting, 16.8M RGB & 12800 DPI Mouse.',
    description: 'High-performance esports mechanical gaming keyboard with responsive blue tactile clicky switches, 104 full-key anti-ghosting rollover, customizable 16.8M per-key RGB backlighting paired with a 12,800 DPI precision optical gaming mouse with braided fiber USB cable.',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF KEYBOARD & MOUSE',
    specs: {
      connectivity: 'Braided Gold-Plated USB-A 2.0 Cable (1.8m)',
      batteryOrPower: 'USB Bus Powered (Plug & Play, no drivers needed)',
      compatibility: 'Windows 11/10/8/7, macOS, Linux, PS5 & Xbox',
      warranty: '1-Year Instant Replacement Guarantee',
      processorOrSensor: 'Instant 825 Optical Gaming Sensor (Up to 12800 DPI)'
    },
    features: [
      '50 Million clicks durable blue mechanical switches with satisfying tactile feedback',
      '18 dynamic RGB lighting presets with brightness and speed controls',
      'Ergonomic wrist-support layout for marathon coding and gaming sessions'
    ],
    colors: [
      { name: 'Midnight Black', hex: '#111827' }
    ],
    inStock: true
  },

  {
    id: 'prod-magsafe-3in1-charger',
    name: 'Quantum MagSafe 3-in-1 Fast Wireless Charging Station',
    category: 'accessories',
    price: 500,
    originalPrice: 2500, // 80% OFF (MRP ₹2,500 -> Customer Pays ₹500)
    rating: 4.95,
    reviewsCount: 1650,
    shortDesc: '15W Fast Wireless MagSafe, charges iPhone + Apple Watch + AirPods at once.',
    description: 'Foldable aerospace aluminum 3-in-1 magnetic wireless charging dock. Strong N52 neodymium magnets securely hold iPhone vertically or horizontally in StandBy mode while fast-charging smartwatch and wireless earbuds simultaneously.',
    image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF 3-IN-1 DOCK',
    specs: {
      connectivity: 'USB-C Fast Input (Includes 30W GaN Adapter & Cable)',
      batteryOrPower: '15W Phone + 5W Watch + 5W Earbuds Output with Qi2 Cert',
      compatibility: 'iPhone 15/14/13/12 series, Apple Watch, AirPods & Qi Androids',
      warranty: '2-Year Replacement Warranty',
      processorOrSensor: 'Intelligent AI Dual-Coil Thermal Safety Protection'
    },
    features: [
      'Charges 3 devices simultaneously with clean single-cable desk setup',
      'Foldable pocket-sized travel design with adjustable viewing angles',
      'Over-voltage, over-current, and foreign object detection safety'
    ],
    colors: [
      { name: 'Space Gray', hex: '#374151' },
      { name: 'Silver Chrome', hex: '#e2e8f0' }
    ],
    inStock: true
  },

  {
    id: 'prod-dolby-atmos-soundbar',
    name: 'Apex Surround 5.1 Dolby Atmos Wireless Soundbar (400W Subwoofer)',
    category: 'audio',
    price: 2200,
    originalPrice: 11000, // 80% OFF (MRP ₹11,000 -> Customer Pays ₹2,200)
    rating: 4.94,
    reviewsCount: 1420,
    shortDesc: '400W Peak Cinematic Output, Wireless 6.5" Subwoofer, HDMI eARC, Bluetooth 5.3 & Remote.',
    description: 'Immerse your living room with 400W peak cinematic audio, 5 custom acoustic drivers inside the slim soundbar unit, deep punchy wireless 6.5-inch subwoofer, HDMI eARC lossless pass-through, Optical audio, and dedicated Movie/Music/Voice EQ modes.',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF DOLBY SOUNDBAR',
    specs: {
      connectivity: 'HDMI eARC, Optical In, AUX 3.5mm, USB Playback, Bluetooth 5.3',
      batteryOrPower: '100-240V AC Direct Power with Auto Standby Eco Mode',
      compatibility: 'Smart TVs, Projectors, Gaming Consoles, PC & Phones',
      warranty: '2-Year Comprehensive Doorstep Warranty',
      processorOrSensor: '400W Peak Digital Class-D Amplifier + DSP Audio Engine'
    },
    features: [
      'Dolby Atmos 3D virtual surround sound technology',
      'Dedicated wireless subwoofer with zero latency and ground-shaking bass',
      'Infrared smart remote with one-touch Bass Boost and Dialogue Clarifier'
    ],
    colors: [
      { name: 'Titanium Acoustic Black', hex: '#09090b' }
    ],
    inStock: true
  },

  {
    id: 'prod-cinema-8k-drone',
    name: 'Apex SkyHawk 8K GPS Pro Drone (3-Axis Gimbal & 45-Min Flight)',
    category: 'drones',
    price: 3800,
    originalPrice: 19000, // 80% OFF (MRP ₹19,000 -> Customer Pays ₹3,800)
    reviewsCount: 970,
    rating: 4.96,
    shortDesc: '8K Dual Camera, 3-Axis Mechanical Gimbal, 12KM Range, 45 Min Flight & Auto GPS Return.',
    description: 'Commercial grade foldable aerial photography drone featuring 8K Sony sensor with 3-axis mechanical stabilization gimbal, 45-minute high-capacity modular battery, 12km 5GHz HD digital video transmission, omnidirectional laser obstacle sensing, and one-key GPS home return on low battery.',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF 8K DRONE',
    specs: {
      connectivity: '5GHz Digital FPV Video Link, GPS + GLONASS Dual Satellite',
      batteryOrPower: '5000mAh Smart Li-Po Battery (45 Minutes Flight per charge)',
      compatibility: 'iOS 12+ and Android 9+ SkyHawk Pro Aerial App',
      warranty: '2-Year Free Gimbal & Motor Replacement Warranty',
      processorOrSensor: '1/1.3" CMOS 48MP Sensor with 8K 30fps & 4K 120fps HDR'
    },
    features: [
      '3-Axis brushless mechanical gimbal ensures silky smooth cinematic video',
      'Level-7 wind resistance with brushless high-torque motors',
      'Follow Me, Point of Interest, and Waypoint AI autonomous flight modes'
    ],
    colors: [
      { name: 'Aerospace Gray', hex: '#475569' }
    ],
    inStock: true
  },

  {
    id: 'prod-studio-condenser-mic',
    name: 'Apex Broadcast XLR/USB Studio Condenser Microphone Kit',
    category: 'microphones',
    price: 900,
    originalPrice: 4500, // 80% OFF (MRP ₹4,500 -> Customer Pays ₹900)
    reviewsCount: 1610,
    rating: 4.92,
    shortDesc: '34mm Gold-Sputtered Capsule, Cardioid Pickup, Boom Arm + Shockmount & Pop Filter.',
    description: 'Complete professional recording studio package including 34mm gold-sputtered condenser capsule microphone, dual USB-C and XLR interfaces, real-time zero-latency headphone monitor port with gain dial, heavy-duty scissor boom arm stand, metal shockmount and dual-layer pop filter.',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=85'
    ],
    badge: '80% OFF STUDIO MIC',
    specs: {
      connectivity: 'Dual USB-C 24-bit/192kHz & Professional 3-Pin XLR',
      batteryOrPower: '5V USB Powered or 48V Phantom Power via XLR',
      compatibility: 'PC, Mac, PS5, iPad, Professional Audio Interfaces',
      warranty: '2-Year Complete Hardware Warranty',
      processorOrSensor: '34mm Large Diaphragm Cardioid Polar Pattern (20Hz-20kHz)'
    },
    features: [
      'Broadcast warm broadcast vocal tonality for podcasting, vocals and streaming',
      'Hardware Quick-Mute touch sensor with dual-color LED status indicator',
      'Includes boom arm, metal shock mount, pop filter, and 2.5m cables'
    ],
    colors: [
      { name: 'Studio Black', hex: '#0f172a' }
    ],
    inStock: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Sharma',
    role: 'Tech Enthusiast & Sound Producer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    comment: 'Maine iPhone 15 Pro Max aur TWS Earbuds mangwaya tha. 80% discount ke sath Google Pay se payment kiya aur turant next day delivery mil gayi. Pure original products!',
    rating: 5,
    location: 'Mumbai, India',
    verified: true
  },
  {
    id: 't2',
    name: 'Pooja Verma',
    role: 'Software Engineer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    comment: 'Custom Gaming PC aur UltraBook Laptop ki quality camera photo jaisi real hai. UPI UTR verification se payment ekdum safe tha.',
    rating: 5,
    location: 'Bangalore, India',
    verified: true
  },
  {
    id: 't3',
    name: 'Vikramaditya Roy',
    role: 'Cinematographer & Photographer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    comment: 'Cinema 4K Camera aur 65-inch OLED TV dono ka offer price kamaal ka hai. 80% discount me itna badhiya deal pehli baar mila.',
    rating: 5,
    location: 'New Delhi, India',
    verified: true
  }
];
