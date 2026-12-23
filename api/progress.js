// Natijani shu reponing "progress" shoxidagi progress.json fayliga yozadi.
// Vercel sozlamalarida ikkita maxfiy qiymat kerak: GITHUB_TOKEN va TARIX_PAROL.
const crypto = require('crypto');
const REPO = process.env.TARIX_REPO || 'cyberhero200/tarix';
const URL_ = `https://api.github.com/repos/${REPO}/contents/progress.json`;
const hash = s => crypto.createHash('sha256').update(String(s)).digest();

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const token = (process.env.GITHUB_TOKEN || '').trim(), parol = (process.env.TARIX_PAROL || '').trim();
  if (!token || !parol) return res.status(503).json({ error: 'sozlanmagan' });
  let given = '';
  try { given = decodeURIComponent(req.headers['x-parol'] || ''); } catch {}
  if (!crypto.timingSafeEqual(hash(given), hash(parol))) {
    await new Promise(r => setTimeout(r, given ? 700 : 0));
    return res.status(401).json({ error: 'parol' });
  }
  const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'tarix-marafoni', 'X-GitHub-Api-Version': '2022-11-28' };
  try {
    if (req.method === 'GET') {
      const r = await fetch(`${URL_}?ref=progress`, { headers, cache: 'no-store' });
      if (r.status === 404) return res.status(200).json({ data: null, sha: '' });
      if (!r.ok) return res.status(502).json({ error: 'github', status: r.status });
      const j = await r.json();
      return res.status(200).json({ data: JSON.parse(Buffer.from(j.content, 'base64').toString('utf8')), sha: j.sha });
    }
    if (req.method === 'PUT') {
      const { data, sha } = req.body || {};
      if (!data || typeof data !== 'object' || Array.isArray(data)) return res.status(400).json({ error: 'data' });
      const text = JSON.stringify(data);
      if (text.length > 700000) return res.status(413).json({ error: 'katta' });
      const r = await fetch(URL_, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ message: 'Natija saqlandi', branch: 'progress', content: Buffer.from(text).toString('base64'), ...(sha ? { sha: String(sha) } : {}) }) });
      if (r.status === 409 || r.status === 422) return res.status(409).json({ error: 'eskirgan' });
      if (!r.ok) return res.status(502).json({ error: 'github', status: r.status });
      return res.status(200).json({ sha: (await r.json()).content.sha });
    }
    return res.status(405).json({ error: 'usul' });
  } catch { return res.status(502).json({ error: 'github' }); }
};
