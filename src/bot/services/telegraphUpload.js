/**
 * Telegraph Upload Service
 * Telegraph - Telegram'ning bepul file hosting xizmati
 */

import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import { logger } from '../../utils/logger.js';

/**
 * Upload file to Telegraph
 * Telegraph - bu Telegram'ning rasmiy bepul file hosting xizmati
 */
export const uploadToTelegraph = async (filepath) => {
  try {
    // Create form data
    const form = new FormData();
    form.append('file', fs.createReadStream(filepath));
    
    // Upload to Telegraph
    const response = await axios.post('https://telegra.ph/upload', form, {
      headers: {
        ...form.getHeaders(),
      },
    });
    
    if (response.data && response.data[0] && response.data[0].src) {
      const imageUrl = `https://telegra.ph${response.data[0].src}`;
      logger.info(`File uploaded to Telegraph: ${imageUrl}`);
      
      return {
        success: true,
        url: imageUrl,
      };
    } else {
      throw new Error('Invalid response from Telegraph');
    }
  } catch (error) {
    logger.error('Error uploading to Telegraph:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Upload buffer to Telegraph
 */
export const uploadBufferToTelegraph = async (buffer, filename = 'file.jpg') => {
  try {
    const form = new FormData();
    form.append('file', buffer, {
      filename: filename,
      contentType: 'image/jpeg',
    });
    
    const response = await axios.post('https://telegra.ph/upload', form, {
      headers: {
        ...form.getHeaders(),
      },
    });
    
    if (response.data && response.data[0] && response.data[0].src) {
      const imageUrl = `https://telegra.ph${response.data[0].src}`;
      logger.info(`Buffer uploaded to Telegraph: ${imageUrl}`);
      
      return {
        success: true,
        url: imageUrl,
      };
    } else {
      throw new Error('Invalid response from Telegraph');
    }
  } catch (error) {
    logger.error('Error uploading buffer to Telegraph:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

export default {
  uploadToTelegraph,
  uploadBufferToTelegraph,
};
