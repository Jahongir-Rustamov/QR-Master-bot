/**
 * Settings Handler - O'zbekcha
 */

import { MESSAGES, COLORS } from '../../config/constants.js';
import { settingsKeyboard, colorKeyboard, bgColorKeyboard, sizeKeyboard } from '../keyboards/settings.js';
import { logger } from '../../utils/logger.js';

/**
 * Handle settings command
 */
export const handleSettings = async (ctx) => {
  try {
    const settings = ctx.session.settings;
    
    const settingsText = `
${MESSAGES.SETTINGS}

*Joriy Sozlamalar:*
🎨 QR Rangi: \`${settings.qrColor}\`
🖌 Fon: \`${settings.bgColor}\`
📏 O'lcham: \`${settings.size}px\`
🔧 Xatolikni tuzatish: \`${settings.errorCorrection}\`
    `;
    
    await ctx.reply(settingsText, {
      parse_mode: 'Markdown',
      ...settingsKeyboard(),
    });
  } catch (error) {
    logger.error('Error in settings handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

/**
 * Handle color selection
 */
export const handleColorSelection = async (ctx) => {
  try {
    await ctx.editMessageText(
      '🎨 *QR Kod Rangini Tanlang*\n\nQR kodingiz uchun rang tanlang:',
      {
        parse_mode: 'Markdown',
        ...colorKeyboard(),
      }
    );
  } catch (error) {
    logger.error('Error in color selection:', error);
  }
};

/**
 * Handle background color selection
 */
export const handleBgColorSelection = async (ctx) => {
  try {
    await ctx.editMessageText(
      '🖌 *Fon Rangini Tanlang*\n\nFon uchun rang tanlang:',
      {
        parse_mode: 'Markdown',
        ...bgColorKeyboard(),
      }
    );
  } catch (error) {
    logger.error('Error in bg color selection:', error);
  }
};

/**
 * Handle size selection
 */
export const handleSizeSelection = async (ctx) => {
  try {
    await ctx.editMessageText(
      '📏 *QR Kod O\'lchamini Tanlang*\n\nQR kodingiz uchun o\'lcham tanlang:',
      {
        parse_mode: 'Markdown',
        ...sizeKeyboard(),
      }
    );
  } catch (error) {
    logger.error('Error in size selection:', error);
  }
};

/**
 * Update color setting
 */
export const updateColorSetting = async (ctx, color) => {
  try {
    ctx.updateSession({
      settings: {
        ...ctx.session.settings,
        qrColor: color,
      },
    });
    
    await ctx.answerCbQuery('✅ Rang yangilandi!');
    await handleSettings(ctx);
  } catch (error) {
    logger.error('Error updating color:', error);
  }
};

/**
 * Update background color setting
 */
export const updateBgColorSetting = async (ctx, color) => {
  try {
    ctx.updateSession({
      settings: {
        ...ctx.session.settings,
        bgColor: color,
      },
    });
    
    await ctx.answerCbQuery('✅ Fon rangi yangilandi!');
    await handleSettings(ctx);
  } catch (error) {
    logger.error('Error updating bg color:', error);
  }
};

/**
 * Update size setting
 */
export const updateSizeSetting = async (ctx, size) => {
  try {
    ctx.updateSession({
      settings: {
        ...ctx.session.settings,
        size: parseInt(size),
      },
    });
    
    await ctx.answerCbQuery('✅ O\'lcham yangilandi!');
    await handleSettings(ctx);
  } catch (error) {
    logger.error('Error updating size:', error);
  }
};

/**
 * Reset settings to default
 */
export const resetSettings = async (ctx) => {
  try {
    ctx.updateSession({
      settings: {
        qrColor: '#000000',
        bgColor: '#FFFFFF',
        size: 512,
        errorCorrection: 'M',
      },
    });
    
    await ctx.answerCbQuery('✅ Sozlamalar asl holatga qaytarildi!');
    await handleSettings(ctx);
  } catch (error) {
    logger.error('Error resetting settings:', error);
  }
};

export default {
  handleSettings,
  handleColorSelection,
  handleBgColorSelection,
  handleSizeSelection,
  updateColorSetting,
  updateBgColorSetting,
  updateSizeSetting,
  resetSettings,
};
