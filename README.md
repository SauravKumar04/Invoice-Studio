# Invoice Studio

Professional GST invoices built with React, Express, MongoDB and secure cookie authentication.

## Run locally

1. Copy `.env.example` to `server/.env` and supply MongoDB Atlas and JWT values. Copy `client/.env.example` to `client/.env` if the API is not running at the default local address.
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:5173`.

## Production

Deploy `client` to Vercel with `VITE_API_URL=https://your-api.onrender.com/api`. Deploy `server` to Render with the values in `.env.example`, `NODE_ENV=production`, `COOKIE_SECURE=true`, and `CLIENT_URL` set to the Vercel origin. In Atlas, allow Render's outbound connection and create a least-privilege database user.

The API sends JWTs only in HTTP-only cookies. For cross-site production cookies, the server uses `SameSite=None; Secure`; use HTTPS on both deployments.

## Testing checklist

`npm test -w server` covers invoice math and Indian currency words. Before release, exercise registration/login/logout, tax combinations (0, 5, 12, 18 and custom), mobile preview, and PDF output in the target browser.
