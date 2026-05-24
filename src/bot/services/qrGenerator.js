/**
 * QR Code Generation Service
 */

import QRCode from 'qrcode';
import sharp from 'sharp';
import { logger } from '../../utils/logger.js';
import { generateFilename, getTempFilePath } from '../../utils/helpers.js';
import { ensureTempDir } from '../../utils/cleanup.js';

/**
 * Generate QR code from text
 */
export const generateQRCode = async (text, options = {}) => {
  try {
    await ensureTempDir();
    
    const {
      color = '#000000',
      bgColor = '#FFFFFF',
      size = 512,
      errorCorrectionLevel = 'M',
      margin = 2,
    } = options;
    
    const filename = generateFilename('png');
    const filepath = getTempFilePath(filename);
    
    // Generate QR code
    await QRCode.toFile(filepath, text, {
      width: size,
      margin: margin,
      color: {
        dark: color,
        light: bgColor,
      },
      errorCorrectionLevel: errorCorrectionLevel,
    });
    
    logger.info(`Generated QR code: ${filename}`);
    
    return {
      success: true,
      filepath,
      filename,
    };
  } catch (error) {
    logger.error('Error generating QR code:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Generate QR code with logo
 */
export const generateQRCodeWithLogo = async (text, logoPath, options = {}) => {
  try {
    // First generate base QR code
    const qrResult = await generateQRCode(text, options);
    
    if (!qrResult.success) {
      return qrResult;
    }
    
    const { filepath } = qrResult;
    const size = options.size || 512;
    const logoSize = Math.floor(size * 0.2); // Logo is 20% of QR size
    
    // Resize logo
    const resizedLogo = await sharp(logoPath)
      .resize(logoSize, logoSize, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 },
      })
      .toBuffer();
    
    // Composite logo onto QR code
    await sharp(filepath)
      .composite([
        {
          input: resizedLogo,
          gravity: 'center',
        },
      ])
      .toFile(filepath + '.tmp');
    
    // Replace original with composited version
    await sharp(filepath + '.tmp').toFile(filepath);
    
    logger.info('Added logo to QR code');
    
    return qrResult;
  } catch (error) {
    logger.error('Error generating QR code with logo:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Generate QR code buffer (for inline sending)
 */
export const generateQRCodeBuffer = async (text, options = {}) => {
  try {
    const {
      color = '#000000',
      bgColor = '#FFFFFF',
      size = 512,
      errorCorrectionLevel = 'M',
      margin = 2,
    } = options;
    
    const buffer = await QRCode.toBuffer(text, {
      width: size,
      margin: margin,
      color: {
        dark: color,
        light: bgColor,
      },
      errorCorrectionLevel: errorCorrectionLevel,
      type: 'png',
    });
    
    logger.info('Generated QR code buffer');
    
    return {
      success: true,
      buffer,
    };
  } catch (error) {
    logger.error('Error generating QR code buffer:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

export default {
  generateQRCode,
  generateQRCodeWithLogo,
  generateQRCodeBuffer,
};
