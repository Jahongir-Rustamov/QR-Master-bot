# 🎯 QR Master Bot - Professional Telegram QR Kod Generatori

To'liq imkoniyatli, ishlab chiqarishga tayyor Telegram bot - kengaytirilgan sozlash imkoniyatlari bilan QR kodlar yaratish uchun.

## ✨ Imkoniyatlar

- 📝 **Matn → QR** - Istalgan matnni QR kodga aylantiring
- 🖼 **Rasm → QR** - Rasmlardan QR kod yarating
- 🌐 **Havola → QR** - Havolalardan QR kodlar yarating
- 📄 **Fayl → QR** - Fayllarni QR kodga aylantiring
- 🎨 **Sozlash** - Ranglar, o'lcham va logotiplarni o'zgartiring
- 📊 **Statistika** - Foydalanish va tarixni kuzating
- 🔒 **Xavfsizlik** - Tezlik cheklash, tekshirish, spam himoyasi
- 👨‍💼 **Admin Panel** - Botni boshqaring va xabarlarni tarqating
- 🌍 **Ko'p tillilik** - Oson tarjima qo'shish

## 🚀 Tezkor Boshlash

### Talablar

- Node.js 18+ o'rnatilgan
- Telegram Bot Token [@BotFather](https://t.me/BotFather) dan

### O'rnatish

1. **Loyihani yuklab oling**

2. **Bog'liqliklarni o'rnating**
\`\`\`bash
npm install
\`\`\`

3. **Muhitni sozlang**
\`\`\`bash
cp .env.example .env
\`\`\`

4. **.env faylini tahrirlang va bot tokeningizni qo'shing**
\`\`\`
BOT_TOKEN=sizning_bot_tokeningiz
ADMIN_IDS=sizning_telegram_id
\`\`\`

5. **Botni ishga tushiring**
\`\`\`bash
npm start
\`\`\`

Avtomatik qayta yuklash bilan ishlab chiqish uchun:
\`\`\`bash
npm run dev
\`\`\`

## 🤖 BotFather Sozlash

1. Telegram'da [@BotFather](https://t.me/BotFather) ni qidiring
2. \`/newbot\` buyrug'ini yuboring
3. Nom tanlang: \`QR Master Bot\`
4. Username tanlang: \`sizning_qr_master_bot\` ('bot' bilan tugashi kerak)
5. Tokenni nusxalang va \`.env\` fayliga qo'ying
6. Bot tavsifini o'rnating:
\`\`\`
/setdescription
Professional QR Kod Generatori 🎯
Matn, rasm, havola va fayllarni chiroyli QR kodlarga aylantiring!
\`\`\`
7. Bot haqida ma'lumot o'rnating:
\`\`\`
/setabouttext
Professional QR kodlarni bir zumda yarating! 📱✨
\`\`\`
8. Bot buyruqlarini o'rnating:
\`\`\`
/setcommands

start - 🚀 Botni ishga tushirish
help - ℹ️ Yordam olish
stats - 📊 Statistikani ko'rish
cancel - ❌ Bekor qilish
settings - ⚙️ Sozlamalar
\`\`\`

## 📁 Loyiha Tuzilmasi

\`\`\`
qr-master-bot/
├── src/
│   ├── bot/
│   │   ├── handlers/          # Buyruq va xabar ishlovchilari
│   │   ├── keyboards/         # Klaviatura tartiblar
│   │   ├── middlewares/       # Bot middlewarelar
│   │   └── services/          # Biznes logika
│   ├── config/                # Konfiguratsiya fayllari
│   ├── utils/                 # Yordamchi funksiyalar
│   └── index.js               # Asosiy kirish nuqtasi
├── temp/                      # Vaqtinchalik fayllar
├── .env                       # Muhit o'zgaruvchilari
├── package.json               # Bog'liqliklar
└── README.md                  # Hujjatlar
\`\`\`

## 🔧 Konfiguratsiya

### Muhit O'zgaruvchilari

- \`BOT_TOKEN\` - Telegram bot tokeni (majburiy)
- \`ADMIN_IDS\` - Vergul bilan ajratilgan admin IDlar (majburiy)
- \`PORT\` - Server porti (standart: 3000)
- \`NODE_ENV\` - Muhit (development/production)
- \`MAX_REQUESTS_PER_MINUTE\` - Tezlik chegarasi (standart: 10)
- \`MAX_FILE_SIZE\` - Maksimal yuklash hajmi MB da (standart: 10)
- \`DEFAULT_QR_SIZE\` - Standart QR o'lchami (standart: 512)

## 🎨 Foydalanish

1. Botni \`/start\` bilan boshlang
2. Menyudan variantni tanlang
3. Kontentingizni yuboring (matn, rasm, havola yoki fayl)
4. Kerak bo'lsa sozlang (ixtiyoriy)
5. QR kodingizni yuklab oling!

## 👨‍💼 Admin Buyruqlari

- \`/stats\` - Bot statistikasini ko'rish
- \`/broadcast <xabar>\` - Barcha foydalanuvchilarga xabar yuborish
- \`/users\` - Foydalanuvchilar sonini olish
- \`/ban <user_id>\` - Foydalanuvchini bloklash
- \`/unban <user_id>\` - Foydalanuvchini blokdan chiqarish

## 🚀 Joylashtirish

### Render'ga Joylashtirish

1. [Render](https://render.com) da hisob yarating
2. "New +" → "Web Service" ni bosing
3. Repositoriyangizni ulang
4. Sozlang:
   - **Build Command**: \`npm install\`
   - **Start Command**: \`npm start\`
5. \`.env\` dan muhit o'zgaruvchilarini qo'shing
6. Joylashtiring!

### VPS'ga Joylashtirish

Batafsil ko'rsatmalar uchun [DEPLOYMENT.md](DEPLOYMENT.md) ga qarang.

## 🔒 Xavfsizlik Xususiyatlari

- ✅ Kiritishni tekshirish
- ✅ Tezlik cheklash
- ✅ Fayl turini tekshirish
- ✅ Hajm cheklovlari
- ✅ Spam himoyasi
- ✅ Admin autentifikatsiyasi
- ✅ Avtomatik tozalash

## 📊 Statistika

Bot quyidagilarni kuzatadi:
- Jami yaratilgan QR kodlar
- Tur bo'yicha QR kodlar
- Foydalanuvchi faolligi
- Mashhur xususiyatlar
- Xatolik darajalari

## 🤝 Hissa Qo'shish

Hissa qo'shish xush kelibsiz! Pull Request yuborishdan tortinmang.

## 📝 Litsenziya

MIT Litsenziyasi - ushbu loyihadan shaxsiy yoki tijorat maqsadlarida foydalanishingiz mumkin.

## 💬 Qo'llab-quvvatlash

Muammolar yoki savollar uchun GitHub'da issue oching.

## 🌟 Kreditlar

Quyidagilar bilan qurilgan:
- [Telegraf](https://telegraf.js.org/) - Telegram Bot Framework
- [qrcode](https://www.npmjs.com/package/qrcode) - QR Kod Generatori
- [Sharp](https://sharp.pixelplumbing.com/) - Rasm Qayta Ishlash
- [Express](https://expressjs.com/) - Web Framework

---

❤️ bilan QR Master Bot Jamoasi tomonidan yaratildi
