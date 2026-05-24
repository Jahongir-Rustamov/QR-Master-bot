/**
 * Token Test Script
 * Bu skript bot tokenni tekshiradi
 */

import dotenv from 'dotenv';
import axios from 'axios';

// Load environment
dotenv.config();

const BOT_TOKEN = process.env.BOT_TOKEN?.trim();

console.log('\n🔍 Bot Token Tekshiruvi\n');
console.log('=' .repeat(50));

if (!BOT_TOKEN) {
  console.log('❌ BOT_TOKEN topilmadi .env faylida!');
  process.exit(1);
}

console.log(`✅ Token topildi: ${BOT_TOKEN.substring(0, 10)}...`);
console.log(`📏 Token uzunligi: ${BOT_TOKEN.length} belgi`);

// Test token with Telegram API
console.log('\n🌐 Telegram API bilan tekshirilmoqda...\n');

const url = `https://api.telegram.org/bot${BOT_TOKEN}/getMe`;

try {
  const response = await axios.get(url);
  
  if (response.data.ok) {
    console.log('✅ Token to\'g\'ri va ishlayapti!\n');
    console.log('📱 Bot ma\'lumotlari:');
    console.log(`   ID: ${response.data.result.id}`);
    console.log(`   Ism: ${response.data.result.first_name}`);
    console.log(`   Username: @${response.data.result.username}`);
    console.log(`   Can Join Groups: ${response.data.result.can_join_groups}`);
    console.log(`   Can Read Messages: ${response.data.result.can_read_all_group_messages}`);
    console.log('\n🎉 Bot tayyor! npm run dev bilan ishga tushiring.\n');
  } else {
    console.log('❌ Token noto\'g\'ri!');
    console.log('Xatolik:', response.data);
  }
} catch (error) {
  console.log('❌ Xatolik yuz berdi!\n');
  
  if (error.response) {
    console.log('Status:', error.response.status);
    console.log('Xabar:', error.response.data.description);
    
    if (error.response.status === 404) {
      console.log('\n💡 Yechim:');
      console.log('   1. @BotFather ga o\'ting');
      console.log('   2. /mybots buyrug\'ini yuboring');
      console.log('   3. Botingizni tanlang');
      console.log('   4. "API Token" ni bosing');
      console.log('   5. Yangi tokenni .env faylga qo\'ying');
    }
  } else {
    console.log('Xatolik:', error.message);
  }
}

console.log('=' .repeat(50) + '\n');
