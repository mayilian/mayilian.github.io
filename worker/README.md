# Likes worker

A Cloudflare Worker (free tier) that stores like counts for blog posts in Workers KV.

## Deploy

```sh
cd worker
npx wrangler login
npx wrangler kv namespace create LIKES   # paste the printed id into wrangler.toml
npx wrangler deploy                      # prints https://likes.<subdomain>.workers.dev
```

Then put that URL in `LIKES_API` in `src/config.ts` and push.

Notes:
- Only requests from davidmayilian.com and local previews (localhost:4321/4322) are accepted. Likes clicked locally are real.
- One like per visitor per post. The browser remembers it in localStorage, and the Worker keeps a
  SHA-256 hash of IP + post for 30 days. Raw IPs are never stored.
- The free tier allows 1,000 KV writes a day, which is plenty here.
