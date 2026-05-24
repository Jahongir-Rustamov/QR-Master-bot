/**
 * Session Management Middleware
 */

import NodeCache from 'node-cache';
import { MODES } from '../../config/constants.js';

// Session cache with 24 hour TTL
const sessionCache = new NodeCache({ stdTTL: 86400, checkperiod: 600 });

/**
 * Initialize session for user
 */
const initSession = (userId) => {
  const session = {
    userId,
    mode: MODES.IDLE,
    settings: {
      qrColor: '#000000',
      bgColor: '#FFFFFF',
      size: 512,
      errorCorrection: 'M',
    },
    stats: {
      total: 0,
      text: 0,
      image: 0,
      url: 0,
      file: 0,
    },
    createdAt: Date.now(),
    lastActivity: Date.now(),
  };
  
  sessionCache.set(userId.toString(), session);
  return session;
};

/**
 * Get session for user
 */
export const getSession = (userId) => {
  let session = sessionCache.get(userId.toString());
  
  if (!session) {
    session = initSession(userId);
  } else {
    // Update last activity
    session.lastActivity = Date.now();
    sessionCache.set(userId.toString(), session);
  }
  
  return session;
};

/**
 * Update session
 */
export const updateSession = (userId, updates) => {
  const session = getSession(userId);
  const updatedSession = { ...session, ...updates };
  sessionCache.set(userId.toString(), updatedSession);
  return updatedSession;
};

/**
 * Clear session mode
 */
export const clearMode = (userId) => {
  return updateSession(userId, { mode: MODES.IDLE });
};

/**
 * Set session mode
 */
export const setMode = (userId, mode) => {
  return updateSession(userId, { mode });
};

/**
 * Update statistics
 */
export const updateStats = (userId, type) => {
  const session = getSession(userId);
  session.stats.total += 1;
  if (session.stats[type] !== undefined) {
    session.stats[type] += 1;
  }
  sessionCache.set(userId.toString(), session);
  return session;
};

/**
 * Session middleware
 */
export const sessionMiddleware = async (ctx, next) => {
  if (!ctx.from) return next();
  
  // Attach session to context
  ctx.session = getSession(ctx.from.id);
  
  // Attach helper methods
  ctx.updateSession = (updates) => updateSession(ctx.from.id, updates);
  ctx.clearMode = () => clearMode(ctx.from.id);
  ctx.setMode = (mode) => setMode(ctx.from.id, mode);
  ctx.updateStats = (type) => updateStats(ctx.from.id, type);
  
  return next();
};

/**
 * Get all sessions (for admin)
 */
export const getAllSessions = () => {
  const keys = sessionCache.keys();
  return keys.map(key => sessionCache.get(key));
};

/**
 * Get session count
 */
export const getSessionCount = () => {
  return sessionCache.keys().length;
};

export default sessionMiddleware;
