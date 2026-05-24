/**
 * Test Admin Configuration
 */

import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('=== ADMIN CONFIGURATION TEST ===\n');

// Check BOT_TOKEN
const botToken = process.env.BOT_TOKEN?.trim();
console.log('✅ BOT_TOKEN:', botToken ? `${botToken.substring(0, 10)}...` : '❌ NOT FOUND');

// Check ADMIN_IDS
const adminIdsRaw = process.env.ADMIN_IDS;
console.log('\n📋 ADMIN_IDS (raw):', adminIdsRaw);

if (adminIdsRaw) {
  const adminIds = adminIdsRaw.split(',').map(id => parseInt(id.trim()));
  console.log('📋 ADMIN_IDS (parsed):', adminIds);
  console.log('📋 Type:', typeof adminIds[0]);
  console.log('📋 Count:', adminIds.length);
  
  // Test with your ID
  const testUserId = 5976596275;
  const isAdmin = adminIds.includes(testUserId);
  console.log(`\n🔍 Testing User ID: ${testUserId}`);
  console.log(`🔍 Is Admin: ${isAdmin ? '✅ YES' : '❌ NO'}`);
} else {
  console.log('❌ ADMIN_IDS not found in .env');
}

console.log('\n=== TEST COMPLETE ===');
