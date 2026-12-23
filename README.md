# Tarix marafoni

Tarix milliy sertifikatiga 5 kunlik tayyorgarlik sayti: 46 ta mavzu, 5–11-sinf darsliklarining 481 ta darsi, yodlash rejimi, testlar, qidiruv va 45 topshiriqli sinov imtihoni.

## Ishga tushirish

Build kerak emas, bu oddiy statik sayt.

- **Vercel:** Add New → Project → `tarix` reposini tanlang → Framework Preset: Other → Deploy.
- **Kompyuterda:** `python3 -m http.server` va `http://localhost:8000`.

## Istalgan qurilmada davom ettirish

Natija Vercel’ning o‘z omborida saqlanadi. Bir marta ulang: Vercel → loyiha → **Storage → Create → Blob → Private**, keyin **Redeploy**. Saytni birinchi ochganda parol o‘ylab topasiz, boshqa qurilmalarda shu parolni bir marta kiritasiz.

Bepul tarifdagi chegaradan oshmaslik uchun natija ko‘pi bilan daqiqada bir marta va sahifadan chiqayotganda yoziladi.

## Fayllar

`index.html`, `style.css`, `app.js` – sayt; `data.json` – mavzular; `books.json` – darsliklar bo‘yicha faktlar; `sw.js` – internetsiz ishlash; `api/progress.js` – natijani saqlash.
