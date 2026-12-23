# Tarix marafoni

Tarix milliy sertifikatiga 5 kunlik tayyorgarlik sayti: 46 ta mavzu, 5–11-sinf darsliklarining 481 ta darsi, yodlash rejimi, testlar, qidiruv va 45 topshiriqli sinov imtihoni.

## Ishga tushirish

Build kerak emas, bu oddiy statik sayt.

- **Vercel:** Add New → Project → `tarix` reposini tanlang → Framework Preset: Other → Deploy.
- **Kompyuterda:** `python3 -m http.server` va `http://localhost:8000`.

## Istalgan qurilmada davom ettirish

Natija shu reponing `progress` shoxidagi `progress.json` faylida saqlanadi. Buning uchun Vercel → Settings → Environment Variables bo‘limiga ikkita qiymat kiriting, keyin Redeploy qiling:

- `GITHUB_TOKEN` – GitHub fine-grained token: faqat `tarix` reposi, faqat **Contents: Read and write** ruxsati.
- `TARIX_PAROL` – o‘zingiz o‘ylab topgan parol. Uni har qurilmada bir marta kiritasiz.

Tokenni hech qachon repo ichiga yozmang.

## Fayllar

`index.html`, `style.css`, `app.js` – sayt; `data.json` – mavzular; `books.json` – darsliklar bo‘yicha faktlar; `sw.js` – internetsiz ishlash; `api/progress.js` – natijani GitHub’ga yozish.
