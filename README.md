# Tarix marafoni

Tarix milliy sertifikatiga 5 kunlik tayyorgarlik sayti: 46 ta mavzu, 5–11-sinf darsliklarining 481 ta darsi, yodlash rejimi, testlar, qidiruv va 45 topshiriqli sinov imtihoni.

## Ishga tushirish

Build kerak emas, bu oddiy statik sayt.

- **Vercel:** Add New → Project → `tarix` reposini tanlang → Framework Preset: Other → Deploy.
- **Kompyuterda:** `python3 -m http.server` va `http://localhost:8000`.

## Istalgan qurilmada davom ettirish

1. `supabase.sql` ni Supabase loyihasining SQL Editor bo‘limida ishga tushiring.
2. `config.js` ga loyiha manzili va ochiq (publishable) kalitni yozing.
3. Saytda **Qurilmalarim** bo‘limidan kod oling va uni ikkinchi qurilmaga kiriting.

`config.js` bo‘sh bo‘lsa, sayt ishlayveradi, lekin natija faqat o‘sha brauzerda saqlanadi.

## Fayllar

`index.html`, `style.css`, `app.js` – sayt; `data.json` – mavzular; `books.json` – darsliklar bo‘yicha faktlar; `sw.js` – internetsiz ishlash.
