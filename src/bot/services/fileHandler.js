/**
 * File Handling Service
 */

import axios from 'axios';
import fs from 'fs/promises';
import dotenv from 'dotenv';
import { logger } from '../../utils/logger.js';
import { generateFilename, getTempFilePath } from '../../utils/helpers.js';
import { ensureTempDir } from '../../utils/cleanup.js';

// Load environment variables
dotenv.config();

/**
 * Download file from Telegram
 */
export const downloadTelegramFile = async (telegram, fileId) => {
  try {
    await ensureTempDir();
    
    // Get file info from Telegram
    const file = await telegram.getFile(fileId);
    
    // Get bot token from environment
    const botToken = process.env.BOT_TOKEN?.trim();
    
    if (!botToken) {
      throw new Error('BOT_TOKEN not found in environment');
    }
    
    const fileUrl = `https://api.telegram.org/file/bot${botToken}/${file.file_path}`;
    
    logger.info(`Downloading file from: ${fileUrl.substring(0, 50)}...`);
    
    // Generate filename
    const extension = file.file_path.split('.').pop() || 'bin';
    const filename = generateFilename(extension);
    const filepath = getTempFilePath(filename);
    
    // Download file
    const response = await axios({
      method: 'GET',
      url: fileUrl,
      responseType: 'arraybuffer',
    });
    
    // Save file
    await fs.writeFile(filepath, response.data);
    
    logger.info(`Downloaded file: ${filename}`);
    
    return {
      success: true,
      filepath,
      filename,
      size: response.data.length,
    };
  } catch (error) {
    logger.error('Error downloading file:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Upload file and get public URL
 * Note: In production, you would upload to a cloud storage service
 * For this example, we'll use a placeholder
 */
export const uploadFile = async (filepath) => {
  try {
    // In production, upload to S3, Cloudinary, or similar service
    // For now, return a placeholder URL
    const filename = filepath.split('/').pop();
    
    // This is a placeholder - in production, implement actual file upload
    const publicUrl = `https://your-domain.com/files/${filename}`;
    
    logger.info(`File would be uploaded to: ${publicUrl}`);
    
    return {
      success: true,
      url: publicUrl,
    };
  } catch (error) {
    logger.error('Error uploading file:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Get file extension from mime type
 */
export const getExtensionFromMimeType = (mimeType) => {
  const mimeMap = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'application/pdf': 'pdf',
    'text/plain': 'txt',
    'application/json': 'json',
  };
  
  return mimeMap[mimeType] || 'bin';
};

export default {
  downloadTelegramFile,
  uploadFile,
  getExtensionFromMimeType,
};
