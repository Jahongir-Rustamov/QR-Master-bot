/**
 * Image to QR Handler - Telegram Direct Link
 */

import { MESSAGES, MODES } from '../../config/constants.js';
import { validateImage } from '../services/validator.js';
import { generateQRCodeBuffer } from '../services/qrGenerator.js';
import { qrResultKeyboard } from '../keyboards/main.js';
import { logger } from '../../utils/logger.js';
import { incrementQRCount } from '../services/statistics.js';
import { Input } from 'telegraf';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Handle image to QR conversion
 */
export const handleImageToQR = async (ctx) => {
  try {
    // Get photo file
    const photo = ctx.message.photo[ctx.message.photo.length - 1]; // Get largest photo
    
    // Validate image
    const validation = validateImage(photo);
    if (!validation.valid) {
      await ctx.reply(MESSAGES.ERROR_FILE_TOO_LARGE, {
        parse_mode: 'Markdown'
      });
      return;
    }
    
    // Send processing message
    const processingMsg = await ctx.reply(MESSAGES.GENERATING_QR, {
      parse_mode: 'Markdown'
    });
    
    // Get file info from Telegram
    const file = await ctx.telegram.getFile(photo.file_id);
    const botToken = process.env.BOT_TOKEN?.trim();
    
    // Create direct Telegram file URL
    const imageUrl = `https://api.telegram.org/file/bot${botToken}/${file.file_path}`;
    
    logger.info(`Generated Telegram file URL for image`);
    
    // Get user settings
    const settings = ctx.session.settings;
    
    // Generate QR code with the Telegram file URL
    const result = await generateQRCodeBuffer(imageUrl, {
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
      caption: MESSAGES.QR_READY + '\n\n💡 _QR kodni scan qilganda to\'g\'ridan-to\'g\'ri rasm ochiladi!_\n\n⚠️ _Eslatma: Rasm Telegram serverida saqlanadi va doimiy mavjud._',
      parse_mode: 'Markdown',
    });
    
    // Update statistics
    ctx.updateStats('image');
    incrementQRCount('image');
    
    // Clear mode
    ctx.clearMode();
    
    logger.info(`Generated image QR for user ${ctx.from.id}`);
  } catch (error) {
    logger.error('Error in image to QR handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

export default handleImageToQR;
