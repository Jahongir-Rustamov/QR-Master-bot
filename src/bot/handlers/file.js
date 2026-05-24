/**
 * File to QR Handler - Telegram Direct Link
 */

import { MESSAGES, MODES } from '../../config/constants.js';
import { validateFile } from '../services/validator.js';
import { generateQRCodeBuffer } from '../services/qrGenerator.js';
import { qrResultKeyboard } from '../keyboards/main.js';
import { logger } from '../../utils/logger.js';
import { incrementQRCount } from '../services/statistics.js';
import { Input } from 'telegraf';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Handle file to QR conversion
 */
export const handleFileToQR = async (ctx) => {
  try {
    const document = ctx.message.document;
    
    // Validate file
    const validation = validateFile(document);
    if (!validation.valid) {
      if (validation.error.includes('too large')) {
        await ctx.reply(MESSAGES.ERROR_FILE_TOO_LARGE, {
          parse_mode: 'Markdown'
        });
      } else {
        await ctx.reply(MESSAGES.ERROR_INVALID_FILE_TYPE, {
          parse_mode: 'Markdown'
        });
      }
      return;
    }
    
    // Send processing message
    const processingMsg = await ctx.reply(MESSAGES.GENERATING_QR, {
      parse_mode: 'Markdown'
    });
    
    // Get file info from Telegram
    const file = await ctx.telegram.getFile(document.file_id);
    const botToken = process.env.BOT_TOKEN?.trim();
    const fileName = document.file_name || 'file';
    
    // Create direct Telegram file URL
    const fileUrl = `https://api.telegram.org/file/bot${botToken}/${file.file_path}`;
    
    logger.info(`Generated Telegram file URL for document`);
    
    // Get user settings
    const settings = ctx.session.settings;
    
    // Generate QR code with the Telegram file URL
    const result = await generateQRCodeBuffer(fileUrl, {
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
      caption: MESSAGES.QR_READY + `\n\n📄 Fayl: ${fileName}\n\n💡 _QR kodni scan qilganda to'g'ridan-to'g'ri fayl ochiladi!_\n\n⚠️ _Eslatma: Fayl Telegram serverida saqlanadi va doimiy mavjud._`,
      parse_mode: 'Markdown',
    });
    
    // Update statistics
    ctx.updateStats('file');
    incrementQRCount('file');
    
    // Clear mode
    ctx.clearMode();
    
    logger.info(`Generated file QR for user ${ctx.from.id}`);
  } catch (error) {
    logger.error('Error in file to QR handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

export default handleFileToQR;
