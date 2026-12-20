import { getStore } from '@netlify/blobs';

const CORS = { 'Access-Control-Allow-Origin': '*' };

// Lee datos de un tirador (?t=token) o de un match (?m=mtoken). Solo lectura, sin clave.
export default async (req) => {
  const url = new URL(req.url);
  const t = url.searchParams.get('t');
  const m = url.searchParams.get('m');
  try {
    if (m) {
      const data = await getStore('matches').get(String(m), { type: 'json' });
      if (!data) return json({ error: 'no encontrado' }, 404);
      return json(data);
    }
    if (t) {
      const data = await getStore('tiradores').get(String(t), { type: 'json' });
      if (!data) return json({ error: 'no encontrado' }, 404);
      return json(data);
    }
    return json({ error: 'falta token' }, 400);
  } catch (e) {
    return json({ error: 'error' }, 500);
  }
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
