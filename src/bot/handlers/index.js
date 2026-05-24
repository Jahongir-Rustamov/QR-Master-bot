/**
 * Bot Handlers Setup
 */

import { handleStart } from './start.js';
import { handleHelp } from './help.js';
import { handleTextToQR } from './text.js';
import { handleImageToQR } from './image.js';
import { handleUrlToQR } from './url.js';
import { handleFileToQR } from './file.js';
import {
  handleSettings,
  handleColorSelection,
  handleBgColorSelection,
  handleSizeSelection,
  updateColorSetting,
  updateBgColorSetting,
  updateSizeSetting,
  resetSettings,
} from './settings.js';
import {
  handleAdminPanel,
  handleUsersList,
  handleBroadcast,
  handleBroadcastMessage,
  handleMyStats,
  handleAdminUsersCallback,
  handleAdminBroadcastCallback,
  handleAdminPanelCallback,
} from './admin.js';
import { MESSAGES, MODES, BUTTON_LABELS, COLORS } from '../../config/constants.js';
import { mainMenuKeyboard, cancelKeyboard } from '../keyboards/main.js';
import { mainReplyKeyboard, adminReplyKeyboard } from '../keyboards/replyKeyboard.js';
import { adminMiddleware } from '../middlewares/auth.js';
import { isAdmin } from '../middlewares/auth.js';
import { logger } from '../../utils/logger.js';

/**
 * Setup all bot handlers
 */
export const setupBot = (bot) => {
  // Command handlers
  bot.command('start', handleStart);
  bot.command('help', handleHelp);
  bot.command('settings', handleSettings);
  bot.command('cancel', handleCancel);
  bot.command('stats', handleUserStats);
  bot.command('admin', handleAdminPanel); // Hamma uchun
  
  // Admin commands (faqat admin)
  bot.command('users', handleUsersList);
  bot.command('broadcast', handleBroadcast);
  
  // Callback query handlers
  bot.action('mode_text', handleModeText);
  bot.action('mode_image', handleModeImage);
  bot.action('mode_url', handleModeUrl);
  bot.action('mode_file', handleModeFile);
  bot.action('help', handleHelp);
  bot.action('settings', handleSettings);
  bot.action('back_to_main', handleBackToMain);
  bot.action('cancel', handleCancel);
  bot.action('generate_another', handleGenerateAnother);
  
  // Admin panel callbacks
  bot.action('admin_panel', handleAdminPanelCallback);
  bot.action('my_stats', handleMyStats);
  bot.action('admin_users', handleAdminUsersCallback);
  bot.action('admin_broadcast', handleAdminBroadcastCallback);
  
  // Settings callbacks
  bot.action('settings_color', handleColorSelection);
  bot.action('settings_bgcolor', handleBgColorSelection);
  bot.action('settings_size', handleSizeSelection);
  bot.action('settings_reset', resetSettings);
  
  // Color callbacks
  bot.action('color_black', (ctx) => updateColorSetting(ctx, COLORS.BLACK));
  bot.action('color_red', (ctx) => updateColorSetting(ctx, COLORS.RED));
  bot.action('color_blue', (ctx) => updateColorSetting(ctx, COLORS.BLUE));
  bot.action('color_green', (ctx) => updateColorSetting(ctx, COLORS.GREEN));
  bot.action('color_purple', (ctx) => updateColorSetting(ctx, COLORS.PURPLE));
  bot.action('color_orange', (ctx) => updateColorSetting(ctx, COLORS.ORANGE));
  
  // Background color callbacks
  bot.action('bgcolor_white', (ctx) => updateBgColorSetting(ctx, COLORS.WHITE));
  bot.action('bgcolor_yellow', (ctx) => updateBgColorSetting(ctx, '#FFFF00'));
  bot.action('bgcolor_pink', (ctx) => updateBgColorSetting(ctx, COLORS.PINK));
  bot.action('bgcolor_lightblue', (ctx) => updateBgColorSetting(ctx, '#ADD8E6'));
  
  // Size callbacks
  bot.action('size_256', (ctx) => updateSizeSetting(ctx, 256));
  bot.action('size_512', (ctx) => updateSizeSetting(ctx, 512));
  bot.action('size_1024', (ctx) => updateSizeSetting(ctx, 1024));
  bot.action('size_2048', (ctx) => updateSizeSetting(ctx, 2048));
  
  // Message handlers based on mode
  bot.on('text', handleTextMessage);
  bot.on('photo', handlePhotoMessage);
  bot.on('document', handleDocumentMessage);
  bot.on('video', handleVideoMessage);
  bot.on('animation', handleAnimationMessage);
  bot.on('audio', handleAudioMessage);
  bot.on('voice', handleVoiceMessage);
  
  logger.info('✅ All bot handlers registered');
};

/**
 * Handle mode selection - Text
 */
const handleModeText = async (ctx) => {
  try {
    ctx.setMode(MODES.TEXT);
    
    // Answer callback query if it's from inline button
    if (ctx.callbackQuery) {
      await ctx.answerCbQuery();
    }
    
    // Get reply keyboard based on user role
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(MESSAGES.SEND_TEXT, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in mode text handler:', error);
  }
};

/**
 * Handle mode selection - Image
 */
const handleModeImage = async (ctx) => {
  try {
    ctx.setMode(MODES.IMAGE);
    
    if (ctx.callbackQuery) {
      await ctx.answerCbQuery();
    }
    
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(MESSAGES.SEND_IMAGE, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in mode image handler:', error);
  }
};

/**
 * Handle mode selection - URL
 */
const handleModeUrl = async (ctx) => {
  try {
    ctx.setMode(MODES.URL);
    
    if (ctx.callbackQuery) {
      await ctx.answerCbQuery();
    }
    
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(MESSAGES.SEND_URL, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in mode url handler:', error);
  }
};

/**
 * Handle mode selection - File
 */
const handleModeFile = async (ctx) => {
  try {
    ctx.setMode(MODES.FILE);
    
    if (ctx.callbackQuery) {
      await ctx.answerCbQuery();
    }
    
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(MESSAGES.SEND_FILE, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in mode file handler:', error);
  }
};

/**
 * Handle cancel
 */
const handleCancel = async (ctx) => {
  try {
    ctx.clearMode();
    
    if (ctx.callbackQuery) {
      await ctx.answerCbQuery();
    }
    
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(MESSAGES.CANCELLED, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in cancel handler:', error);
  }
};

/**
 * Handle back to main menu
 */
const handleBackToMain = async (ctx) => {
  try {
    ctx.clearMode();
    await ctx.answerCbQuery();
    
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(MESSAGES.SELECT_MODE, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in back to main handler:', error);
  }
};

/**
 * Handle generate another
 */
const handleGenerateAnother = async (ctx) => {
  try {
    await ctx.answerCbQuery();
    
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(MESSAGES.SELECT_MODE, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in generate another handler:', error);
  }
};

/**
 * Handle user statistics
 */
const handleUserStats = async (ctx) => {
  try {
    const stats = ctx.session.stats;
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    const statsText = MESSAGES.YOUR_STATS
      .replace('{total}', stats.total)
      .replace('{text}', stats.text)
      .replace('{image}', stats.image)
      .replace('{url}', stats.url)
      .replace('{file}', stats.file);
    
    await ctx.reply(statsText, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in user stats handler:', error);
  }
};

/**
 * Handle text messages based on mode
 */
const handleTextMessage = async (ctx) => {
  const text = ctx.message.text;
  const mode = ctx.session.mode;
  const userId = ctx.from?.id;
  const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
  
  // Handle reply keyboard button presses (pastdagi doimiy tugmalar)
  if (text === '📝 Matn → QR' || text === BUTTON_LABELS.TEXT_TO_QR) {
    return handleModeText(ctx);
  }
  
  if (text === '🖼 Rasm → QR' || text === BUTTON_LABELS.IMAGE_TO_QR) {
    return handleModeImage(ctx);
  }
  
  if (text === '🌐 Havola → QR' || text === BUTTON_LABELS.URL_TO_QR) {
    return handleModeUrl(ctx);
  }
  
  if (text === '📄 Fayl → QR' || text === BUTTON_LABELS.FILE_TO_QR) {
    return handleModeFile(ctx);
  }
  
  if (text === '⚙️ Sozlamalar' || text === BUTTON_LABELS.SETTINGS) {
    return handleSettings(ctx);
  }
  
  if (text === 'ℹ️ Yordam' || text === BUTTON_LABELS.HELP) {
    return handleHelp(ctx);
  }
  
  if (text === '📊 Statistika') {
    // Faqat admin uchun - umumiy statistika
    if (isAdmin(userId)) {
      return handleAdminPanel(ctx);
    } else {
      await ctx.reply(MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      });
      return;
    }
  }
  
  if (text === '📢 Reklama Yuborish' || text === '📢 Reklama') {
    // Faqat admin uchun
    if (isAdmin(userId)) {
      return handleBroadcast(ctx);
    } else {
      await ctx.reply(MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      });
      return;
    }
  }
  
  if (text === '👥 Foydalanuvchilar') {
    // Faqat admin uchun
    if (isAdmin(userId)) {
      return handleUsersList(ctx);
    } else {
      await ctx.reply(MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      });
      return;
    }
  }
  
  if (text === '👨‍💼 Admin Panel') {
    return handleAdminPanel(ctx);
  }
  
  // Handle broadcast mode
  if (mode === MODES.BROADCAST) {
    return handleBroadcastMessage(ctx);
  }
  
  // Handle text to QR mode
  if (mode === MODES.TEXT) {
    return handleTextToQR(ctx);
  }
  
  // Handle URL to QR mode
  if (mode === MODES.URL) {
    return handleUrlToQR(ctx);
  }
  
  // No mode selected - show warning
  if (mode === MODES.IDLE || !mode) {
    await ctx.reply(
      '⚠️ *Iltimos, avval menyudan funksiyani tanlang!*\n\n' +
      'Quyidagi tugmalardan birini bosing:\n' +
      '📝 Matn → QR\n' +
      '🖼 Rasm → QR\n' +
      '🌐 Havola → QR\n' +
      '📄 Fayl → QR\n\n' +
      'Yoki /start buyrug\'ini yuboring.',
      {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      }
    );
    return;
  }
  
  // Wrong mode - user sent text but not in text/url mode
  if (mode === MODES.IMAGE) {
    await ctx.reply(MESSAGES.WRONG_MODE_IMAGE, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } else if (mode === MODES.FILE) {
    await ctx.reply(MESSAGES.WRONG_MODE_FILE, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  }
};

/**
 * Handle photo messages based on mode
 */
const handlePhotoMessage = async (ctx) => {
  const mode = ctx.session.mode;
  const userId = ctx.from?.id;
  const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
  
  // Handle broadcast mode (admin sending photo as broadcast)
  if (mode === MODES.BROADCAST) {
    return handleBroadcastMessage(ctx);
  }
  
  // Handle image to QR mode
  if (mode === MODES.IMAGE) {
    return handleImageToQR(ctx);
  }
  
  // No mode selected - show warning
  if (mode === MODES.IDLE || !mode) {
    await ctx.reply(
      '⚠️ *Iltimos, avval "🖼 Rasm → QR" tugmasini bosing!*\n\n' +
      'Keyin rasmingizni yuboring.',
      {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      }
    );
    return;
  }
  
  // Wrong mode
  if (mode === MODES.TEXT) {
    await ctx.reply(MESSAGES.WRONG_MODE_TEXT, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } else if (mode === MODES.URL) {
    await ctx.reply(MESSAGES.WRONG_MODE_URL, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } else if (mode === MODES.FILE) {
    await ctx.reply(MESSAGES.WRONG_MODE_FILE, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  }
};

/**
 * Handle document messages based on mode
 */
const handleDocumentMessage = async (ctx) => {
  const mode = ctx.session.mode;
  const userId = ctx.from?.id;
  const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
  
  // Handle broadcast mode (admin sending document as broadcast)
  if (mode === MODES.BROADCAST) {
    return handleBroadcastMessage(ctx);
  }
  
  // Handle file to QR mode
  if (mode === MODES.FILE) {
    return handleFileToQR(ctx);
  }
  
  // No mode selected - show warning
  if (mode === MODES.IDLE || !mode) {
    await ctx.reply(
      '⚠️ *Iltimos, avval "📄 Fayl → QR" tugmasini bosing!*\n\n' +
      'Keyin faylingizni yuboring.',
      {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      }
    );
    return;
  }
  
  // Wrong mode
  if (mode === MODES.TEXT) {
    await ctx.reply(MESSAGES.WRONG_MODE_TEXT, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } else if (mode === MODES.URL) {
    await ctx.reply(MESSAGES.WRONG_MODE_URL, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } else if (mode === MODES.IMAGE) {
    await ctx.reply(MESSAGES.WRONG_MODE_IMAGE, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  }
};

/**
 * Handle video messages (for broadcast)
 */
const handleVideoMessage = async (ctx) => {
  const mode = ctx.session.mode;
  
  // Handle broadcast mode
  if (mode === MODES.BROADCAST) {
    return handleBroadcastMessage(ctx);
  }
  
  // Not in broadcast mode
  await ctx.reply('⚠️ Video faqat reklama yuborishda ishlatiladi.', {
    parse_mode: 'Markdown'
  });
};

/**
 * Handle animation messages (for broadcast)
 */
const handleAnimationMessage = async (ctx) => {
  const mode = ctx.session.mode;
  
  // Handle broadcast mode
  if (mode === MODES.BROADCAST) {
    return handleBroadcastMessage(ctx);
  }
  
  // Not in broadcast mode
  await ctx.reply('⚠️ GIF faqat reklama yuborishda ishlatiladi.', {
    parse_mode: 'Markdown'
  });
};

/**
 * Handle audio messages (for broadcast)
 */
const handleAudioMessage = async (ctx) => {
  const mode = ctx.session.mode;
  
  // Handle broadcast mode
  if (mode === MODES.BROADCAST) {
    return handleBroadcastMessage(ctx);
  }
  
  // Not in broadcast mode
  await ctx.reply('⚠️ Audio faqat reklama yuborishda ishlatiladi.', {
    parse_mode: 'Markdown'
  });
};

/**
 * Handle voice messages (for broadcast)
 */
const handleVoiceMessage = async (ctx) => {
  const mode = ctx.session.mode;
  
  // Handle broadcast mode
  if (mode === MODES.BROADCAST) {
    return handleBroadcastMessage(ctx);
  }
  
  // Not in broadcast mode
  await ctx.reply('⚠️ Ovoz xabari faqat reklama yuborishda ishlatiladi.', {
    parse_mode: 'Markdown'
  });
};

export default setupBot;
