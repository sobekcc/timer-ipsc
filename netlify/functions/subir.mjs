import { getStore } from '@netlify/blobs';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type, x-upkey',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

// Sube datos de tiradores y/o de un match. Requiere la clave de subida (x-upkey == UPLOAD_KEY).
export default async (req) => {
  if (req.method === 'OPTIONS') return new Response('', { headers: CORS });
  if (req.method !== 'POST') return new Response('Método no permitido', { status: 405, headers: CORS });

  const key = req.headers.get('x-upkey') || '';
  if (!process.env.UPLOAD_KEY || key !== process.env.UPLOAD_KEY)
    return json({ error: 'no autorizado' }, 401);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'json inválido' }, 400); }

  const shooters = Array.isArray(body?.shooters) ? body.shooters : [];
  const matches = Array.isArray(body?.matches) ? body.matches : [];
  if (!shooters.length && !matches.length) return json({ error: 'nada para subir' }, 400);

  const tiradores = getStore('tiradores');
  const matchesStore = getStore('matches');
  const now = new Date().toISOString();
  let n = 0;

  for (const s of shooters) {
    if (!s?.token) continue;
    await tiradores.setJSON(String(s.token), { ...s, updated: now });
    n++;
  }
  for (const m of matches) {
    if (!m?.mtoken) continue;
    await matchesStore.setJSON(String(m.mtoken), { ...m, updated: now });
    n++;
  }
  return json({ ok: true, guardados: n, updated: now });
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { ...CORS, 'content-type': 'application/json' } });
}
