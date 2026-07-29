# RestaurantHub - Restaurant Ordering & Management SaaS

Production-ready, modern Restaurant Ordering and Management SaaS built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Tailwind CSS**.

---

## Technical Stack & Architecture

### Backend (`/backend`)
- **Framework**: Express.js (MVC Pattern)
- **Database**: MongoDB Atlas / Local MongoDB via Mongoose
- **Security**: JWT Authentication, bcryptjs, Helmet, Express Rate Limiting, CORS
- **File Management**: Multer + Cloudinary configuration ready

### Frontend (`/frontend`)
- **Framework**: React 18 (Vite) + React Router v6
- **Styling**: Tailwind CSS v3 with Glassmorphism, Dark/Light Mode support
- **State Management**: React Context API (`AuthContext`)
- **HTTP Client**: Axios with Bearer token interceptor
- **Icons & UI**: Lucide React, Framer Motion animations

---

## Project Setup & Running Locally

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```
Backend will start on `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend will start on `http://localhost:5173`.

---

## Module Roadmap

- [x] **Module 1**: Project Structure & Authentication System (User/Owner register, Login, Forgot/Reset password, JWT tokens, Protected Routes, Glassmorphism UI)
- [ ] **Module 2**: Admin Dashboard & Restaurant Settings (Logo/Banner upload, opening hours, delivery charges, tax rates, currency)
- [ ] **Module 3**: Category & Menu Item Management (AI Copywriting, Spicy levels, Veg/Non-Veg, image uploads)
- [ ] **Module 4**: Customer Landing & Digital QR Menu (Search, filter, sorting, food cards)
- [ ] **Module 5**: Cart & WhatsApp Ordering System (Automatic formatted WhatsApp order generation)
- [ ] **Module 6**: Admin Order Management & Live Order Pipeline (Pending, Accepted, Preparing, Delivered)
- [ ] **Module 7**: Sales Analytics & Reports (Daily/Weekly/Monthly revenue graphs, top-selling items)
