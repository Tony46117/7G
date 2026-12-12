# WA-JOSE — Clothing store

Single-page storefront for **WA-JOSE**, a Nairobi clothing store. Static HTML/CSS/JS
with no build step, deployed to Cloudflare Workers (static assets).

## Structure

```
index.html      Page markup, SEO meta, JSON-LD
styles.css      Design system and responsive layout
script.js       Nav, scroll reveal, gallery filter, lightbox
assets/*.webp   Optimised imagery (hero + gallery)
wrangler.jsonc  Cloudflare Workers static-asset config
```

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

```bash
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npx wrangler deploy
```

Live at <https://wajose.tgitau088.workers.dev>.
