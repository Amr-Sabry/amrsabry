// Aroma Hub lyrics: the timed song lines a room's own timeline editor saves online, kept in the hub's private store.
//   GET  /api/lyrics?room=<id>   the saved lines: {ok, v, at, name, tracks:[[{t,e,text}...]...]}  (404 when nothing was saved yet)
//   POST /api/lyrics?room=<id>   body: {name, tracks}; replaces the saved lines and keeps a dated copy of every save
// Saves are accepted only from pages of the hub itself. The lines are shown to anyone who opens the room.
import { put, get } from '@vercel/blob';

const HOSTS = ['aromahub.studio', 'www.aromahub.studio'];
const ROOM = /^[a-z0-9][a-z0-9-]{1,40}$/;
const MAX_BODY = 256 * 1024, MAX_TRACKS = 40, MAX_LINES = 400;
const P = { access: 'private' };

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const bad = (status, error) => json({ ok: false, error }, status);
const str = (v, max) => (typeof v === 'string' ? v : v == null ? '' : String(v)).replace(/[\u0000-\u001f]/g, ' ').slice(0, max);
const sec = v => { const n = Number(v); return Number.isFinite(n) ? Math.round(Math.max(0, Math.min(36000, n)) * 100) / 100 : 0; };
const cur = room => `lyrics/${room}/current.json`;

function fromHub(request) {
  const o = request.headers.get('origin') || request.headers.get('referer') || '';
  try { return HOSTS.includes(new URL(o).hostname); } catch (e) { return false; }
}
function clean(body) {
  const tracks = Array.isArray(body && body.tracks) ? body.tracks.slice(0, MAX_TRACKS) : null;
  if (!tracks) return null;
  return tracks.map(tr => (Array.isArray(tr) ? tr.slice(0, MAX_LINES) : []).map(l => {
    const t = sec(l && l.t), e = Math.max(t + 0.2, sec(l && l.e));
    return { t, e, text: str(l && l.text, 300).trim() };
  }).filter(l => l.text).sort((a, b) => a.t - b.t));
}

export async function GET(request) {
  const room = new URL(request.url).searchParams.get('room') || '';
  if (!ROOM.test(room)) return bad(400, 'room');
  try {
    const r = await get(cur(room), { ...P, useCache: false });
    if (!r || r.statusCode !== 200) return bad(404, 'none');
    return new Response(await new Response(r.stream).text(), { status: 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
  } catch (e) { return bad(404, 'none'); }
}

export async function POST(request) {
  if (!fromHub(request)) return bad(403, 'origin');
  const room = new URL(request.url).searchParams.get('room') || '';
  if (!ROOM.test(room)) return bad(400, 'room');
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY) return bad(413, 'too large');
  let raw; try { raw = await request.text(); } catch (e) { return bad(400, 'body'); }
  if (raw.length > MAX_BODY) return bad(413, 'too large');
  let body; try { body = JSON.parse(raw); } catch (e) { return bad(400, 'json'); }
  const tracks = clean(body);
  if (!tracks) return bad(400, 'tracks');
  const at = new Date().toISOString();
  const rec = JSON.stringify({ ok: true, v: Date.now(), at, name: str(body.name, 120), tracks });
  try {
    await put(cur(room), rec, { ...P, addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
    await put(`lyrics/${room}/history/${at.replace(/[:.]/g, '-')}.json`, rec, { ...P, addRandomSuffix: false, contentType: 'application/json' });
  } catch (e) { return bad(500, 'store'); }
  return json({ ok: true, at, lines: tracks.reduce((a, t) => a + t.length, 0) });
}
