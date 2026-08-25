import mongoose from 'mongoose';

export interface IProductDocument extends mongoose.Document {
  sellerId: string;
  vendorId?: string;
  sellerName?: string;
  sellerPhone?: string;
  title: string;
  category: 'Laptop' | 'Mobile' | 'Camera' | 'Accessories' | 'Other' | string;
  price: number;
  originalPrice?: number;
  description: string;
  specs: {
    brand?: string;
    ram?: string;
    storage?: string;
    condition?: 'Brand New' | 'Refurbished' | 'Used';
  };
  images: string[];
  videoUrl?: string;
  createdAt: Date;
}

const productSchema = new mongoose.Schema<IProductDocument>({
  sellerId: { type: String, default: () => `VENDOR-${Math.floor(1000 + Math.random() * 9000)}` },
  vendorId: { type: String, default: '' },
  sellerName: { type: String, default: 'Authorized Electronics Store' },
  sellerPhone: { type: String, default: '' },
  title: { type: String, required: true },
  category: { 
    type: String, 
    required: true 
  },
  price: { type: Number, required: true },
  originalPrice: { type: Number, default: 0 },
  description: { type: String, required: true },
  specs: {
    brand: { type: String, default: '' },
    ram: { type: String, default: '' },
    storage: { type: String, default: '' },
    condition: { type: String, default: 'Brand New' }
  },
  images: [{ type: String }],
  videoUrl: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

export const ProductModel = (mongoose.models && mongoose.models.Product) 
  ? (mongoose.models.Product as mongoose.Model<IProductDocument>)
  : mongoose.model<IProductDocument>('Product', productSchema);
