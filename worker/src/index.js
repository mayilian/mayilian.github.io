// Tiny likes counter for davidmayilian.com.
// GET  /likes?path=/blog/2024/foo/  -> { likes: n }
// POST   /likes?path=/blog/2024/foo/  -> { likes: n }  (like; one per visitor per post)
// DELETE /likes?path=/blog/2024/foo/  -> { likes: n }  (unlike)

// The site plus local previews. (Origin can be faked by scripts, so this only
// keeps other websites' pages from using the API.)
const ORIGINS = [
  'https://davidmayilian.com',
  'https://www.davidmayilian.com',
  'http://localhost:4321',
  'http://localhost:4322',
];
const PATH_RE = /^\/blog\/\d{4}\/[a-z0-9-]{1,80}\/$/;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      Vary: 'Origin',
    };
    const json = (body, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });

    const url = new URL(req.url);
    const path = url.searchParams.get('path') || '';
    if (url.pathname !== '/likes' || !PATH_RE.test(path)) return json({ error: 'not found' }, 404);

    const key = `likes:${path}`;
    let likes = parseInt((await env.LIKES.get(key)) || '0', 10);

    if (req.method === 'POST' || req.method === 'DELETE') {
      if (!ORIGINS.includes(origin)) return json({ error: 'forbidden' }, 403);
      // Store only a hash of the IP, and only for 30 days, to stop repeat likes.
      const ip = req.headers.get('CF-Connecting-IP') || '';
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${ip}|${path}`));
      const voter = `voter:${btoa(String.fromCharCode(...new Uint8Array(digest)))}`;
      const voted = !!(await env.LIKES.get(voter));
      if (req.method === 'POST' && !voted) {
        likes += 1;
        await env.LIKES.put(key, String(likes));
        await env.LIKES.put(voter, '1', { expirationTtl: 60 * 60 * 24 * 30 });
      } else if (req.method === 'DELETE' && voted) {
        likes = Math.max(0, likes - 1);
        await env.LIKES.put(key, String(likes));
        await env.LIKES.delete(voter);
      }
    } else if (req.method !== 'GET') {
      return json({ error: 'method not allowed' }, 405);
    }

    return json({ likes });
  },
};
