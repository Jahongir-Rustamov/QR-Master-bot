/**
 * URL to QR Handler
 */

import { MESSAGES, MODES } from '../../config/constants.js';
import { validateUrl } from '../services/validator.js';
import { generateQRCodeBuffer } from '../services/qrGenerator.js';
import { qrResultKeyboard } from '../keyboards/main.js';
import { logger } from '../../utils/logger.js';
import { incrementQRCount } from '../services/statistics.js';
import { Input } from 'telegraf';

/**
 * Handle URL to QR conversion
 */
export const handleUrlToQR = async (ctx) => {
  try {
    const url = ctx.message.text;
    
    // Validate URL
    const validation = validateUrl(url);
    if (!validation.valid) {
      await ctx.reply(MESSAGES.ERROR_INVALID_URL, {
        parse_mode: 'Markdown'
      });
      return;
    }
    
    // Send processing message
    const processingMsg = await ctx.reply(MESSAGES.GENERATING_QR, {
      parse_mode: 'Markdown'
    });
    
    // Get user settings
    const settings = ctx.session.settings;
    
    // Generate QR code
    const result = await generateQRCodeBuffer(url, {
      color: settings.qrColor,
      bgColor: settings.bgColor,
      size: settings.size,
      errorCorrectionLevel: settings.errorCorrection,
    });
    
    if (!result.success) {
      await ctx.telegram.editMessageText(
        ctx.chat.id,
        processingMsg.message_id,
        null,
        MESSAGES.ERROR_GENERIC,
        { parse_mode: 'Markdown' }
      );
      return;
    }
    
    // Delete processing message
    await ctx.telegram.deleteMessage(ctx.chat.id, processingMsg.message_id);
    
    // Send QR code
    await ctx.replyWithPhoto(Input.fromBuffer(result.buffer, 'qrcode.png'), {
      caption: MESSAGES.QR_READY,
      parse_mode: 'Markdown',
    });
    
    // Update statistics
    ctx.updateStats('url');
    incrementQRCount('url');
    
    // Clear mode
    ctx.clearMode();
    
    logger.info(`Generated URL QR for user ${ctx.from.id}`);
  } catch (error) {
    logger.error('Error in URL to QR handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

export default handleUrlToQR;
