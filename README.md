<div align="center">

# 🚀 AI Career Roadmap Generator

### *Transform any career goal into a structured, AI-powered action plan — in seconds.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Groq](https://img.shields.io/badge/Groq-LLaMA_3_70B-F55036?style=for-the-badge&logo=groq&logoColor=white)](https://console.groq.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

</div>

---

## ✨ What Is This?

**AI Career Roadmap Generator** is a full-stack AI application that takes your career goal (e.g. *"Machine Learning Engineer"*), your current skill level, and your time availability — and outputs a **fully structured, actionable career roadmap** using the **Groq API (LLaMA 3 70B)**.

Every roadmap includes:
- 📅 **Phase-by-phase timeline** tailored to your availability
- ✅ **Key skills** with explanations of why each matters
- 💡 **Hands-on project ideas** graded by difficulty
- 📚 **Learning resources** with clickable links (Coursera, YouTube, Official Docs)
- 🔧 **Tech & tools** to master

All roadmaps are **saved to a database** and accessible from a **History dashboard**, and can be **exported as a PDF** with one click.

---

## 🖥️ Live Demo

> ⚡ Run locally in under 3 minutes — see [Setup Guide](#%EF%B8%8F-local-setup) below.

---

## 🌟 Features

| Feature | Description |
|--------|-------------|
| 🤖 **AI-Powered Generation** | Uses Groq's LLaMA 3 70B with strict JSON mode for reliable, structured output |
| 🗃️ **Persistent History** | Every roadmap is saved to SQLite via SQLAlchemy and viewable in the History tab |
| 📄 **PDF Export** | One-click export using jsPDF — text-selectable, multi-page with clickable resource links |
| 🌗 **Dark / Light Mode** | Full theme toggle with Context API — persists across navigation |
| 🛡️ **Graceful Fallback** | If no API key is set, the app serves realistic mock data — 100% testable out of the box |
| ⚡ **Blazing Fast** | Groq inference is ~10x faster than OpenAI GPT-4 for the same model capability |
| 📱 **Responsive Design** | Mobile-first layout with Glassmorphism, Framer Motion animations |

---

## 🏗️ Architecture

```
ai-career-roadmap-generator/
│
├── frontend/                        # Vite + React 19 (TypeScript)
│   ├── src/
│   │   ├── api.ts                   # Axios API client (decoupled network layer)
│   │   ├── types.ts                 # Shared TypeScript interfaces
│   │   ├── context/
│   │   │   └── ThemeContext.tsx     # Global dark/light theme provider
│   │   ├── components/
│   │   │   └── RoadmapView.tsx      # Core roadmap renderer + PDF export engine
│   │   └── pages/
│   │       ├── Generate.tsx         # Roadmap generation form + LLM results
│   │       ├── History.tsx          # Saved roadmaps dashboard
│   │       └── RoadmapDetail.tsx    # Full roadmap detail view
│   ├── package.json
│   └── vite.config.ts
│
└── backend/                         # FastAPI (Python)
    ├── app/
    │   ├── main.py                  # FastAPI app factory + CORS middleware
    │   ├── api/routers/
    │   │   └── roadmap.py           # REST endpoints: generate, list, get-by-id
    │   ├── core/
    │   │   └── config.py            # Pydantic BaseSettings — env var loader
    │   ├── db/
    │   │   └── database.py          # SQLAlchemy engine + session factory
    │   ├── models/
    │   │   └── roadmap.py           # ORM table definition (UUID primary key)
    │   ├── schemas/
    │   │   └── roadmap.py           # Request/response Pydantic schemas
    │   └── services/
    │       └── llm_service.py       # Groq LLM client + fallback mock logic
    ├── requirements.txt
    └── .env.example
```

### Design Principles

- **Separation of Concerns** — LLM logic lives in `services/`, DB in `models/`, HTTP in `routers/`
- **JSON Mode Enforcement** — Groq API called with `response_format={"type": "json_object"}` + strict system prompt
- **ORM-only DB access** — No raw SQL; SQLAlchemy protects against injection and enables painless migration to PostgreSQL
- **Absolute SQLite paths** — `pathlib.Path` resolves DB path at startup, avoiding Windows `[Errno 22]` issues
- **No frontend blocking** — PDF generation is fully async; button shows spinner while processing

---

## 🛠️ Local Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- A free **Groq API Key** from [console.groq.com](https://console.groq.com) *(optional — app works without it using mock data)*

---

### 1️⃣ Backend (FastAPI)

```bash
# Navigate to backend
cd backend

# Create and activate virtual environment
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Open .env and add your GROQ_API_KEY

# Start the server
uvicorn app.main:app --reload --port 8000
```

> The API will be live at **http://localhost:8000**
> Interactive docs at **http://localhost:8000/docs**

---

### 2️⃣ Frontend (React + Vite)

```bash
# In a new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

> App will be live at **http://localhost:3000** (or the port Vite assigns)

---

## 🔌 API Reference

All endpoints are under the `/api/v1` prefix.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/roadmaps/generate` | Generate + save a new roadmap |
| `GET` | `/api/v1/roadmaps/` | List all saved roadmaps (history) |
| `GET` | `/api/v1/roadmaps/{id}` | Get a specific saved roadmap by ID |
| `GET` | `/` | Health check |

### Example Request

```bash
curl -X POST http://localhost:8000/api/v1/roadmaps/generate \
  -H "Content-Type: application/json" \
  -d '{
    "goal": "Machine Learning Engineer",
    "skill_level": "Intermediate",
    "time_availability": "6 months (Standard)"
  }'
```

### Example Response

```json
{
  "id": "a3f9c1b2-...",
  "goal": "Machine Learning Engineer",
  "skill_level": "Intermediate",
  "time_availability": "6 months (Standard)",
  "created_at": "2026-03-31T10:30:00",
  "roadmap_data": {
    "goal": "Machine Learning Engineer",
    "skills": [{ "name": "Python", "description": "..." }],
    "timeline": [{ "name": "Month 1-2", "description": "..." }],
    "resources": [{ "name": "Fast.ai", "type": "Course", "link": "https://fast.ai" }],
    "projects": [{ "title": "Image Classifier", "description": "...", "difficulty": "Intermediate" }],
    "tools": ["Python", "PyTorch", "scikit-learn", "Docker"]
  }
}
```

---

## 🌍 Deployment

### Frontend → Vercel

1. Push repo to GitHub
2. Import to [vercel.com](https://vercel.com) — select the `frontend/` folder as root
3. Set environment variable: `VITE_API_BASE_URL=https://your-backend.onrender.com/api/v1`
4. Deploy — Vercel auto-detects Vite

### Backend → Render

1. Create a new **Web Service** on [render.com](https://render.com)
2. Connect your GitHub repo, set root to `backend/`
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables: `GROQ_API_KEY`, `DATABASE_URL` (use a persistent disk or PostgreSQL)

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 |
| **Animations** | Framer Motion |
| **HTTP Client** | Axios |
| **PDF Generation** | jsPDF v4 (text-based, multi-page) |
| **Backend Framework** | FastAPI |
| **LLM Provider** | Groq (LLaMA 3.3 70B Versatile) |
| **ORM** | SQLAlchemy 2.0 |
| **Database** | SQLite (local) / PostgreSQL (production) |
| **Validation** | Pydantic v2 + pydantic-settings |
| **Server** | Uvicorn (ASGI) |

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ❤️ as a full-stack AI portfolio project.

⭐ **Star this repo** if you found it useful!

</div>
