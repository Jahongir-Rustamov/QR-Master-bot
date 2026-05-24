/**
 * Text to QR Handler
 */

import { MESSAGES, MODES } from '../../config/constants.js';
import { validateText } from '../services/validator.js';
import { generateQRCodeBuffer } from '../services/qrGenerator.js';
import { qrResultKeyboard } from '../keyboards/main.js';
import { mainReplyKeyboard, adminReplyKeyboard } from '../keyboards/replyKeyboard.js';
import { isAdmin } from '../middlewares/auth.js';
import { logger } from '../../utils/logger.js';
import { incrementQRCount } from '../services/statistics.js';
import { Input } from 'telegraf';

/**
 * Handle text to QR conversion
 */
export const handleTextToQR = async (ctx) => {
  try {
    const text = ctx.message.text;
    
    // Validate text
    const validation = validateText(text);
    if (!validation.valid) {
      await ctx.reply(MESSAGES.ERROR_TEXT_TOO_LONG, {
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
    const result = await generateQRCodeBuffer(text, {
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
    ctx.updateStats('text');
    incrementQRCount('text');
    
    // Clear mode
    ctx.clearMode();
    
    logger.info(`Generated text QR for user ${ctx.from.id}`);
  } catch (error) {
    logger.error('Error in text to QR handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

export default handleTextToQR;
