/**
 * Error Handling Middleware
 */

import { logger } from '../../utils/logger.js';
import { MESSAGES } from '../../config/constants.js';

/**
 * Error handling middleware
 */
export const errorMiddleware = async (ctx, next) => {
  try {
    await next();
  } catch (error) {
    logger.error('Error in bot handler:', error);
    
    // Try to send error message to user
    try {
      await ctx.reply(MESSAGES.ERROR_GENERIC, {
        parse_mode: 'Markdown'
      });
    } catch (replyError) {
      logger.error('Error sending error message:', replyError);
    }
  }
};

/**
 * Handle specific error types
 */
export const handleError = async (ctx, error, customMessage = null) => {
  logger.error('Handled error:', error);
  
  const message = customMessage || MESSAGES.ERROR_GENERIC;
  
  try {
    await ctx.reply(message, {
      parse_mode: 'Markdown'
    });
  } catch (replyError) {
    logger.error('Error sending error message:', replyError);
  }
};

export default errorMiddleware;
