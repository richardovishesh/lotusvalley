// Vercel serverless function: receives the admission form and forwards it to the Google Sheet (Apps Script web app).
// Env vars (set in Vercel → Project → Settings → Environment Variables):
//   SHEET_WEBHOOK_URL  — the Apps Script "Web app" URL
//   SHEET_SECRET       — same secret text as SECRET in apps-script/Code.gs
const FIELDS = ['child', 'cls', 'village', 'parent', 'phone', 'prev', 'code'];
const CLASSES = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'];

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'POST only' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};

  if (b.website) return res.status(200).json({ ok: true }); // honeypot: bots fill this, people don't

  const d = {};
  for (const k of FIELDS) d[k] = String(b[k] ?? '').trim().slice(0, 80);
  if (!d.child || !d.village || !d.parent || !CLASSES.includes(d.cls)) return res.status(400).json({ ok: false, error: 'missing fields' });
  if (!/^[6-9]\d{9}$/.test(d.phone)) return res.status(400).json({ ok: false, error: 'bad phone' });
  if (!/^LVS3-\d{4}[A-Z]{2}$/.test(d.code)) return res.status(400).json({ ok: false, error: 'bad code' });
  // Guard against spreadsheet formula injection
  for (const k of FIELDS) if (/^[=+\-@]/.test(d[k])) d[k] = "'" + d[k];

  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) return res.status(503).json({ ok: false, error: 'sheet not configured' });
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: process.env.SHEET_SECRET || '', ...d }),
      redirect: 'follow'
    });
    const text = await r.text();
    let out = {}; try { out = JSON.parse(text); } catch {}
    if (!r.ok || !out.ok) return res.status(502).json({ ok: false, error: 'sheet error' });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'sheet unreachable' });
  }
};
