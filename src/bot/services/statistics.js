/**
 * Statistics Service
 */

import NodeCache from 'node-cache';
import { logger } from '../../utils/logger.js';

// Global statistics cache
const statsCache = new NodeCache({ stdTTL: 0 }); // Never expire

/**
 * Initialize statistics
 */
const initStats = () => {
  return {
    totalUsers: 0,
    totalQRCodes: 0,
    qrByType: {
      text: 0,
      image: 0,
      url: 0,
      file: 0,
    },
    startTime: Date.now(),
  };
};

/**
 * Get global statistics
 */
export const getGlobalStats = () => {
  let stats = statsCache.get('global');
  
  if (!stats) {
    stats = initStats();
    statsCache.set('global', stats);
  }
  
  return stats;
};

/**
 * Increment user count
 */
export const incrementUserCount = () => {
  const stats = getGlobalStats();
  stats.totalUsers += 1;
  statsCache.set('global', stats);
  logger.debug('User count incremented:', stats.totalUsers);
};

/**
 * Increment QR code count
 */
export const incrementQRCount = (type) => {
  const stats = getGlobalStats();
  stats.totalQRCodes += 1;
  
  if (stats.qrByType[type] !== undefined) {
    stats.qrByType[type] += 1;
  }
  
  statsCache.set('global', stats);
  logger.debug('QR count incremented:', type, stats.totalQRCodes);
};

/**
 * Get uptime in seconds
 */
export const getUptime = () => {
  const stats = getGlobalStats();
  return Math.floor((Date.now() - stats.startTime) / 1000);
};

/**
 * Reset statistics
 */
export const resetStats = () => {
  const stats = initStats();
  statsCache.set('global', stats);
  logger.info('Statistics reset');
  return stats;
};

export default {
  getGlobalStats,
  incrementUserCount,
  incrementQRCount,
  getUptime,
  resetStats,
};
