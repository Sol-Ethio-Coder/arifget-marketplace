# Arifget Marketplace Demo (MERN)

A simple, responsive freelancer marketplace inspired by Arifget.

**Features:** welcome homepage, search bar, service categories, freelancer listing (6 sample profiles), category filter, profile page with services and contact form.

**Stack:** MongoDB (optional) · Express · React (Vite) · Node.js

## Run locally
```bash
npm run install:all     # installs server + client packages
cp .env.example .env    # optional: add MONGODB_URI (works without it using sample data)
npm run dev             # API on :5000, site on http://localhost:5173
```

## Project structure
```
api/index.js          Vercel serverless entry (wraps the Express app)
server/               Express API, Mongoose model, sample data
client/               React app (Vite)
vercel.json           Build + routing config for Vercel
```

## API
- `GET /api/health`
- `GET /api/categories`
- `GET /api/freelancers?search=react&category=web-development`
- `GET /api/freelancers/:slug`

## Deploy
Push to GitHub, import the repo in Vercel, add `MONGODB_URI` (optional), deploy.
