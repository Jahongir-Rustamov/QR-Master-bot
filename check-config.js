/**
 * Check Config Loading
 */

import dotenv from 'dotenv';
import { config } from './src/config/bot.js';

// Load environment variables
dotenv.config();

console.log('=== CONFIG CHECK ===\n');

console.log('Environment Variables:');
console.log('BOT_TOKEN:', process.env.BOT_TOKEN ? 'EXISTS' : 'MISSING');
console.log('ADMIN_IDS (raw):', process.env.ADMIN_IDS);
console.log('');

console.log('Parsed Config:');
console.log('config.adminIds:', config.adminIds);
console.log('Type:', typeof config.adminIds);
console.log('Is Array:', Array.isArray(config.adminIds));
console.log('Length:', config.adminIds.length);
console.log('');

// Test admin check
const testUserId = 5976596275;
const isAdmin = config.adminIds.includes(testUserId);
console.log(`Test User ID: ${testUserId}`);
console.log(`Is Admin: ${isAdmin ? '✅ YES' : '❌ NO'}`);
console.log('');

// Show all admin IDs
console.log('All Admin IDs:');
config.adminIds.forEach((id, index) => {
  console.log(`  ${index + 1}. ${id} (type: ${typeof id})`);
});
