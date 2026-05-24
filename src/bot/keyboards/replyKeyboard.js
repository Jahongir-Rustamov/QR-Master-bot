/**
 * Reply Keyboards - Doimiy Keyboard (Pastda Qo'zg'almas)
 */

import { Markup } from 'telegraf';

/**
 * Main reply keyboard - Pastda doimiy turadi
 */
export const mainReplyKeyboard = () => {
  console.log('🔧 Creating REGULAR reply keyboard');
  return Markup.keyboard([
    ['📝 Matn → QR', '🖼 Rasm → QR'],
    ['🌐 Havola → QR', '📄 Fayl → QR'],
    ['⚙️ Sozlamalar', 'ℹ️ Yordam'],
  ])
    .resize() // Keyboard kichikroq bo'ladi
    .persistent(); // Har doim ko'rinadi
};

/**
 * Admin reply keyboard - Admin uchun qo'shimcha tugmalar
 */
export const adminReplyKeyboard = () => {
  console.log('🔧 Creating ADMIN reply keyboard with extra buttons');
  return Markup.keyboard([
    ['📝 Matn → QR', '🖼 Rasm → QR'],
    ['🌐 Havola → QR', '📄 Fayl → QR'],
    ['⚙️ Sozlamalar', 'ℹ️ Yordam'],
    ['📊 Statistika', '📢 Reklama'],
  ])
    .resize()
    .persistent();
};

/**
 * Remove keyboard
 */
export const removeKeyboard = () => {
  return Markup.removeKeyboard();
};

export default {
  mainReplyKeyboard,
  adminReplyKeyboard,
  removeKeyboard,
};
