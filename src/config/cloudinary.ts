import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

// Setup Cloudinary safely (lazy initialization check)
const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (cloudName && apiKey && apiSecret) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret
  });
}

// Setup Cloudinary Multer Storage
let uploadMiddleware: multer.Multer;

if (cloudName && apiKey && apiSecret) {
  const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (_req, file) => {
      const isVideo = file.mimetype.startsWith('video');
      return {
        folder: isVideo ? 'products/videos' : 'products/images',
        resource_type: isVideo ? 'video' : 'image',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'mp4', 'mov', 'mkv']
      } as any;
    }
  });

  uploadMiddleware = multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
  });
} else {
  // Memory storage fallback when Cloudinary env is not set yet in dev
  const storage = multer.memoryStorage();
  uploadMiddleware = multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024 }
  });
}

export { uploadMiddleware, cloudinary };
