# 🚀 RestaurantHub SaaS - Complete Production Deployment Guide

This document contains step-by-step instructions to deploy **RestaurantHub SaaS** using **Vercel** (Frontend), **Render** (Backend), **MongoDB Atlas** (Database), and **GitHub**.

---

## 📁 1. Project Directory Structure
```
Resturant wensite/
├── backend/
│   ├── config/             # DB & Cloudinary Config
│   ├── controllers/        # REST API Controllers (Auth, Menu, Orders, etc.)
│   ├── middleware/         # Auth, Error & Rate Limiter Middlewares
│   ├── models/             # Mongoose Models (User, Restaurant, Category, MenuItem, Order)
│   ├── routes/             # Express API Routes
│   ├── utils/              # Memory Store Fallback & Helper Utilities
│   ├── .env.example        # Environment Variable Reference
│   ├── render.yaml         # Render Cloud Service Blueprint
│   └── server.js           # Production Express Server Entry Point
│
├── frontend/
│   ├── src/
│   │   ├── components/     # UI & Dashboard Widgets
│   │   ├── context/        # Auth & Cart Context Providers
│   │   ├── pages/          # Admin & Customer Storefront Pages
│   │   ├── services/       # Axios API Base Instance
│   │   └── styles/         # Glassmorphic Tailwind CSS
│   ├── .env.development    # Local Dev API Endpoint
│   ├── .env.production     # Production Render API Endpoint
│   ├── vercel.json         # Vercel SPA Routing Fallback Configuration
│   └── vite.config.js      # Vite Build Config
│
├── .gitignore              # Git Exclusions
└── DEPLOYMENT.md           # Step-by-Step Deployment Instructions
```

---

## 🛢️ 2. Step 1: Set Up MongoDB Atlas Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign in.
2. Click **Create a New Project** named `RestaurantHub`.
3. Build a **M0 Free Cluster** and choose your nearest region (e.g. AWS Singapore or N. Virginia).
4. Under **Database Access**:
   - Create a database user (e.g. Username: `dbuser`, Password: `YourStrongPassword123`).
5. Under **Network Access**:
   - Click **Add IP Address** -> Select **Allow Access from Anywhere (`0.0.0.0/0`)** so Render can connect securely.
6. Click **Database** -> **Connect** -> Choose **Drivers (Node.js)**.
7. Copy the connection string:
   ```env
   mongodb+srv://dbuser:YourStrongPassword123@cluster0.mongodb.net/restauranthub?retryWrites=true&w=majority
   ```

---

## 🐙 3. Step 2: Push Code to GitHub Repository

Open terminal in the project root directory and run:

```bash
git init
git add .
git commit -m "feat: prepare RestaurantHub SaaS for production deployment"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/RestaurantHub.git
git push -u origin main
```

---

## ⚡ 4. Step 3: Deploy Backend to Render

1. Log into [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** -> Select **Web Service**.
3. Connect your GitHub repository `RestaurantHub`.
4. Fill in the deployment details:
   - **Name**: `restauranthub-backend`
   - **Region**: Singapore / Oregon / Frankfurt
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/api/health`
5. Add **Environment Variables**:
   - `NODE_ENV` = `production`
   - `PORT` = `5000`
   - `MONGO_URI` = `mongodb+srv://dbuser:YourStrongPassword123@cluster0.mongodb.net/restauranthub?retryWrites=true&w=majority`
   - `JWT_SECRET` = `restauranthub_super_secret_jwt_key_prod_2026`
   - `CLIENT_URL` = `https://restauranthub.vercel.app` (Your Vercel URL)
6. Click **Create Web Service**.
7. Once deployed, note down your Render Backend URL:
   `https://restauranthub-backend.onrender.com`

---

## 📐 5. Step 4: Deploy Frontend to Vercel

1. Log into [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Add New...** -> Select **Project**.
3. Import your GitHub repository `RestaurantHub`.
4. Configure the Project Settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Select `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add **Environment Variables**:
   - `VITE_API_URL` = `https://restauranthub-backend.onrender.com/api`
6. Click **Deploy**.
7. Vercel will build the frontend and provide your live HTTPS domain (e.g. `https://restauranthub.vercel.app`).

---

## ✅ 6. Step 5: Post-Deployment Verification Checklist

- [x] **API Health Check**: Visit `https://restauranthub-backend.onrender.com/api/health` (returns `{"status":"ok"}`).
- [x] **Store Registration & Login**: Test user signup at `https://restauranthub.vercel.app/register`.
- [x] **Admin Dashboard Overview**: Verify revenue graphs, stat cards, and AI insights.
- [x] **Digital QR Menu Storefront**: Access `https://restauranthub.vercel.app/r/demo`.
- [x] **WhatsApp Order Checkout**: Add items to cart and click "Order via WhatsApp".
