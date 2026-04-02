# Code-World-Class - Project Breakdown

## What is inside
This is a **pnpm monorepo** with frontend + backend + shared libraries.

### Main runnable parts
1. **artifacts/ai-guide**
   - React + Vite frontend app
   - Main file: `artifacts/ai-guide/src/App.tsx`
   - This looks like the main UI project.

2. **artifacts/api-server**
   - Express backend API server
   - Entry file: `artifacts/api-server/src/index.ts`
   - App setup: `artifacts/api-server/src/app.ts`
   - Health route: `GET /api/healthz`

3. **artifacts/mockup-sandbox**
   - Separate preview sandbox for components
   - Not the main production app

### Shared libraries
4. **lib/api-zod**
   - Zod schemas for API validation

5. **lib/api-client-react**
   - React API client helpers

6. **lib/db**
   - Database layer using Drizzle ORM + PostgreSQL

7. **lib/api-spec**
   - OpenAPI spec and codegen config

### Utility
8. **scripts**
   - Small TS scripts / helpers

---

## Best way to separate the code

### Frontend only
Keep:
- `artifacts/ai-guide`
- `package.json`
- `pnpm-lock.yaml`
- `pnpm-workspace.yaml`
- `tsconfig.base.json`
- `tsconfig.json`
- `lib/api-client-react`
- `lib/api-zod`

### Backend only
Keep:
- `artifacts/api-server`
- `package.json`
- `pnpm-lock.yaml`
- `pnpm-workspace.yaml`
- `tsconfig.base.json`
- `tsconfig.json`
- `lib/api-zod`
- `lib/db`
- `lib/api-spec`

### Optional / extra
- `artifacts/mockup-sandbox` = preview/test environment
- `scripts` = utility scripts

---

## Important notes
- Original ZIP contains `.git` and `.local` folders.
- Those are **not needed** for deployment.
- This cleaned package removes unnecessary internal metadata.
- Backend needs environment variables like `PORT` and probably `DATABASE_URL` if DB is used.

---

## How to run locally

### 1) Install dependencies
```bash
pnpm install
```

### 2) Run frontend
```bash
pnpm --filter @workspace/ai-guide run dev
```

### 3) Run backend
```bash
PORT=3001 pnpm --filter @workspace/api-server run dev
```

### 4) Health check
Open:
```bash
http://localhost:3001/api/healthz
```

---

## How to upload to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

## Recommended deployment

### Frontend
Deploy `artifacts/ai-guide` to:
- Vercel
- Netlify
- Replit

### Backend
Deploy `artifacts/api-server` to:
- Render
- Railway
- Replit

If you want a single easy path, use **Replit** for both frontend and backend.
