/**
 * QR Master Bot - Main Entry Point
 * Professional Telegram QR Code Generator Bot
 */

import { Telegraf } from 'telegraf';
import dotenv from 'dotenv';
import express from 'express';
import { setupBot } from './bot/handlers/index.js';
import { errorMiddleware } from './bot/middlewares/error.js';
import { sessionMiddleware } from './bot/middlewares/session.js';
import { rateLimitMiddleware } from './bot/middlewares/rateLimit.js';
import { logger } from './utils/logger.js';
import { cleanupOldFiles } from './utils/cleanup.js';
import { config } from './config/bot.js';

// Load environment variables
dotenv.config();

// Validate required environment variables
if (!process.env.BOT_TOKEN) {
  logger.error('❌ BOT_TOKEN is required in .env file');
  process.exit(1);
}

// Trim token to remove any whitespace
const BOT_TOKEN = process.env.BOT_TOKEN.trim();

// Log token info (first and last 4 chars only for security)
logger.info(`🔑 Bot token loaded: ${BOT_TOKEN.substring(0, 4)}...${BOT_TOKEN.substring(BOT_TOKEN.length - 4)}`);

// Initialize bot
const bot = new Telegraf(BOT_TOKEN);

// Apply middlewares
bot.use(sessionMiddleware);
bot.use(rateLimitMiddleware);
bot.use(errorMiddleware);

// Setup bot handlers
setupBot(bot);

// Create Express server for health checks
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    status: 'running',
    bot: 'QR Master Bot',
    version: '1.0.0',
    uptime: process.uptime()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  logger.info(`🌐 Server running on port ${PORT}`);
});

// Start bot
bot.launch({
  dropPendingUpdates: true
}).then(async () => {
  logger.info('🤖 QR Master Bot started successfully!');
  logger.info(`📱 Bot username: @${bot.botInfo.username}`);
  
  // Set bot commands for menu (chap pastdagi menu bar)
  await bot.telegram.setMyCommands([
    { command: 'start', description: '🚀 Botni ishga tushirish' },
    { command: 'help', description: 'ℹ️ Yordam olish' },
    { command: 'admin', description: '⚙️ Sozlamalar va Statistika' },
    { command: 'stats', description: '📊 Mening statistikam' },
    { command: 'settings', description: '🎨 QR sozlamalari' },
    { command: 'cancel', description: '❌ Bekor qilish' },
  ]);
  
  logger.info('✅ Ready to generate QR codes!');
}).catch((error) => {
  logger.error('❌ Failed to start bot:', error);
  process.exit(1);
});

// Cleanup old files every hour
setInterval(() => {
  cleanupOldFiles();
}, 60 * 60 * 1000);

// Graceful shutdown
process.once('SIGINT', () => {
  logger.info('🛑 Stopping bot (SIGINT)...');
  bot.stop('SIGINT');
  process.exit(0);
});

process.once('SIGTERM', () => {
  logger.info('🛑 Stopping bot (SIGTERM)...');
  bot.stop('SIGTERM');
  process.exit(0);
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  logger.error('❌ Uncaught Exception:', error);
});

process.on('unhandledRejection', (error) => {
  logger.error('❌ Unhandled Rejection:', error);
});

export { bot };
