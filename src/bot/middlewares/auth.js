/**
 * Admin Authentication Middleware
 */

import { config } from '../../config/bot.js';
import { MESSAGES } from '../../config/constants.js';
import { logger } from '../../utils/logger.js';

/**
 * Check if user is admin
 */
export const isAdmin = (userId) => {
  const result = config.adminIds.includes(userId);
  console.log(`🔍 isAdmin check: userId=${userId}, adminIds=${JSON.stringify(config.adminIds)}, result=${result}`);
  return result;
};

/**
 * Admin authentication middleware
 */
export const adminMiddleware = async (ctx, next) => {
  if (!ctx.from) {
    return;
  }
  
  if (!isAdmin(ctx.from.id)) {
    logger.warn(`Unauthorized admin access attempt by user ${ctx.from.id}`);
    await ctx.reply(MESSAGES.UNAUTHORIZED, {
      parse_mode: 'Markdown'
    });
    return;
  }
  
  return next();
};

export default adminMiddleware;
