// Natija Vercel’ning o‘z omborida (yopiq Blob) bitta faylda saqlanadi.
// Omborni loyihaga ulash kifoya, boshqa kalit kerak emas. Parolni birinchi kirgan qurilma o‘rnatadi.
const crypto = require('crypto');
const blob = require('@vercel/blob');
const seed = require('./_boshlangich.json');
const FILE = 'tarix/natija.json';
// Bepul tarifda oyiga 2000 ta yozish bor, oshsa ombor 30 kunga yopiladi. Shuning uchun kunlik chegara.
const SOFT = 220, HARD = 320;

const read = async () => {
  const r = await blob.get(FILE, { access: 'private', useCache: false });
  if (!r || !r.stream) return null;
  return { etag: r.blob.etag, doc: JSON.parse(await new Response(r.stream).text()) };
};
const write = (doc, extra) => blob.put(FILE, JSON.stringify(doc), { access: 'private', contentType: 'application/json', addRandomSuffix: false, cacheControlMaxAge: 60, ...extra });
const derive = (parol, salt) => crypto.scryptSync(parol, salt, 32);
const today = () => new Date(Date.now() + 5 * 36e5).toISOString().slice(0, 10);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).json({ error: 'ombor ulanmagan' });
  let parol = '';
  try { parol = decodeURIComponent(req.headers['x-parol'] || '').trim().slice(0, 200); } catch {}
  try {
    let cur = await read();
    if (!cur) {
      if (req.method !== 'POST') return res.status(428).json({ error: 'parol o‘rnatilmagan' });
      if (parol.length < 4) return res.status(400).json({ error: 'parol qisqa' });
      const salt = crypto.randomBytes(16).toString('hex');
      const doc = { salt, hash: derive(parol, salt).toString('hex'), v: 1, day: today(), n: 1, data: seed };
      await write(doc, { allowOverwrite: false });
      return res.status(200).json({ data: doc.data, sha: '1' });
    }
    const { doc } = cur;
    if (!parol) return res.status(401).json({ error: 'parol' });
    if (!crypto.timingSafeEqual(derive(parol, doc.salt), Buffer.from(doc.hash, 'hex'))) {
      await new Promise(r => setTimeout(r, 700));
      return res.status(401).json({ error: 'parol' });
    }
    if (req.method === 'GET' || req.method === 'POST') return res.status(200).json({ data: doc.data, sha: String(doc.v) });
    if (req.method !== 'PUT') return res.status(405).json({ error: 'usul' });

    const { data, sha, muhim } = req.body || {};
    if (!data || typeof data !== 'object' || Array.isArray(data)) return res.status(400).json({ error: 'data' });
    if (JSON.stringify(data).length > 1500000) return res.status(413).json({ error: 'katta' });
    if (String(sha) !== String(doc.v)) return res.status(409).json({ error: 'eskirgan' });
    const n = doc.day === today() ? doc.n + 1 : 1;
    if (n > (muhim ? HARD : SOFT)) return res.status(429).json({ error: 'kunlik chegara' });
    const next = { ...doc, v: doc.v + 1, day: today(), n, data };
    try {
      await write(next, { allowOverwrite: true, ifMatch: String(cur.etag).replace(/^W\//, '') });
    } catch (e) {
      if (!(e instanceof blob.BlobPreconditionFailedError)) throw e;
      const again = await read();
      if (!again || again.doc.v !== doc.v) return res.status(409).json({ error: 'eskirgan' });
      await write(next, { allowOverwrite: true });
    }
    return res.status(200).json({ sha: String(next.v) });
  } catch (e) {
    console.error(e && e.name, e && e.message);
    return res.status(502).json({ error: 'ombor' });
  }
};
