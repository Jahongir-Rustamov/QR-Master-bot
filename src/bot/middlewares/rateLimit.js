/**
 * Rate Limiting Middleware
 */

import NodeCache from 'node-cache';
import { config } from '../../config/bot.js';
import { MESSAGES } from '../../config/constants.js';
import { logger } from '../../utils/logger.js';

// Rate limit cache with 1 minute TTL
const rateLimitCache = new NodeCache({ stdTTL: 60, checkperiod: 10 });

/**
 * Rate limiting middleware
 */
export const rateLimitMiddleware = async (ctx, next) => {
  if (!ctx.from) return next();
  
  const userId = ctx.from.id.toString();
  
  // Skip rate limiting for admins
  if (config.adminIds.includes(ctx.from.id)) {
    return next();
  }
  
  // Get current request count
  let requestCount = rateLimitCache.get(userId) || 0;
  
  // Check if limit exceeded
  if (requestCount >= config.maxRequestsPerMinute) {
    logger.warn(`Rate limit exceeded for user ${userId}`);
    
    try {
      await ctx.reply(MESSAGES.ERROR_RATE_LIMIT, {
        parse_mode: 'Markdown'
      });
    } catch (error) {
      logger.error('Error sending rate limit message:', error);
    }
    
    return; // Don't call next()
  }
  
  // Increment request count
  requestCount += 1;
  rateLimitCache.set(userId, requestCount);
  
  return next();
};

/**
 * Check if user is rate limited
 */
export const isRateLimited = (userId) => {
  const requestCount = rateLimitCache.get(userId.toString()) || 0;
  return requestCount >= config.maxRequestsPerMinute;
};

/**
 * Reset rate limit for user
 */
export const resetRateLimit = (userId) => {
  rateLimitCache.del(userId.toString());
};

/**
 * Get remaining requests for user
 */
export const getRemainingRequests = (userId) => {
  const requestCount = rateLimitCache.get(userId.toString()) || 0;
  return Math.max(0, config.maxRequestsPerMinute - requestCount);
};

export default rateLimitMiddleware;
