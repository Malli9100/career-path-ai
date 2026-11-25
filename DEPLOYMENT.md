# CareerPath AI – Deployment & Setup Guide

Personalized Career Preparation & Job Readiness Platform for B.Tech students & graduates preparing for Government Examinations (APPSC, SSC, Banking, Railways) and Software Job Roles (Java, Python, Frontend, Backend, Full Stack, Data Science, AI/ML, DevOps).

---

## 1. Architecture Overview

- **Frontend**: React 18, Vite, Tailwind CSS, React Router v6, Recharts, Lucide Icons.
- **Backend**: Node.js, Express.js, MongoDB / Mongoose, JWT authentication, bcrypt, Zod validation, helmet, express-rate-limit.
- **Database**: MongoDB Atlas in production; automatic embedded MongoDB memory instance for local development without external dependencies.
- **Modular AI**: Plug-and-play AI mentor service supporting Google Gemini (`gemini-2.5-flash`) or OpenAI via API key. Features structured educational fallback rules when API keys are absent, guaranteeing 100% platform uptime.

---

## 2. Local Development Setup

### Prerequisites
- Node.js v18+ (tested on v20)
- npm v9+

### Quick Start
```bash
# 1. Install dependencies
npm --prefix backend install
npm --prefix frontend install

# 2. Seed database (Roles, Exams, Question Bank, Guides, Mock Interviews, Demo Users)
npm --prefix backend run seed

# 3. Run backend server (Port 5000)
npm --prefix backend start

# 4. In a separate terminal, run frontend (Port 5173)
npm --prefix frontend run dev
```

Open `http://localhost:5173` in your browser.

---

## 3. Demo Credentials

| Role | Email | Password | Access |
|---|---|---|---|
| **Demo Student** | `student@careerpath.ai` | `Student@123` | Student Dashboard, Quizzes, Mock Interviews, Recovery |
| **Administrator** | `admin@careerpath.ai` | `Admin@123` | Full Admin Console, Question Bank CRUD, Account Control |

---

## 4. Continuous Deployment Workflow

```
Developer commits code
        ↓
git push origin main
        ↓
GitHub repository webhook
   ├──> Vercel builds frontend (Vite build)
   └──> Render deploys backend (Node.js service)
        ↓
Both connect to MongoDB Atlas
```

---

## 5. Production Deployment Instructions

### A. MongoDB Atlas (Database)
1. Create a free M0 cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Network Access**, add `0.0.0.0/0` (allow all traffic).
3. Under **Database Access**, create a user with read/write privileges.
4. Copy your connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/careerpath_ai?retryWrites=true&w=majority
   ```

---

### B. Render (Backend Web Service)
1. Connect your GitHub repository to [Render](https://render.com).
2. Create a new **Web Service**:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node src/server.js`
3. Configure **Environment Variables** in Render:
   ```env
   NODE_ENV=production
   PORT=10000
   MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxx.mongodb.net/careerpath_ai?retryWrites=true&w=majority
   USE_IN_MEMORY_DB=false
   JWT_SECRET=super_secret_production_jwt_key_64_chars_min
   JWT_EXPIRES_IN=7d
   CLIENT_URL=https://your-frontend.vercel.app
   REQUIRE_EMAIL_VERIFICATION=false
   AI_PROVIDER=gemini
   AI_API_KEY=your_gemini_api_key_here
   AI_MODEL=gemini-2.5-flash
   ```
4. Click **Deploy**. Note your backend service URL (e.g. `https://careerpath-ai-api.onrender.com`).

---

### C. Vercel (Frontend Single Page Application)
1. Connect your repository to [Vercel](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. Framework Preset: **Vite**.
4. Configure **Environment Variable**:
   ```env
   VITE_API_BASE_URL=https://careerpath-ai-api.onrender.com/api
   ```
5. Click **Deploy**.

---

## 6. Running Automated Tests
```bash
npm --prefix backend test
```
The test suite validates:
- Health check endpoints
- Full career & exam track catalogs
- Dynamic 10-question generation & topic distribution
- Answer secrecy (correct options never leaked to client)
- Server-side scoring & topic breakdown calculation
- Duplicate submission prevention
- Student progress updates & AI answer evaluation
- Role-based access control (students blocked from admin routes)
