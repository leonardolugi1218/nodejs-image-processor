# Node.js Image Processing API

A high-performance REST API service built with Node.js, Express, and TypeScript for comprehensive image processing operations. This application provides enterprise-grade image manipulation capabilities including format conversion, resizing, filtering, and optimization suitable for production environments.

## Project Overview

This API service demonstrates advanced backend development practices using Node.js and TypeScript, implementing industry-standard patterns for file handling, image processing, and API design. The system is architected for performance, scalability, and security in professional development environments.

## Core Features

- **High-Performance Image Processing**: Sharp library integration for optimized image manipulation operations
- **RESTful API Architecture**: Express.js framework with TypeScript for robust type safety
- **File Upload Management**: Multer middleware implementation for secure multipart form data handling
- **Multiple Format Support**: Comprehensive image format conversion including JPEG, PNG, WebP, and TIFF
- **Advanced Image Operations**: Resizing, cropping, rotation, filtering, and format optimization capabilities
- **Input Validation System**: Joi-based validation for file types, sizes, and processing parameters
- **Security Implementation**: Rate limiting, CORS protection, security headers, and file validation
- **Error Handling**: Comprehensive error management with detailed logging and standardized responses
- **TypeScript Integration**: Complete type safety throughout the application codebase

## Technology Stack

- **Node.js**: JavaScript runtime environment for server-side application development
- **Express.js**: Fast, unopinionated web framework for Node.js applications
- **TypeScript**: Static type checking for enhanced code reliability and developer experience
- **Sharp**: High-performance image processing library powered by libvips
- **Multer**: Node.js middleware for handling multipart/form-data file uploads
- **Joi**: Object schema validation library for input data validation
- **Helmet**: Security middleware for setting various HTTP headers
- **CORS**: Cross-Origin Resource Sharing middleware for API access control
- **Express Rate Limit**: Rate limiting middleware for API protection

## Installation and Setup

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn package manager

### Installation Steps

```bash
# Clone the repository
git clone https://github.com/leonardolugi1218/nodejs-image-processor.git
cd nodejs-image-processor

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Access Points
- API Base URL: http://localhost:3000
- Health Check: http://localhost:3000/health
- API Documentation: http://localhost:3000/api/images/upload

## API Endpoints

### Image Processing Operations

#### Image Upload and Processing
- **POST** `/api/images/upload`
  - Accepts multipart form data with image file
  - Supports JPEG, PNG, WebP, TIFF formats
  - Returns processed image with metadata

#### Image Resizing
- **POST** `/api/images/resize`
  - Dynamic image resizing with width/height parameters
  - Aspect ratio preservation options
  - Multiple fit strategies (cover, contain, fill, inside, outside)

#### Format Conversion
- **POST** `/api/images/convert`
  - Convert between supported image formats
  - Quality optimization parameters
  - Compression settings for web optimization

#### Image Filtering
- **POST** `/api/images/filter`
  - Apply various image filters and effects
  - Blur, sharpen, brightness, contrast adjustments
  - Saturation, grayscale, and sepia effects

### System Endpoints
- **GET** `/health` - API health status and system information
- **GET** `/` - API documentation and available endpoints

## Image Processing Capabilities

### Supported Formats
- **Input**: JPEG, PNG, WebP, TIFF, GIF, SVG
- **Output**: JPEG, PNG, WebP, TIFF

### Processing Operations
- **Resizing**: Width, height, aspect ratio preservation
- **Cropping**: Smart crop, focal point cropping, manual crop areas
- **Rotation**: Arbitrary angle rotation with background color options
- **Filtering**: Blur, sharpen, brightness, contrast, saturation
- **Effects**: Grayscale, sepia, negative, emboss
- **Optimization**: Compression, quality adjustment, progressive encoding

### Validation Rules
- Maximum file size: 50MB
- Supported MIME types: image/jpeg, image/png, image/webp, image/tiff
- Filename sanitization and security validation
- Processing parameter validation and sanitization

## Security Implementation

### File Security
- File type validation using MIME type checking
- File size limitations to prevent abuse
- Filename sanitization to prevent path traversal
- Temporary file cleanup after processing

### API Security
- Rate limiting to prevent API abuse
- CORS configuration for cross-origin request control
- Security headers using Helmet middleware
- Input validation for all processing parameters

### Error Handling
- Comprehensive error catching and logging
- Standardized error response format
- Security-conscious error messages
- Request logging for debugging and monitoring

## Project Structure

```
nodejs-image-processor/
├── src/
│   ├── index.ts             # Application entry point
│   ├── routes/
│   │   └── imageRoutes.ts   # Image processing endpoints
│   ├── middleware/
│   │   ├── errorHandler.ts  # Error handling middleware
│   │   └── validation.ts    # Input validation middleware
│   ├── utils/
│   │   ├── imageProcessor.ts # Image processing utilities
│   │   └── fileHandler.ts   # File handling utilities
│   └── types/
│       └── index.ts         # TypeScript type definitions
├── uploads/                 # Temporary file storage
├── dist/                    # Compiled JavaScript output
├── package.json             # Project dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── .env.example            # Environment configuration template
```

## Configuration

### Environment Variables
```env
PORT=3000
NODE_ENV=production
MAX_FILE_SIZE=52428800
UPLOAD_PATH=./uploads
LOG_LEVEL=info
```

### TypeScript Configuration
- Strict type checking enabled
- ES2020 target for modern JavaScript features
- Source map generation for debugging
- Automatic type declaration generation

## Testing

```bash
# Run test suite
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## Performance Optimization

### Image Processing
- Sharp library optimization for memory efficiency
- Streaming processing for large files
- Async/await pattern for non-blocking operations
- Memory management and garbage collection optimization

### API Performance
- Compression middleware for response optimization
- Efficient error handling to prevent memory leaks
- Request logging with performance metrics
- Connection pooling for database operations

## Production Deployment

### Docker Configuration
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### Environment Setup
- Production environment configuration
- Load balancing considerations
- File storage optimization for cloud deployment
- Monitoring and logging integration

## Monitoring and Logging

- Structured logging with configurable levels
- Request/response logging for debugging
- Error tracking and notification integration
- Performance metrics collection
- Health check endpoints for system monitoring

## Contributing

Development workflow follows professional standards:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-feature`)
3. Implement changes with comprehensive tests
4. Commit changes (`git commit -m 'Add new feature'`)
5. Push to branch (`git push origin feature/new-feature`)
6. Create Pull Request with detailed description

## License

This project is licensed under the MIT License. See LICENSE file for complete terms.

## Author

**Leonardo Luigi**
- GitHub: [@leonardolugi1218](https://github.com/leonardolugi1218)
- Email: Contact through GitHub profile

## Technical Documentation

This application demonstrates expertise in Node.js backend development, image processing, and API design patterns. The codebase emphasizes performance, security, and maintainability suitable for enterprise-level applications and can serve as a foundation for image processing microservices.