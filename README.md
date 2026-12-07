# MR Motors — Premium avtomobillar saloni

Toshkentdagi avtosalon uchun **HTML + CSS + JavaScript** asosida qurilgan, tashqi kutubxonalarsiz ishlaydigan bir sahifali sayt.

## Qanday ochish

1. `index.html` faylini ikki marta bosing (yoki brauzerga sudrab tashlang).
2. Internet bo'lsa `Sora` va `Manrope` shriftlari yuklanadi; bo'lmasa tizim shriftlari ishlatiladi.

Sayt to'liq statik — server, build yoki `npm install` talab qilinmaydi.

## Tuzilma

```
Project1/
├─ index.html
├─ assets/
│  ├─ css/style.css      → barcha dizayn
│  ├─ js/main.js         → katalog, filter, modal, forma
│  ├─ favicon.svg
│  └─ img/               → barcha rasmlar
└─ README.md
```

## Nimlarni o'zgartirish mumkin

### 1. Avtomobillar

`assets/js/main.js` faylidagi `CARS` massivini tahrirlang:

```js
{
  id: "malibu-black",        // unikal id
  brand: "Chevrolet",
  model: "Malibu 2",
  year: 2021,
  price: 18500,              // faqat raqam (USD)
  type: "sedan",             // "sedan" yoki "suv"
  premium: false,            // true bo'lsa "Premium" filterida chiqadi
  badge: "Yangi keldi",      // rasm ustidagi yorliq
  img: "assets/img/malibu-black.jpg",
  gallery: ["...", "..."],   // ixtiyoriy: bir nechta rasm
  mileage: "62 000 km",
  engine: "1.5 Turbo",
  fuel: "Benzin",
  transmission: "Avtomat",
  color: "Qora",
  drive: "Old g'ildirak",
  desc: "Qisqa tavsif..."
}
```

Yangi rasmni `assets/img/` papkasiga tashlab, `img` yo'lini ko'rsating.

### 2. Aloqa ma'lumotlari

Qidiruv (Ctrl+F) orqali quyidagilarni almashtiring — ular bir nechta joyda uchraydi:

- `+998940277647` va `+998200059175` — telefon raqamlari
- `muhammadrizoisroilov90@gmail.com` — email
- `https://t.me/Nematovich_mr` — Telegram
- `https://instagram.com/mrisroilov` — Instagram

### 3. Ranglar va shrift

`assets/css/style.css` boshidagi `:root` bo'limi:

```css
--gold: #e0b062;   /* asosiy urg'u rangi */
--bg: #08090b;     /* fon */
--text: #f4f4f2;   /* matn */
```

### 4. Matnlar

Barcha matnlar `index.html` ichida. Sarlavhalar: `hero__title`, `section__title`, sharhlar: `.review`.

## Forma (Netlify Forms)

Forma **Netlify Forms**'ga ulangan: sayt Netlify'ga joylangach avtomatik ishlaydi va so'rovlar Netlify panelida **Forms → lead** bo'limida ko'rinadi (bepul limit: oyiga 100 ta).

- `index.html` dagi `<form name="lead" data-netlify="true">` — shu bog'lanish uchun.
- Boshqa hostingga (masalan GitHub Pages) joylansa, forma ishlamaydi va foydalanuvchiga qo'ng'iroq qilish taklif etiladi.
- Boshqa xizmatga ulash kerak bo'lsa: Formspree yoki Telegram bot.

## Netlify'ga joylash

1. https://app.netlify.com/drop sahifasiga kiring (Google yoki email bilan login).
2. `D:\OpenCode\Project1` papkasini (yoki `mr-motors.zip` faylini) sudrab tashlang.
3. 10–20 soniyada bepul manzil tayyor: `https://nom.netlify.app`.
4. **Site settings → Change site name** orqali nomni `mr-motors` kabi o'zgartirish mumkin.
5. Forma ishlashi uchun deploydan keyin bir marta saytdan test so'rov yuboring.

## Brauzerlar

Chrome, Edge, Firefox, Safari (zamonaviy versiyalar) va mobil qurilmalar uchun moslashtirilgan (responsive).
