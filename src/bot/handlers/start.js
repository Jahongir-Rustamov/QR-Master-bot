/**
 * Start Command Handler
 */

import { MESSAGES } from '../../config/constants.js';
import { mainMenuKeyboard } from '../keyboards/main.js';
import { mainReplyKeyboard, adminReplyKeyboard } from '../keyboards/replyKeyboard.js';
import { logger } from '../../utils/logger.js';
import { incrementUserCount } from '../services/statistics.js';
import { isAdmin } from '../middlewares/auth.js';

/**
 * Handle /start command
 */
export const handleStart = async (ctx) => {
  try {
    const userId = ctx.from.id;
    const username = ctx.from.username || ctx.from.first_name;
    
    logger.info(`User started bot: ${username} (${userId})`);
    
    // Clear any active mode
    ctx.clearMode();
    
    // Increment user count (for new users)
    incrementUserCount();
    
    // Check if user is admin
    const userIsAdmin = isAdmin(userId);
    
    // DEBUG: Log admin check
    logger.info(`🔍 Admin check for user ${userId}: ${userIsAdmin ? 'YES ✅' : 'NO ❌'}`);
    
    // Send welcome message with ONLY reply keyboard (pastdagi doimiy keyboard)
    const keyboard = userIsAdmin ? adminReplyKeyboard() : mainReplyKeyboard();
    logger.info(`📱 Sending keyboard type: ${userIsAdmin ? 'ADMIN' : 'REGULAR'}`);
    
    await ctx.reply(MESSAGES.WELCOME, {
      parse_mode: 'Markdown',
      ...keyboard,
    });
  } catch (error) {
    logger.error('Error in start handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

export default handleStart;
