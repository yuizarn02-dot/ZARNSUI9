# ZARNSUI Website Bundle

This bundle contains a static website (index.html), a small demo backend (backend/server.js) and assets.

Domain chosen as: **www.zarnsui.io**

## What is included
- index.html (static site with Connect Wallet stub and ZARN-AI assistant UI)
- assets/favicon.png
- backend/server.js (demo API endpoints for AI chat & treasury info)
- README with deploy instructions (this file)

## How to run locally (dev)
1. Serve the static site:
   - You can use any static server. For quick test:
     `npx serve .` or `python3 -m http.server 8080` from this folder.

2. Start backend (node):
   - `cd backend`
   - `npm init -y`
   - `npm install express body-parser`
   - `node server.js`
   - The static site expects backend at the same origin; for local dev, use a proxy or run both and configure CORS.

## Deploy to Vercel
1. Create a GitHub repo from this project and push.
2. Sign in to Vercel and import the repository.
3. For a static site, Vercel will auto-detect and deploy. For backend, you can either:
   - Convert backend to Vercel Serverless Functions (api/) OR
   - Host backend on a small VM / Render / Heroku and set API_URL in the frontend.

## Set up domain (www.zarnsui.io)
1. Register the domain at a registrar (Namecheap, Cloudflare, GoDaddy).
2. In your Vercel project dashboard -> Domains -> Add Domain -> enter `zarnsui.io`.
3. Vercel will provide DNS records; add them at your registrar.
4. Optionally add `www` CNAME to point to Vercel's assigned domain.
5. Wait for DNS propagation (up to 24-48 hours).

## Notes
- The wallet connect in index.html is a best-effort demo. For production, integrate `@mysten/sui.js` and Suiet Wallet Kit or Wallet Standard adapters.
- The AI assistant is a demo that calls `/api/ai/chat`. Replace with a proper LLM backend (OpenAI / local LLM) and secure API keys.
