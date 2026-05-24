/**
 * Bot Configuration
 */

import dotenv from 'dotenv';

// Load environment variables FIRST
dotenv.config();

export const config = {
  // Bot settings
  botToken: process.env.BOT_TOKEN?.trim() || '',
  
  // Admin settings
  adminIds: process.env.ADMIN_IDS?.split(',').map(id => parseInt(id.trim())) || [],
  
  // Rate limiting
  maxRequestsPerMinute: parseInt(process.env.MAX_REQUESTS_PER_MINUTE) || 10,
  
  // File settings
  maxFileSize: (parseInt(process.env.MAX_FILE_SIZE) || 10) * 1024 * 1024, // Convert MB to bytes
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'],
  allowedFileTypes: ['application/pdf', 'text/plain', 'application/json'],
  
  // QR Code settings
  qr: {
    defaultSize: parseInt(process.env.DEFAULT_QR_SIZE) || 512,
    maxSize: parseInt(process.env.MAX_QR_SIZE) || 2048,
    minSize: parseInt(process.env.MIN_QR_SIZE) || 128,
    defaultColor: '#000000',
    defaultBgColor: '#FFFFFF',
    errorCorrectionLevel: 'M', // L, M, Q, H
    margin: 2
  },
  
  // Server settings
  port: parseInt(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'production',
  
  // Cleanup settings
  tempFileMaxAge: 60 * 60 * 1000, // 1 hour in milliseconds
};

export default config;
