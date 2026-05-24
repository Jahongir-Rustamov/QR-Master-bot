/**
 * Input Validation Service
 */

import { config } from '../../config/bot.js';
import { isValidUrl, isValidHexColor } from '../../utils/helpers.js';

/**
 * Validate text input
 */
export const validateText = (text) => {
  if (!text || typeof text !== 'string') {
    return { valid: false, error: 'Text is required' };
  }
  
  if (text.length > 500) {
    return { valid: false, error: 'Text is too long (max 500 characters)' };
  }
  
  return { valid: true };
};

/**
 * Validate URL input
 */
export const validateUrl = (url) => {
  if (!url || typeof url !== 'string') {
    return { valid: false, error: 'URL is required' };
  }
  
  if (!isValidUrl(url)) {
    return { valid: false, error: 'Invalid URL format' };
  }
  
  return { valid: true };
};

/**
 * Validate image file
 */
export const validateImage = (file) => {
  if (!file) {
    return { valid: false, error: 'Image is required' };
  }
  
  if (file.file_size > config.maxFileSize) {
    return { valid: false, error: 'Image is too large' };
  }
  
  // Telegram provides mime_type for photos
  return { valid: true };
};

/**
 * Validate document file
 */
export const validateFile = (file) => {
  if (!file) {
    return { valid: false, error: 'File is required' };
  }
  
  if (file.file_size > config.maxFileSize) {
    return { valid: false, error: 'File is too large' };
  }
  
  const mimeType = file.mime_type;
  const allowedTypes = [...config.allowedImageTypes, ...config.allowedFileTypes];
  
  if (!allowedTypes.includes(mimeType)) {
    return { valid: false, error: 'File type not supported' };
  }
  
  return { valid: true };
};

/**
 * Validate QR color
 */
export const validateColor = (color) => {
  if (!color || typeof color !== 'string') {
    return { valid: false, error: 'Color is required' };
  }
  
  if (!isValidHexColor(color)) {
    return { valid: false, error: 'Invalid color format (use #RRGGBB)' };
  }
  
  return { valid: true };
};

/**
 * Validate QR size
 */
export const validateSize = (size) => {
  const sizeNum = parseInt(size);
  
  if (isNaN(sizeNum)) {
    return { valid: false, error: 'Size must be a number' };
  }
  
  if (sizeNum < config.qr.minSize || sizeNum > config.qr.maxSize) {
    return { 
      valid: false, 
      error: `Size must be between ${config.qr.minSize} and ${config.qr.maxSize}` 
    };
  }
  
  return { valid: true };
};

export default {
  validateText,
  validateUrl,
  validateImage,
  validateFile,
  validateColor,
  validateSize,
};
