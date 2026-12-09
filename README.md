# Bookworm Frontend

React + Vite frontend for Bookworm.

## Run locally
```bash
cp .env.example .env
npm install
npm run dev
```

App: http://localhost:5173

## Environment
- `VITE_API_URL` - backend API base URL (e.g. `http://localhost:3000/api`)

For production builds, set `VITE_API_URL` to your deployed backend URL, e.g.:
```
VITE_API_URL=https://your-render-service.onrender.com/api
```

## Deploy (Vercel)
1. Import the repo in Vercel.
2. Set **Root Directory** to `frontend`.
3. Framework: Vite (Build `npm run build`, Output `dist`).
4. Add env var `VITE_API_URL=https://<your-render-app>.onrender.com/api`.
5. Deploy.

`vercel.json` includes SPA routing rewrites.
