/**
 * Cleanup Utilities
 */

import fs from 'fs/promises';
import path from 'path';
import { logger } from './logger.js';
import { config } from '../config/bot.js';

const TEMP_DIR = path.join(process.cwd(), 'temp');

/**
 * Ensure temp directory exists
 */
export const ensureTempDir = async () => {
  try {
    await fs.mkdir(TEMP_DIR, { recursive: true });
  } catch (error) {
    logger.error('Error creating temp directory:', error);
  }
};

/**
 * Clean up old files
 */
export const cleanupOldFiles = async () => {
  try {
    await ensureTempDir();
    
    const files = await fs.readdir(TEMP_DIR);
    const now = Date.now();
    let deletedCount = 0;
    
    for (const file of files) {
      const filePath = path.join(TEMP_DIR, file);
      
      try {
        const stats = await fs.stat(filePath);
        const age = now - stats.mtimeMs;
        
        // Delete files older than configured max age
        if (age > config.tempFileMaxAge) {
          await fs.unlink(filePath);
          deletedCount++;
        }
      } catch (error) {
        logger.error(`Error processing file ${file}:`, error);
      }
    }
    
    if (deletedCount > 0) {
      logger.info(`🧹 Cleaned up ${deletedCount} old files`);
    }
  } catch (error) {
    logger.error('Error during cleanup:', error);
  }
};

/**
 * Delete specific file
 */
export const deleteFile = async (filePath) => {
  try {
    await fs.unlink(filePath);
    logger.debug(`Deleted file: ${filePath}`);
  } catch (error) {
    logger.error(`Error deleting file ${filePath}:`, error);
  }
};

/**
 * Get temp file path
 */
export const getTempFilePath = (filename) => {
  return path.join(TEMP_DIR, filename);
};

export default {
  ensureTempDir,
  cleanupOldFiles,
  deleteFile,
  getTempFilePath,
};
