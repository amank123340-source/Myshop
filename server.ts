import express from 'express';
import path from 'path';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { ProductModel } from './src/models/Product.js';
import { uploadMiddleware } from './src/config/cloudinary.js';

dotenv.config();

const PORT = 3000; // Required port for container proxy
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/electronics_store';

async function startServer() {
  const app = express();

  // Basic Middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // MongoDB Connection Guard (non-blocking in dev if local mongo is off)
  try {
    if (process.env.MONGO_URI) {
      await mongoose.connect(MONGO_URI);
      console.log('✅ MongoDB connected successfully');
    }
  } catch (err: any) {
    console.warn('⚠️ MongoDB connection warning (Running in memory/fallback mode):', err.message);
  }

  // In-memory fallback array when DB is offline
  const inMemoryProducts: any[] = [];

  // API 1: List / Add / Upload Electronic Product with Cloudinary Multi-file Upload
  const handleProductUpload = async (req: any, res: any) => {
    try {
      const { sellerId, vendorId, sellerName, sellerPhone, title, category, price, originalPrice, description, brand, ram, storage, condition } = req.body;

      if (!title || !price || !category) {
        return res.status(400).json({ success: false, error: 'Title, category and price are required.' });
      }

      // Extract Cloudinary URLs or uploaded file paths / base64
      let imageUrls: string[] = [];
      let videoUrl: string | null = null;

      if (req.files) {
        if (req.files['images']) {
          imageUrls = req.files['images'].map((file: any) => file.path || file.secure_url || `data:${file.mimetype};base64,${file.buffer?.toString('base64')}`);
        }
        if (req.files['video'] && req.files['video'][0]) {
          const vid = req.files['video'][0];
          videoUrl = vid.path || vid.secure_url || `data:${vid.mimetype};base64,${vid.buffer?.toString('base64')}`;
        }
      }

      // If no image uploaded, provide default placeholder
      if (imageUrls.length === 0) {
        imageUrls.push('https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=80');
      }

      const generatedVendorId = vendorId || sellerId || `VENDOR-${Math.floor(1000 + Math.random() * 9000)}`;

      const productPayload = {
        sellerId: generatedVendorId,
        vendorId: generatedVendorId,
        sellerName: sellerName || 'Authorized Electronics Seller',
        sellerPhone: sellerPhone || '',
        title,
        category,
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : Math.round(Number(price) * 5),
        description: description || '',
        specs: {
          brand: brand || '',
          ram: ram || '',
          storage: storage || '',
          condition: condition || 'Brand New'
        },
        images: imageUrls,
        videoUrl: videoUrl || ''
      };

      let savedProduct = null;
      if (mongoose.connection.readyState === 1) {
        const newDoc = new ProductModel(productPayload);
        savedProduct = await newDoc.save();
      } else {
        savedProduct = {
          _id: `mem-${Date.now()}`,
          ...productPayload,
          createdAt: new Date()
        };
        inMemoryProducts.unshift(savedProduct);
      }

      return res.status(201).json({
        success: true,
        message: 'प्रोडक्ट और मीडिया Cloudinary पर सफलतापूर्वक अपलोड हो गए!',
        product: savedProduct
      });
    } catch (error: any) {
      console.error('Error adding product:', error);
      return res.status(500).json({ success: false, error: error.message });
    }
  };

  const uploadFields = uploadMiddleware.fields([
    { name: 'images', maxCount: 5 },
    { name: 'video', maxCount: 1 }
  ]);

  app.post('/api/products/upload', uploadFields, handleProductUpload);
  app.post('/api/products/add', uploadFields, handleProductUpload);

  // API 2: Get All Listed Products
  app.get('/api/products', async (req: any, res: any) => {
    try {
      const { category, vendorId } = req.query;
      let products = [];
      if (mongoose.connection.readyState === 1) {
        const filter: any = {};
        if (category) filter.category = category;
        if (vendorId) filter.sellerId = vendorId;
        products = await ProductModel.find(filter).sort({ createdAt: -1 });
      } else {
        products = inMemoryProducts;
        if (category) {
          products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }
        if (vendorId) {
          products = products.filter(p => p.sellerId === vendorId || p.vendorId === vendorId);
        }
      }
      return res.json({ success: true, count: products.length, products });
    } catch (error: any) {
      return res.status(500).json({ success: false, error: error.message });
    }
  });

  // API 3: Delete Product (for Vendor Management)
  app.delete('/api/products/:id', async (req: any, res: any) => {
    try {
      const { id } = req.params;
      if (mongoose.connection.readyState === 1) {
        await ProductModel.findByIdAndDelete(id);
      } else {
        const index = inMemoryProducts.findIndex(p => p._id === id || p.id === id);
        if (index !== -1) {
          inMemoryProducts.splice(index, 1);
        }
      }
      return res.json({ success: true, message: 'प्रोडक्ट सफलतापूर्वक हटा दिया गया!' });
    } catch (error: any) {
      return res.status(500).json({ success: false, error: error.message });
    }
  });

  // Health API
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      mongo: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
      cloudinaryConfigured: !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY)
    });
  });

  // Vite middleware for development & Static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
