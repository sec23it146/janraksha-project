# 🇮🇳 JanRaksha Connect — Full Stack Grievance Management System

A full-stack grievance redressal platform connecting citizens, government officers, and administrators.
Built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend).

---

## 🗂 Project Structure

```
janraksha-connect/
├── src/                     # React Frontend (Vite + TypeScript + TailwindCSS)
│   ├── pages/               # Login, Register, Dashboards
│   ├── lib/
│   │   ├── api.ts            # API client (connects to backend) ← NEW
│   │   ├── auth-context.tsx  # Real JWT auth ← UPDATED
│   │   └── mock-data.ts      # Types and constants
│   └── components/           # UI components + GrievanceMap
│
└── backend/                 # Node.js + Express Backend ← NEW
    ├── src/
    │   ├── server.js         # Express entry point
    │   ├── models/           # User.js + Grievance.js (Mongoose)
    │   ├── routes/           # auth, grievances, users, stats
    │   ├── middleware/auth.js # JWT protect + role authorize
    │   └── utils/
    │       ├── db.js          # MongoDB connection
    │       ├── aiEngine.js    # AI classification logic
    │       └── seed.js        # Seed database with sample data
    └── .env
```

---

## 🚀 Quick Setup (VS Code)

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local or Atlas)

### Step 1 — Install Dependencies

**Terminal 1 (Backend):**
```bash
cd backend
npm install
```

**Terminal 2 (Frontend):**
```bash
npm install
```

### Step 2 — Configure Environment

**Backend** — Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/janraksha
JWT_SECRET=your_secret_key_change_in_production
JWT_EXPIRES_IN=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend** — `.env` is already configured:
```
VITE_API_URL=http://localhost:5000/api
```

### Step 3 — Seed Database
```bash
cd backend
npm run seed
```

### Step 4 — Run

**Terminal 1:**
```bash
cd backend
npm run dev
```

**Terminal 2:**
```bash
npm run dev
```

App → http://localhost:5173  |  API → http://localhost:5000

---

## 🔐 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@janraksha.gov.in | admin123 |
| Officer (Water) | officer.water@janraksha.gov.in | officer123 |
| Officer (Roads) | officer.roads@janraksha.gov.in | officer123 |
| Citizen | rajesh@example.com | citizen123 |

> Use the **"Quick Demo Login"** button on any login page for instant access!

---

## 🌐 API Endpoints

**Auth:** POST /api/auth/login, /register, GET /api/auth/me  
**Grievances:** POST/GET /api/grievances, PATCH /:id/status, /:id/assign  
**Stats:** GET /api/stats/overview, /by-department, /by-category, /weekly-trends, /map  
**Users:** GET/POST /api/users (admin only)

---

## 🤖 AI Features
- Auto-categorization into 8 departments (Water, Health, Roads, etc.)
- Priority scoring (HIGH/MEDIUM/LOW)
- Government scheme recommendations (PM-KISAN, PMAY, Ayushman Bharat...)

---

## 🏗 Tech Stack

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Recharts, React Leaflet  
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Helmet
