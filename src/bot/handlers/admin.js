/**
 * Admin Handlers - O'zbekcha
 */

import { MESSAGES, MODES } from '../../config/constants.js';
import { getGlobalStats, getUptime } from '../services/statistics.js';
import { getSessionCount, getAllSessions } from '../middlewares/session.js';
import { formatUptime } from '../../utils/helpers.js';
import { logger } from '../../utils/logger.js';
import { isAdmin } from '../middlewares/auth.js';
import { mainReplyKeyboard, adminReplyKeyboard } from '../keyboards/replyKeyboard.js';
import { Markup } from 'telegraf';

/**
 * Handle /admin command - Hamma uchun, lekin admin ko'proq ko'radi
 */
export const handleAdminPanel = async (ctx) => {
  try {
    const stats = getGlobalStats();
    const uptime = getUptime();
    const userCount = getSessionCount();
    const userId = ctx.from.id;
    const isUserAdmin = isAdmin(userId);
    
    let panelText = `
📊 *Bot Statistikasi*

👥 *Foydalanuvchilar:*
Jami: ${userCount} ta

📱 *QR Kodlar:*
Jami: ${stats.totalQRCodes} ta

📈 *QR Kodlar Turi Bo'yicha:*
📝 Matn: ${stats.qrByType.text}
🖼 Rasm: ${stats.qrByType.image}
🌐 Havola: ${stats.qrByType.url}
📄 Fayl: ${stats.qrByType.file}

⏱ *Ishlash Vaqti:*
${formatUptime(uptime)}
`;

    // Admin uchun qo'shimcha ma'lumot
    if (isUserAdmin) {
      panelText += `\n👨‍💼 *Admin Buyruqlari:*\n`;
      panelText += `• 📢 Reklama - Hammaga xabar yuborish\n`;
      panelText += `• /users - Foydalanuvchilar ro'yxati\n`;
    }
    
    const replyKeyboard = isUserAdmin ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(panelText, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in admin panel handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

/**
 * Handle /users command (faqat admin)
 */
export const handleUsersList = async (ctx) => {
  try {
    // Check if admin
    if (!isAdmin(ctx.from.id)) {
      const userId = ctx.from?.id;
      const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
      
      await ctx.reply(MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      });
      return;
    }
    
    const sessions = getAllSessions();
    const userCount = sessions.length;
    
    let usersText = `👥 *Foydalanuvchilar Ro'yxati*\n\n`;
    usersText += `📊 *Jami: ${userCount} ta foydalanuvchi*\n\n`;
    
    if (userCount === 0) {
      usersText += 'Hali foydalanuvchilar yo\'q.';
    } else {
      usersText += '*Oxirgi 20 ta foydalanuvchi:*\n\n';
      sessions.slice(0, 20).forEach((session, index) => {
        usersText += `${index + 1}. 👤 ID: \`${session.userId}\`\n`;
        usersText += `   📊 QR kodlar: ${session.stats.total} ta\n`;
        usersText += `   📝 Matn: ${session.stats.text} | 🖼 Rasm: ${session.stats.image}\n`;
        usersText += `   🌐 URL: ${session.stats.url} | 📄 Fayl: ${session.stats.file}\n`;
        usersText += `   📅 Oxirgi faollik: ${new Date(session.lastActivity).toLocaleDateString('uz-UZ')}\n\n`;
      });
      
      if (userCount > 20) {
        usersText += `_...va yana ${userCount - 20} ta foydalanuvchi_`;
      }
    }
    
    await ctx.reply(usersText, {
      parse_mode: 'Markdown',
      ...adminReplyKeyboard(),
    });
  } catch (error) {
    logger.error('Error in users list handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

/**
 * Handle /broadcast command (faqat admin)
 */
export const handleBroadcast = async (ctx) => {
  try {
    // Check if admin
    if (!isAdmin(ctx.from.id)) {
      const replyKeyboard = isAdmin(ctx.from?.id) ? adminReplyKeyboard() : mainReplyKeyboard();
      await ctx.reply(MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      });
      return;
    }
    
    // Set broadcast mode
    ctx.setMode(MODES.BROADCAST);
    
    await ctx.reply(MESSAGES.BROADCAST_PROMPT, {
      parse_mode: 'Markdown',
      ...adminReplyKeyboard(),
    });
  } catch (error) {
    logger.error('Error in broadcast handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

/**
 * Handle broadcast message (faqat admin)
 */
export const handleBroadcastMessage = async (ctx) => {
  try {
    // Check if admin
    if (!isAdmin(ctx.from.id)) {
      const replyKeyboard = isAdmin(ctx.from?.id) ? adminReplyKeyboard() : mainReplyKeyboard();
      await ctx.reply(MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown',
        ...replyKeyboard,
      });
      return;
    }
    
    const sessions = getAllSessions();
    
    let successCount = 0;
    let failCount = 0;
    
    // Send status message
    const statusMsg = await ctx.reply('📤 *Reklama yuborilmoqda...*\n\n⏳ Iltimos kuting...', {
      parse_mode: 'Markdown'
    });
    
    // Determine message type
    const messageType = ctx.message.photo ? 'photo' 
                      : ctx.message.video ? 'video'
                      : ctx.message.document ? 'document'
                      : ctx.message.animation ? 'animation'
                      : ctx.message.audio ? 'audio'
                      : ctx.message.voice ? 'voice'
                      : 'text';
    
    // Send message to all users
    for (const session of sessions) {
      try {
        if (messageType === 'photo') {
          // Send photo
          const photo = ctx.message.photo[ctx.message.photo.length - 1];
          await ctx.telegram.sendPhoto(session.userId, photo.file_id, {
            caption: ctx.message.caption || '',
            parse_mode: ctx.message.caption ? 'Markdown' : undefined
          }).catch(() => {
            // Retry without Markdown if fails
            return ctx.telegram.sendPhoto(session.userId, photo.file_id, {
              caption: ctx.message.caption || ''
            });
          });
        } else if (messageType === 'video') {
          // Send video
          await ctx.telegram.sendVideo(session.userId, ctx.message.video.file_id, {
            caption: ctx.message.caption || '',
            parse_mode: ctx.message.caption ? 'Markdown' : undefined
          }).catch(() => {
            return ctx.telegram.sendVideo(session.userId, ctx.message.video.file_id, {
              caption: ctx.message.caption || ''
            });
          });
        } else if (messageType === 'document') {
          // Send document
          await ctx.telegram.sendDocument(session.userId, ctx.message.document.file_id, {
            caption: ctx.message.caption || '',
            parse_mode: ctx.message.caption ? 'Markdown' : undefined
          }).catch(() => {
            return ctx.telegram.sendDocument(session.userId, ctx.message.document.file_id, {
              caption: ctx.message.caption || ''
            });
          });
        } else if (messageType === 'animation') {
          // Send GIF/animation
          await ctx.telegram.sendAnimation(session.userId, ctx.message.animation.file_id, {
            caption: ctx.message.caption || '',
            parse_mode: ctx.message.caption ? 'Markdown' : undefined
          }).catch(() => {
            return ctx.telegram.sendAnimation(session.userId, ctx.message.animation.file_id, {
              caption: ctx.message.caption || ''
            });
          });
        } else if (messageType === 'audio') {
          // Send audio
          await ctx.telegram.sendAudio(session.userId, ctx.message.audio.file_id, {
            caption: ctx.message.caption || '',
            parse_mode: ctx.message.caption ? 'Markdown' : undefined
          }).catch(() => {
            return ctx.telegram.sendAudio(session.userId, ctx.message.audio.file_id, {
              caption: ctx.message.caption || ''
            });
          });
        } else if (messageType === 'voice') {
          // Send voice
          await ctx.telegram.sendVoice(session.userId, ctx.message.voice.file_id, {
            caption: ctx.message.caption || '',
            parse_mode: ctx.message.caption ? 'Markdown' : undefined
          }).catch(() => {
            return ctx.telegram.sendVoice(session.userId, ctx.message.voice.file_id, {
              caption: ctx.message.caption || ''
            });
          });
        } else {
          // Send text
          const message = ctx.message.text;
          try {
            await ctx.telegram.sendMessage(session.userId, message, {
              parse_mode: 'Markdown'
            });
          } catch (markdownError) {
            // If Markdown fails, send as plain text
            await ctx.telegram.sendMessage(session.userId, message);
          }
        }
        
        successCount++;
        
        // Update progress every 10 users
        if (successCount % 10 === 0) {
          try {
            await ctx.telegram.editMessageText(
              ctx.chat.id,
              statusMsg.message_id,
              null,
              `📤 *Reklama yuborilmoqda...*\n\n✅ Yuborildi: ${successCount}\n❌ Xato: ${failCount}\n⏳ Jami: ${sessions.length}`,
              { parse_mode: 'Markdown' }
            );
          } catch (e) {
            // Ignore edit errors
          }
        }
      } catch (error) {
        failCount++;
        logger.error(`Failed to send broadcast to user ${session.userId}:`, error);
      }
    }
    
    // Update final status message
    await ctx.telegram.editMessageText(
      ctx.chat.id,
      statusMsg.message_id,
      null,
      `✅ *Reklama Yuborildi!*\n\n` +
      `📊 *Natijalar:*\n` +
      `✅ Muvaffaqiyatli: ${successCount} ta\n` +
      `❌ Xato: ${failCount} ta\n` +
      `📱 Jami foydalanuvchilar: ${sessions.length}\n\n` +
      `📦 *Turi:* ${messageType === 'photo' ? '🖼 Rasm' : messageType === 'video' ? '🎥 Video' : messageType === 'document' ? '📄 Hujjat' : messageType === 'animation' ? '🎬 GIF' : messageType === 'audio' ? '🎵 Audio' : messageType === 'voice' ? '🎤 Ovoz' : '📝 Matn'}`,
      { parse_mode: 'Markdown' }
    );
    
    // Clear broadcast mode
    ctx.clearMode();
    
    logger.info(`Broadcast (${messageType}) sent to ${successCount} users by admin ${ctx.from.id}`);
  } catch (error) {
    logger.error('Error in broadcast message handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

/**
 * Handle my stats callback
 */
export const handleMyStats = async (ctx) => {
  try {
    await ctx.answerCbQuery();
    
    const stats = ctx.session.stats;
    
    const statsText = MESSAGES.YOUR_STATS
      .replace('{total}', stats.total)
      .replace('{text}', stats.text)
      .replace('{image}', stats.image)
      .replace('{url}', stats.url)
      .replace('{file}', stats.file);
    
    await ctx.editMessageText(statsText, {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('◀️ Orqaga', 'admin_panel')],
      ]),
    });
  } catch (error) {
    logger.error('Error in my stats handler:', error);
  }
};

/**
 * Handle admin users callback (faqat admin)
 */
export const handleAdminUsersCallback = async (ctx) => {
  try {
    await ctx.answerCbQuery();
    
    // Check if admin
    if (!isAdmin(ctx.from.id)) {
      await ctx.reply(MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown'
      });
      return;
    }
    
    await handleUsersList(ctx);
  } catch (error) {
    logger.error('Error in admin users callback:', error);
  }
};

/**
 * Handle admin broadcast callback (faqat admin)
 */
export const handleAdminBroadcastCallback = async (ctx) => {
  try {
    await ctx.answerCbQuery();
    
    // Check if admin
    if (!isAdmin(ctx.from.id)) {
      await ctx.reply(MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown'
      });
      return;
    }
    
    await handleBroadcast(ctx);
  } catch (error) {
    logger.error('Error in admin broadcast callback:', error);
  }
};

/**
 * Handle admin panel callback
 */
export const handleAdminPanelCallback = async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await handleAdminPanel(ctx);
  } catch (error) {
    logger.error('Error in admin panel callback:', error);
  }
};

export default {
  handleAdminPanel,
  handleUsersList,
  handleBroadcast,
  handleBroadcastMessage,
  handleMyStats,
  handleAdminUsersCallback,
  handleAdminBroadcastCallback,
  handleAdminPanelCallback,
};
