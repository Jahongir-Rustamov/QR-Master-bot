/**
 * Constants and Messages - O'zbekcha
 */

export const MESSAGES = {
  // Xush kelibsiz xabarlari
  WELCOME: `
🎯 *QR Master Bot'ga Xush Kelibsiz!*

Men professional QR kod generatoriman. Men quyidagilarni QR kodga aylantira olaman:

📝 *Matn* → QR Kod
🖼 *Rasm* → QR Kod  
🌐 *Havola* → QR Kod
📄 *Fayl* → QR Kod

✨ *Imkoniyatlar:*
• Yuqori sifatli QR kodlar
• Rang va o'lchamni sozlash
• Tez ishlov berish
• Oson foydalanish

📱 *Qanday foydalanish:*

1️⃣ Pastdagi menyudan kerakli bo'limni tanlang
2️⃣ Matn, rasm, havola yoki fayl yuboring
3️⃣ QR kodingizni darhol oling!

💡 *Maslahatlar:*
• Matnni 500 belgidan oshmasin
• Yorqin ranglardan foydalaning
• Katta QR kodlar osonroq skanlanadi

👇 *Boshlash uchun pastdagi tugmalardan birini tanlang!*
  `,

  HELP: `
ℹ️ *QR Master Bot - Yordam*

*📋 Mavjud Buyruqlar:*
/start - Botni ishga tushirish
/help - Yordam ko'rsatish
/stats - Statistikangizni ko'rish
/cancel - Amalni bekor qilish
/settings - Sozlamalar

*🎯 Qanday Foydalanish:*

1️⃣ Nima yaratmoqchi ekanligingizni tanlang
2️⃣ Kontentingizni yuboring
3️⃣ QR kodingizni darhol oling!

*📝 Matn → QR:*
Istalgan matnni yuboring va men uni QR kodga aylantirib beraman.

*🖼 Rasm → QR:*
Rasm yuboring va men unga havola bo'lgan QR kod yarataman.

*🌐 Havola → QR:*
Veb-sayt havolasini yuboring va men QR kod yarataman.

*📄 Fayl → QR:*
Hujjat yuboring va men yuklab olish uchun QR kod yarataman.

*🎨 Sozlash:*
/settings orqali sozlang:
• QR kod rangi
• Fon rangi
• QR kod o'lchami
• Xatolikni tuzatish darajasi

*💡 Maslahatlar:*
• Matn 500 belgidan oshmasin
• Yuqori kontrastli ranglar yaxshiroq
• Katta QR kodlar osonroq skanlanadi

Yordam kerakmi? Admin bilan bog'laning!
  `,

  // Rejim tanlash xabarlari
  SELECT_MODE: `
🎯 *Nimani QR kodga aylantirasiz?*

Pastdagi menyudan tanlang:
  `,

  // Kiritish so'rovlari
  SEND_TEXT: `
📝 *Matn → QR Rejimi*

QR kodga aylantirishni istagan matnni yuboring.

💡 *Maslahat:* Eng yaxshi natija uchun 500 belgidan oshmasin.

Orqaga qaytish uchun /cancel yuboring.
  `,

  SEND_IMAGE: `
🖼 *Rasm → QR Rejimi*

QR kodga aylantirishni istagan rasmni yuboring.

📌 *Qo'llab-quvvatlanadigan formatlar:* JPG, PNG, WEBP
📏 *Maksimal hajm:* 10 MB

Orqaga qaytish uchun /cancel yuboring.
  `,

  SEND_URL: `
🌐 *Havola → QR Rejimi*

QR kodga aylantirishni istagan havolani yuboring.

💡 *Misol:* https://example.com

Orqaga qaytish uchun /cancel yuboring.
  `,

  SEND_FILE: `
📄 *Fayl → QR Rejimi*

QR kodga aylantirishni istagan faylni yuboring.

📌 *Qo'llab-quvvatlanadigan formatlar:* PDF, TXT, JSON
📏 *Maksimal hajm:* 10 MB

Orqaga qaytish uchun /cancel yuboring.
  `,

  // Jarayon xabarlari
  PROCESSING: '⏳ *So\'rovingiz qayta ishlanmoqda...*',
  GENERATING_QR: '🎨 *QR kod yaratilmoqda...*',
  UPLOADING: '📤 *Fayl yuklanmoqda...*',
  ALMOST_DONE: '✨ *Deyarli tayyor...*',

  // Muvaffaqiyat xabarlari
  QR_READY: `
✅ *QR Kodingiz Tayyor!*

📥 QR kodingizni pastdan yuklab oling.
  `,

  // Xatolik xabarlari
  ERROR_GENERIC: '❌ *Xatolik yuz berdi!*\n\nIltimos, qaytadan urinib ko\'ring yoki admin bilan bog\'laning.',
  ERROR_INVALID_INPUT: '⚠️ *Noto\'g\'ri ma\'lumot!*\n\nIltimos, ma\'lumotni tekshirib qaytadan urinib ko\'ring.',
  ERROR_FILE_TOO_LARGE: '⚠️ *Fayl juda katta!*\n\nMaksimal hajm 10 MB.',
  ERROR_INVALID_FILE_TYPE: '⚠️ *Fayl turi noto\'g\'ri!*\n\nIltimos, qo\'llab-quvvatlanadigan formatda yuboring.',
  ERROR_INVALID_URL: '⚠️ *Havola noto\'g\'ri!*\n\nIltimos, to\'g\'ri havola yuboring (http:// yoki https:// bilan boshlanishi kerak).',
  ERROR_RATE_LIMIT: '⚠️ *Juda ko\'p so\'rov!*\n\nIltimos, biroz kuting va qaytadan urinib ko\'ring.',
  ERROR_TEXT_TOO_LONG: '⚠️ *Matn juda uzun!*\n\nIltimos, 500 belgidan oshmasin.',

  // Noto'g'ri rejim xabarlari
  WRONG_MODE_TEXT: '⚠️ *Siz Matn rejimini tanladingiz.*\n\nIltimos, faqat matn yuboring.',
  WRONG_MODE_IMAGE: '⚠️ *Siz Rasm rejimini tanladingiz.*\n\nIltimos, faqat rasm yuboring.',
  WRONG_MODE_URL: '⚠️ *Siz Havola rejimini tanladingiz.*\n\nIltimos, faqat havola yuboring.',
  WRONG_MODE_FILE: '⚠️ *Siz Fayl rejimini tanladingiz.*\n\nIltimos, faqat fayl/hujjat yuboring.',

  // Bekor qilish xabari
  CANCELLED: '❌ *Amal bekor qilindi.*\n\nQaytadan boshlash uchun /start yuboring.',

  // Sozlamalar xabarlari
  SETTINGS: `
⚙️ *QR Kod Sozlamalari*

QR kodlaringizni sozlang:
  `,

  SETTINGS_UPDATED: '✅ *Sozlamalar muvaffaqiyatli yangilandi!*',

  // Statistika
  YOUR_STATS: `
📊 *Sizning Statistikangiz*

Jami yaratilgan QR kodlar: {total}
📝 Matn: {text}
🖼 Rasmlar: {image}
🌐 Havolalar: {url}
📄 Fayllar: {file}

Davom eting! 🚀
  `,

  // Admin xabarlari
  ADMIN_PANEL: `
👨‍💼 *Admin Panel*

Bot Statistikasi:
👥 Jami foydalanuvchilar: {users}
📊 Jami QR kodlar: {qr_codes}
⏱ Ishlash vaqti: {uptime}

Mavjud buyruqlar:
/broadcast - Hammaga xabar yuborish
/users - Foydalanuvchilar ro'yxati
/stats - Batafsil statistika
  `,

  BROADCAST_PROMPT: '📢 *Reklama Yuborish*\n\nBarcha foydalanuvchilarga yubormoqchi bo\'lgan kontentingizni yuboring.\n\n📦 *Qo\'llab-quvvatlanadigan turlar:*\n📝 Matn\n🖼 Rasm (caption bilan)\n🎥 Video (caption bilan)\n📄 Hujjat (caption bilan)\n🎬 GIF/Animation\n🎵 Audio\n🎤 Ovoz xabari\n\n💡 *Maslahat:*\n• Rasm/video yuborishda caption qo\'shishingiz mumkin\n• Markdown: *qalin*, _kursiv_, `kod`\n• Agar Markdown xato bersa, oddiy text yuboriladi\n\n❌ Bekor qilish: /cancel',
  BROADCAST_SUCCESS: '✅ *Reklama {count} ta foydalanuvchiga yuborildi!*',
  BROADCAST_CANCELLED: '❌ *Reklama yuborish bekor qilindi.*',

  // Ruxsat yo'q
  UNAUTHORIZED: '⛔️ *Ruxsat yo\'q!*\n\nBu buyruq faqat administratorlar uchun.',
};

export const BUTTON_LABELS = {
  TEXT_TO_QR: '📝 Matn → QR',
  IMAGE_TO_QR: '🖼 Rasm → QR',
  URL_TO_QR: '🌐 Havola → QR',
  FILE_TO_QR: '📄 Fayl → QR',
  HELP: 'ℹ️ Yordam',
  SETTINGS: '⚙️ Sozlamalar',
  BACK: '◀️ Orqaga',
  CANCEL: '❌ Bekor qilish',
  DOWNLOAD: '📥 Yuklab olish',
  GENERATE_ANOTHER: '🔄 Yana yaratish',
  CHANGE_COLOR: '🎨 Rang o\'zgartirish',
  CHANGE_BG_COLOR: '🖌 Fon rangi',
  CHANGE_SIZE: '📏 O\'lcham',
  RESET_SETTINGS: '🔄 Asl holatga qaytarish',
};

export const MODES = {
  IDLE: 'idle',
  TEXT: 'text',
  IMAGE: 'image',
  URL: 'url',
  FILE: 'file',
  SETTINGS: 'settings',
  BROADCAST: 'broadcast',
};

export const QR_SIZES = {
  SMALL: 256,
  MEDIUM: 512,
  LARGE: 1024,
  XLARGE: 2048,
};

export const COLORS = {
  BLACK: '#000000',
  WHITE: '#FFFFFF',
  RED: '#FF0000',
  GREEN: '#00FF00',
  BLUE: '#0000FF',
  PURPLE: '#800080',
  ORANGE: '#FFA500',
  PINK: '#FFC0CB',
};

export default { MESSAGES, BUTTON_LABELS, MODES, QR_SIZES, COLORS };
