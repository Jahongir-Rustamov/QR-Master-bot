/**
 * Help Handler
 */

import { MESSAGES } from '../../config/constants.js';
import { mainReplyKeyboard, adminReplyKeyboard } from '../keyboards/replyKeyboard.js';
import { isAdmin } from '../middlewares/auth.js';
import { logger } from '../../utils/logger.js';

/**
 * Handle /help command
 */
export const handleHelp = async (ctx) => {
  try {
    const userId = ctx.from?.id;
    const replyKeyboard = isAdmin(userId) ? adminReplyKeyboard() : mainReplyKeyboard();
    
    await ctx.reply(MESSAGES.HELP, {
      parse_mode: 'Markdown',
      ...replyKeyboard,
    });
  } catch (error) {
    logger.error('Error in help handler:', error);
    await ctx.reply(MESSAGES.ERROR_GENERIC, {
      parse_mode: 'Markdown'
    });
  }
};

export default handleHelp;
