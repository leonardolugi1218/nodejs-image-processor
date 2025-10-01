import { Router, Request, Response } from 'express';
import multer from 'multer';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import Joi from 'joi';

const router = Router();

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  },
});

// Validation schemas
const resizeSchema = Joi.object({
  width: Joi.number().integer().min(1).max(4000),
  height: Joi.number().integer().min(1).max(4000),
  quality: Joi.number().integer().min(1).max(100).default(80),
  format: Joi.string().valid('jpeg', 'png', 'webp').default('jpeg'),
});

const filterSchema = Joi.object({
  blur: Joi.number().min(0).max(10),
  sharpen: Joi.number().min(0).max(10),
  brightness: Joi.number().min(-1).max(1),
  contrast: Joi.number().min(-1).max(1),
  saturation: Joi.number().min(0).max(2),
  grayscale: Joi.boolean(),
  sepia: Joi.boolean(),
});

// Upload and process image
router.post('/upload', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    const { buffer, originalname, mimetype } = req.file;
    const filename = `${crypto.randomUUID()}-${originalname}`;
    const outputPath = path.join(__dirname, '../../uploads', filename);

    // Basic processing
    await sharp(buffer)
      .resize(800, 600, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 80 })
      .toFile(outputPath);

    res.json({
      success: true,
      message: 'Image uploaded and processed successfully',
      data: {
        filename,
        originalName: originalname,
        mimetype,
        size: buffer.length,
        processedPath: `/uploads/${filename}`
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing image',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Resize image
router.post('/resize', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    const { error, value } = resizeSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid parameters',
        details: error.details
      });
    }

    const { width, height, quality, format } = value;
    const { buffer, originalname } = req.file;
    const filename = `resized-${crypto.randomUUID()}.${format}`;
    const outputPath = path.join(__dirname, '../../uploads', filename);

    let sharpInstance = sharp(buffer);

    if (width || height) {
      sharpInstance = sharpInstance.resize(width, height, {
        fit: 'inside',
        withoutEnlargement: true
      });
    }

    // Apply format and quality
    switch (format) {
      case 'jpeg':
        sharpInstance = sharpInstance.jpeg({ quality });
        break;
      case 'png':
        sharpInstance = sharpInstance.png({ quality });
        break;
      case 'webp':
        sharpInstance = sharpInstance.webp({ quality });
        break;
    }

    await sharpInstance.toFile(outputPath);

    res.json({
      success: true,
      message: 'Image resized successfully',
      data: {
        filename,
        originalName: originalname,
        dimensions: { width, height },
        format,
        quality,
        outputPath: `/uploads/${filename}`
      }
    });
  } catch (error) {
    console.error('Resize error:', error);
    res.status(500).json({
      success: false,
      message: 'Error resizing image',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Convert image format
router.post('/convert', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    const { format, quality = 80 } = req.body;
    
    if (!['jpeg', 'png', 'webp'].includes(format)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid format. Supported formats: jpeg, png, webp'
      });
    }

    const { buffer, originalname } = req.file;
    const filename = `converted-${crypto.randomUUID()}.${format}`;
    const outputPath = path.join(__dirname, '../../uploads', filename);

    let sharpInstance = sharp(buffer);

    switch (format) {
      case 'jpeg':
        sharpInstance = sharpInstance.jpeg({ quality: parseInt(quality) });
        break;
      case 'png':
        sharpInstance = sharpInstance.png({ quality: parseInt(quality) });
        break;
      case 'webp':
        sharpInstance = sharpInstance.webp({ quality: parseInt(quality) });
        break;
    }

    await sharpInstance.toFile(outputPath);

    res.json({
      success: true,
      message: 'Image converted successfully',
      data: {
        filename,
        originalName: originalname,
        format,
        quality: parseInt(quality),
        outputPath: `/uploads/${filename}`
      }
    });
  } catch (error) {
    console.error('Convert error:', error);
    res.status(500).json({
      success: false,
      message: 'Error converting image',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Apply filters to image
router.post('/filter', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    const { error, value } = filterSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid filter parameters',
        details: error.details
      });
    }

    const { blur, sharpen, brightness, contrast, saturation, grayscale, sepia } = value;
    const { buffer, originalname } = req.file;
    const filename = `filtered-${crypto.randomUUID()}.jpeg`;
    const outputPath = path.join(__dirname, '../../uploads', filename);

    let sharpInstance = sharp(buffer);

    // Apply filters
    if (blur) {
      sharpInstance = sharpInstance.blur(blur);
    }
    
    if (sharpen) {
      sharpInstance = sharpInstance.sharpen(sharpen);
    }

    if (brightness || contrast || saturation) {
      sharpInstance = sharpInstance.modulate({
        brightness: brightness ? 1 + brightness : undefined,
        saturation: saturation || undefined,
      });
    }

    if (grayscale) {
      sharpInstance = sharpInstance.grayscale();
    }

    if (sepia) {
      sharpInstance = sharpInstance.tint({ r: 255, g: 240, b: 200 });
    }

    await sharpInstance.jpeg({ quality: 80 }).toFile(outputPath);

    res.json({
      success: true,
      message: 'Filters applied successfully',
      data: {
        filename,
        originalName: originalname,
        appliedFilters: value,
        outputPath: `/uploads/${filename}`
      }
    });
  } catch (error) {
    console.error('Filter error:', error);
    res.status(500).json({
      success: false,
      message: 'Error applying filters',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Get image info
router.get('/info/:filename', async (req: Request, res: Response) => {
  try {
    const { filename } = req.params;
    const imagePath = path.join(__dirname, '../../uploads', filename);

    if (!fs.existsSync(imagePath)) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }

    const metadata = await sharp(imagePath).metadata();
    const stats = fs.statSync(imagePath);

    res.json({
      success: true,
      data: {
        filename,
        format: metadata.format,
        width: metadata.width,
        height: metadata.height,
        channels: metadata.channels,
        density: metadata.density,
        hasProfile: metadata.hasProfile,
        hasAlpha: metadata.hasAlpha,
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime
      }
    });
  } catch (error) {
    console.error('Info error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting image info',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;