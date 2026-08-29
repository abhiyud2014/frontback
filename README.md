# frontback

Monorepo with Vite + TailwindCSS frontend and Node.js backend, both deployed on Vercel.

## Structure
```
frontback/
├── frontend/   → Vite + React + TailwindCSS
└── backend/    → Node.js Express (Vercel Serverless)
```

## Local Development

**Backend:**
```bash
cd backend
npm install
node api/index.js
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Vercel Deployment

Create **2 projects** on Vercel from the same repo `abhiyud2014/frontback`:

| Project | Root Directory | Framework |
|---|---|---|
| `frontback-backend` | `backend` | Other |
| `frontback-frontend` | `frontend` | Vite |

After deploying backend, add this env var to the frontend project:
```
VITE_API_URL=https://your-backend-project.vercel.app
```
