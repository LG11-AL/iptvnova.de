/**
 * IPTV Nova – Server-Funktion für automatische Testzugänge (Cloudflare Pages, "advanced mode").
 * Läuft NUR für /api/* (siehe _routes.json), alles andere liefert Cloudflare statisch aus.
 *
 * POST /api/trial  { name, email, phone, country, notes, website(honeypot) }
 *   1) Eingaben prüfen + Missbrauchsschutz (Origin, Honeypot, Rate-Limit je IP/E-Mail)
 *   2) Demo-Zugang im Trex-Panel anlegen (Paket "Germany")
 *   3) Zugangsdaten per Resend an den Kunden mailen + Kopie an kontakt@iptvnova.de
 *
 * Schlüssel stehen NIEMALS im Browser-Code. Besser als Konstanten unten: in Cloudflare unter
 * Pages → Settings → Variables and Secrets als Secrets TREX_API_KEY und RESEND_API_KEY hinterlegen
 * (diese haben Vorrang vor den Konstanten).
 */

const CONFIG = {
  trexBase: 'https://activationpanel.ru/api/api.php',
  trexPackageId: '40552', // Paket "Germany"
  trexDemoSub: '99', // 99 = Demo (verbraucht 1 Demo-Ticket)
  trexCountry: 'VPN', // Land/Portal-Einstellung der Linie (Parameter `country`)
  // Die API liefert den Host leer zurück ("http:///get.php?..."). Standard-Host aus dem Panel-Button "Link":
  trexHost: 'http://line.trxdnscloud.ru',
  trexApiKey: '', // <- optional; bevorzugt Secret TREX_API_KEY
  resendApiKey: '', // <- optional; bevorzugt Secret RESEND_API_KEY
  from: 'IPTV Nova <kontakt@iptvnova.de>',
  ownerEmail: 'kontakt@iptvnova.de',
  siteName: 'iptvnova.de',
  siteUrl: 'https://iptvnova.de',
  allowedOrigins: ['https://iptvnova.de', 'https://www.iptvnova.de', 'https://iptvnova.pages.dev'],
  limits: { perIpPerHour: 3, perEmailPerDay: 1 },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Einfacher Zähler im Edge-Cache (pro Rechenzentrum; als Basisschutz gedacht). true = erlaubt */
async function allow(key, ttlSeconds, limit) {
  const cache = caches.default;
  const req = new Request(`https://ratelimit.internal/${key}`);
  const hit = await cache.match(req);
  const n = hit ? Number(await hit.text()) || 0 : 0;
  if (n >= limit) return false;
  await cache.put(req, new Response(String(n + 1), { headers: { 'Cache-Control': `max-age=${ttlSeconds}` } }));
  return true;
}

async function createTrexDemo(env, { name, email, phone }) {
  const key = env.TREX_API_KEY || CONFIG.trexApiKey;
  if (!key) throw new Error('TREX_API_KEY fehlt');
  // Notiz im Panel: "Trial / iptvnova.de / E-Mail | +49123456789" (Telefon ohne Leerzeichen; ohne Telefon nur bis E-Mail)
  const phoneCompact = String(phone || '').replace(/\s+/g, '');
  const notes = `Trial / ${CONFIG.siteName} / ${email}${phoneCompact ? ` | ${phoneCompact}` : ''}`.slice(0, 200);
  const u = new URL(CONFIG.trexBase);
  u.search = new URLSearchParams({
    action: 'new',
    type: 'm3u',
    sub: CONFIG.trexDemoSub,
    pack: CONFIG.trexPackageId,
    notes, // die API-Antwort nutzt "notes" (der in der Doku genannte Parameter "note" wird ignoriert)
    country: CONFIG.trexCountry,
    api_key: key,
  }).toString();
  const res = await fetch(u.toString(), { headers: { Accept: 'application/json' } });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Trex: ungültige Antwort (${res.status})`);
  }
  const row = Array.isArray(data) ? data[0] : data;
  if (!row || String(row.status) !== 'true' || !row.url) {
    throw new Error(`Trex: ${row?.message || 'Anlegen fehlgeschlagen'}`);
  }
  // NICHT mit new URL() parsen: "http:///get.php" würde "get.php" als Host lesen.
  const query = new URLSearchParams(String(row.url).split('?')[1] || '');
  const username = query.get('username');
  const password = query.get('password');
  if (!username || !password) throw new Error('Trex: Zugangsdaten nicht in der Antwort');
  const given = String(row.url).match(/^(https?:\/\/[^/]+)\/get\.php/i);
  const host = given ? given[1] : CONFIG.trexHost;
  const m3u = `${host}/get.php?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}&type=m3u_plus&output=ts`;
  return { username, password, host, m3u, userId: row.user_id };
}

async function sendResend(env, { to, subject, html, text, replyTo }) {
  const key = env.RESEND_API_KEY || CONFIG.resendApiKey;
  if (!key) throw new Error('RESEND_API_KEY fehlt');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: CONFIG.from, to: [to], subject, html, text, reply_to: replyTo || CONFIG.ownerEmail }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Resend ${res.status}: ${body.slice(0, 300)}`);
  }
}

function customerMail({ name, creds }) {
  const hello = name ? `Hallo ${name},` : 'Hallo,';
  const subject = 'Dein IPTV Nova Testzugang';
  const text = [
    hello,
    '',
    'vielen Dank für deine Testanfrage bei IPTV Nova. Hier sind deine Zugangsdaten:',
    '',
    `Server / Host: ${creds.host}`,
    `Benutzername:  ${creds.username}`,
    `Passwort:      ${creds.password}`,
    '',
    `M3U-Link: ${creds.m3u}`,
    '',
    'So geht es los: Trage Server, Benutzername und Passwort in deiner IPTV-App ein (Xtream-Codes-Login) oder nutze den M3U-Link.',
    'Der Testzugang ist zeitlich begrenzt. Bei Fragen antworte einfach auf diese E-Mail.',
    '',
    `Gefällt dir der Test? Hier findest du unsere Pakete: ${CONFIG.siteUrl}/preise`,
    '',
    'Dein IPTV Nova Team',
  ].join('\n');
  const row = (label, value) =>
    `<tr><td style="padding:6px 14px 6px 0;color:#6b6880;font-size:14px;white-space:nowrap">${label}</td><td style="padding:6px 0;font:600 15px/1.4 Consolas,Menlo,monospace;color:#14122b;word-break:break-all">${esc(value)}</td></tr>`;
  const html = `<!doctype html><html lang="de"><body style="margin:0;background:#f3f2f8;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#14122b">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e3e1ef">
  <div style="background:linear-gradient(120deg,#1f14ff,#8a3dff);padding:22px 26px;color:#fff;font-size:22px;font-weight:800;letter-spacing:.5px">IPTV Nova</div>
  <div style="padding:26px">
    <p style="margin:0 0 14px;font-size:16px">${esc(hello)}</p>
    <p style="margin:0 0 18px;font-size:15px;line-height:1.55">vielen Dank für deine Testanfrage. Hier sind deine Zugangsdaten:</p>
    <div style="background:#f7f6fd;border:1px solid #e3e1ef;border-radius:12px;padding:14px 16px;margin:0 0 18px">
      <table role="presentation" style="border-collapse:collapse;width:100%">
        ${row('Server / Host', creds.host)}${row('Benutzername', creds.username)}${row('Passwort', creds.password)}
      </table>
    </div>
    <p style="margin:0 0 6px;font-size:14px;color:#6b6880">M3U-Link</p>
    <p style="margin:0 0 18px;font:13px/1.5 Consolas,Menlo,monospace;word-break:break-all;background:#f7f6fd;border:1px solid #e3e1ef;border-radius:12px;padding:12px 14px">${esc(creds.m3u)}</p>
    <p style="margin:0 0 10px;font-size:15px;line-height:1.55"><strong>So geht es los:</strong> Trage Server, Benutzername und Passwort in deiner IPTV-App ein (Xtream-Codes-Login) oder nutze den M3U-Link.</p>
    <p style="margin:0 0 22px;font-size:14px;line-height:1.55;color:#4a4766">Der Testzugang ist zeitlich begrenzt. Bei Fragen antworte einfach auf diese E-Mail.</p>
    <p style="margin:0 0 6px"><a href="${CONFIG.siteUrl}/preise" style="display:inline-block;background:#3a2bff;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px">Pakete ansehen</a></p>
  </div>
  <div style="padding:14px 26px;background:#faf9ff;border-top:1px solid #e3e1ef;font-size:12px;color:#8a87a3">Du erhältst diese E-Mail, weil du auf ${CONFIG.siteName} einen kostenlosen Test angefragt hast.</div>
</div></body></html>`;
  return { subject, text, html };
}

function ownerMail({ name, email, phone, country, notes, creds }) {
  const dash = (v) => (v && String(v).trim() ? String(v).trim() : '–');
  const subject = ['Trial', CONFIG.siteName, dash(name), dash(email), dash(phone)].join(' / ');
  const text = [
    'Neuer kostenloser Test – Zugang wurde automatisch angelegt und an den Kunden gesendet.',
    `Name: ${dash(name)}`,
    `E-Mail: ${dash(email)}`,
    `Land: ${dash(country)}`,
    `Telefon: ${dash(phone)}`,
    `Notizen: ${dash(notes)}`,
    '',
    `Benutzername: ${creds.username}`,
    `Passwort: ${creds.password}`,
    `M3U: ${creds.m3u}`,
  ].join('\n');
  const html = `<pre style="font:14px/1.6 Consolas,Menlo,monospace;white-space:pre-wrap">${esc(text)}</pre>`;
  return { subject, text, html };
}

async function handleTrial(request, env) {
  if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

  const origin = request.headers.get('Origin') || '';
  if (!CONFIG.allowedOrigins.includes(origin)) return json({ ok: false, error: 'origin' }, 403);

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 8000) return json({ ok: false, error: 'too_large' }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Honeypot: Bots füllen das versteckte Feld – so tun, als wäre alles gut.
  if (body.website) return json({ ok: true });

  const clean = (v, max) => String(v ?? '').trim().slice(0, max);
  const name = clean(body.name, 80);
  const email = clean(body.email, 160).toLowerCase();
  const phone = clean(body.phone, 40);
  const country = clean(body.country, 60);
  const notes = clean(body.notes, 500);

  if (!EMAIL_RE.test(email)) return json({ ok: false, error: 'email' }, 400);

  // Kein Limit: Kunden dürfen beliebig oft einen Test anfordern.

  let creds;
  try {
    creds = await createTrexDemo(env, { name, email, phone });
  } catch (e) {
    console.error('trial/create', e.message);
    return json({ ok: false, error: 'create' }, 502);
  }

  try {
    await sendResend(env, { to: email, ...customerMail({ name, creds }) });
  } catch (e) {
    // Zugang existiert, konnte aber nicht zugestellt werden → Inhaber informieren (best effort)
    console.error('trial/mail', e.message);
    try {
      const m = ownerMail({ name, email, phone, country, notes, creds });
      await sendResend(env, {
        to: CONFIG.ownerEmail,
        subject: `ZUSTELLUNG FEHLGESCHLAGEN – ${m.subject}`,
        text: `Der Kunde hat die Zugangsdaten NICHT erhalten. Bitte manuell senden.\n\n${m.text}`,
        html: `<p><strong>Der Kunde hat die Zugangsdaten NICHT erhalten. Bitte manuell senden.</strong></p>${m.html}`,
      });
    } catch (e2) {
      console.error('trial/owner-fallback', e2.message);
    }
    return json({ ok: false, error: 'mail' }, 502);
  }

  // Kopie an den Inhaber (Fehler hier sind unkritisch)
  try {
    await sendResend(env, { to: CONFIG.ownerEmail, replyTo: email, ...ownerMail({ name, email, phone, country, notes, creds }) });
  } catch (e) {
    console.error('trial/owner', e.message);
  }

  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/trial') return handleTrial(request, env);
    if (pathname.startsWith('/api/')) return json({ ok: false, error: 'not_found' }, 404);
    return env.ASSETS.fetch(request);
  },
};
// build-marker: iptvnova-worker-v3
