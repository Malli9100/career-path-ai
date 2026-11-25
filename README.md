# CareerPath AI – Personalized Career Preparation & Job Readiness Platform

CareerPath AI is an intelligent, full-stack career preparation platform tailored for B.Tech students (1st, 2nd, 3rd, 4th year) and graduates preparing for **Government Examinations** (APPSC, SSC, Banking, Railways) and **Software Job Roles** (Java Developer, Python Developer, Frontend, Backend, Full Stack, Data Scientist, AI/ML Engineer, DevOps).

Unlike platforms that give every student generic questions, CareerPath AI provides **role-specific, randomized 10-question assessments**, automated topic breakdown (GREEN, YELLOW, RED), personalized weak-topic recovery, and mock interview practice.

---

## 🌟 Key Features

1. **Role-Specific Career & Exam Selection**:
   - **8 Government Exams**: APPSC Group 1, Group 2, Group 3, Group 4, SSC, Banking Exams, Railway Exams, and Other Government Exams.
   - **12 Software Job Roles**: Java Developer, Python Developer, Frontend Developer, Backend Developer, Full Stack Developer, React Developer, Software Tester, Data Analyst, SQL Developer, Data Scientist, AI/ML Engineer, DevOps Engineer.
2. **Dynamic 10-Question Quiz Engine**:
   - Exactly 10 questions per quiz attempt drawn from a deep question bank.
   - Dynamic server-side question and option randomization.
   - No questions repeated within the same attempt; balanced difficulty distribution.
   - Correct answers are calculated strictly server-side upon submission.
3. **Personalized Performance Analysis**:
   - Score percentage, time taken, correct/incorrect/unanswered breakdown.
   - Topic status classification: **GREEN** (Strong >= 75%), **YELLOW** (Average 50–74%), **RED** (Weak < 50%).
   - Actionable recommendations and recovery guides.
4. **Weak-Topic Recovery**:
   - Beginner-friendly concept guides, real-world examples, and interview Q&As for weak topics.
   - Targeted Weak-Topic Recovery Quizzes to verify retention above 75%.
5. **Mock Interview Module**:
   - Technical, HR, and System/Behavioral interview rounds for each track.
   - Sample answers, key concept checklists, and AI-assisted answer evaluation.
6. **Student Dashboard & Progress Analytics**:
   - Track quiz history, highest and average scores, score trends, and preparation streaks with charts.
7. **Admin Dashboard & RBAC**:
   - Separate administrator panel (`/admin`) with role-based access control.
   - View registered students, toggle account status, and manage the question bank.
8. **Modular AI Service**:
   - AI mentor powered by Gemini or OpenAI with graceful fallback rules ensuring 100% platform availability even when offline or unconfigured.

---

## 🚀 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router v6, Recharts, Lucide React
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs, Zod
- **Database**: MongoDB Atlas (or automatic embedded in-memory DB for local development)
- **Deployment**: Vercel (Frontend), Render (Backend), MongoDB Atlas (Database)

---

## 🛠️ Quick Local Setup

```bash
# 1. Install dependencies
npm --prefix backend install
npm --prefix frontend install

# 2. Seed question bank & demo accounts
npm --prefix backend run seed

# 3. Run backend (Port 5000)
npm --prefix backend start

# 4. Run frontend (Port 5173)
npm --prefix frontend run dev
```

Visit [http://localhost:5173](http://localhost:5173).

### Demo Login Accounts

- **Student Account**: `student@careerpath.ai` / `Student@123`
- **Admin Account**: `admin@careerpath.ai` / `Admin@123`

---

## 🧪 Testing

```bash
npm --prefix backend test
```

Runs comprehensive automated tests covering authentication, question randomization, quiz submission scoring, topic analysis, mock interview evaluations, and admin access control.

---

## 🚢 Continuous Deployment

See [DEPLOYMENT.md](file:///d:/career%20path%20ai/DEPLOYMENT.md) for full deployment instructions on Vercel, Render, and MongoDB Atlas.
