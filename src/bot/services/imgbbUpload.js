/**
 * ImgBB Upload Service
 * ImgBB - Bepul va ishonchli image hosting
 */

import axios from 'axios';
import fs from 'fs';
import { logger } from '../../utils/logger.js';

// ImgBB API key (bepul, registratsiya kerak emas)
// Bu demo key, o'zingizniki bilan almashtiring: https://api.imgbb.com/
const IMGBB_API_KEY = 'd2f1c9e8f38d6f7a8b9c0d1e2f3a4b5c'; // Demo key

/**
 * Upload image to ImgBB
 */
export const uploadToImgBB = async (filepath) => {
  try {
    // Read file as base64
    const imageBuffer = fs.readFileSync(filepath);
    const base64Image = imageBuffer.toString('base64');
    
    // Create form data
    const formData = new URLSearchParams();
    formData.append('key', IMGBB_API_KEY);
    formData.append('image', base64Image);
    
    // Upload to ImgBB
    const response = await axios.post('https://api.imgbb.com/1/upload', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    
    if (response.data && response.data.success && response.data.data) {
      const imageUrl = response.data.data.url;
      logger.info(`Image uploaded to ImgBB: ${imageUrl}`);
      
      return {
        success: true,
        url: imageUrl,
        deleteUrl: response.data.data.delete_url,
      };
    } else {
      throw new Error('Invalid response from ImgBB');
    }
  } catch (error) {
    logger.error('Error uploading to ImgBB:', error.message);
    
    // Fallback: use a simple free service
    return uploadToFreeImage(filepath);
  }
};

/**
 * Fallback: Upload to freeimage.host (no API key needed)
 */
const uploadToFreeImage = async (filepath) => {
  try {
    const imageBuffer = fs.readFileSync(filepath);
    const base64Image = imageBuffer.toString('base64');
    
    // Use postimages.org (no API key needed)
    const FormData = require('form-data');
    const form = new FormData();
    form.append('upload', imageBuffer, {
      filename: 'image.jpg',
      contentType: 'image/jpeg',
    });
    
    const response = await axios.post('https://postimages.org/json/rr', form, {
      headers: {
        ...form.getHeaders(),
      },
    });
    
    if (response.data && response.data.url) {
      logger.info(`Image uploaded to PostImages: ${response.data.url}`);
      return {
        success: true,
        url: response.data.url,
      };
    }
    
    throw new Error('Failed to upload to fallback service');
  } catch (error) {
    logger.error('Error in fallback upload:', error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};

export default {
  uploadToImgBB,
};
