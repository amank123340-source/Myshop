export interface Product {
  id: string;
  name: string;
  category: 'audio' | 'smart-home' | 'security' | 'lighting' | 'computers' | 'laptops' | 'cameras' | 'phones' | 'microphones' | 'tablets' | 'wearables' | 'drones' | 'accessories' | 'tvs';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  shortDesc: string;
  description: string;
  image: string;
  gallery?: string[];
  videoUrl?: string;
  badge?: string;
  vendorId?: string;
  sellerName?: string;
  sellerPhone?: string;
  condition?: 'Brand New' | 'Refurbished' | 'Used';
  specs: {
    connectivity: string;
    batteryOrPower: string;
    compatibility: string;
    warranty: string;
    frequency?: string;
    processorOrSensor?: string;
    brand?: string;
    ram?: string;
    storage?: string;
  };
  features: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
  createdAt?: string;
  approvalStatus?: 'approved' | 'pending' | 'rejected';
  rejectionReason?: string;
}

export interface VendorProfile {
  vendorId: string;
  shopName: string;
  sellerName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  joinedDate: string;
  isVerified: boolean;
  rating: number;
  totalSales: number;
  bankAccountOrUpi?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
  location: string;
  verified: boolean;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
  avatar?: string;
}

export interface PlacedOrderItem {
  productId?: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
  vendorId?: string;
  sellerName?: string;
  sellerPhone?: string;
  category?: string;
  selectedColor?: string;
}

export interface PlacedOrder {
  id: string;
  date: string;
  items: PlacedOrderItem[];
  total: number;
  paymentMethod: string;
  utrNumber?: string;
  status: 'Confirmed' | 'Packed' | 'Dispatched' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  trackingNumber: string;
  estimatedDelivery: string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  customerAddress?: string;
  customerHouseNo?: string;
  customerLandmark?: string;
  customerCity?: string;
  customerState?: string;
  customerZip?: string;
  customerGps?: string;
  vendorIds?: string[];
  notes?: string;
  courierPartner?: string;
  dispatchedAt?: string;
  commissionPercent?: number;
  payoutSettled?: boolean;
  settledAt?: string;
  settlementTxnId?: string;
  vendorUpi?: string;
}

export type ActiveTab = 'shop' | 'oneplus-15r' | 'orders' | 'solutions' | 'support' | 'about' | 'vendor-portal' | 'master-admin' | 'track-order';

export type PaymentReceiverType = 'upi_id' | 'custom_qr' | 'bank_transfer';
export type OwnerPaymentMethod = PaymentReceiverType;

export interface BankDetails {
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  branchName?: string;
  upiId?: string;
}

export interface VendorState {
  profile: VendorProfile;
  products: Product[];
  orders: PlacedOrder[];
  pendingPayouts: number;
  totalEarnings: number;
}

export interface PaymentReceiverAccount {
  id: string;
  type: PaymentReceiverType;
  label: string; // e.g. "Primary SBI UPI", "HDFC Current Bank Account", "Shop Stand QR"
  isDefault: boolean;
  upiId?: string; // e.g. "kmr660935@oksbi"
  payeeName?: string; // e.g. "Mr aman"
  qrImageUrl?: string; // Custom QR uploaded image base64 or URL
  bankName?: string; // e.g. "State Bank of India"
  accountNumber?: string; // e.g. "392019481029"
  ifscCode?: string; // e.g. "SBIN0001234"
  accountHolderName?: string; // e.g. "Aman Kumar"
  branchName?: string;
  notes?: string;
  addedAt?: string;
}

export interface PaymentReceiverConfig {
  activeAccountId: string;
  accounts: PaymentReceiverAccount[];
  emergencyCodFallbackAllowed: boolean;
  updatedAt: string;
}

