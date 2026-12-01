# 🎓 ORIGINIX — College Project Repository & Idea Similarity Validation System

**ORIGINIX** is a full-stack project repository and idea similarity validation platform designed for college students and faculty. It prevents duplicate academic project submissions by evaluating new project titles, domains, and feature tags against an existing institutional repository using composite Jaccard & tag-overlap matching.

🌐 **Live Demo:** [https://originix-portal-7f8a.web.app](https://originix-portal-7f8a.web.app)

Built for **Ajay Kumar Garg Engineering College (AKGEC)** — and adaptable for any institution.

---

## ✨ Features

- 🔐 **Self-Registration, Sign-In & Password Recovery** — Create student/faculty accounts, sign in, reset passwords via OTP recovery, or test with one-click demo profiles
- 📚 **Project Repository** — Browse, search, and filter past college projects by engineering stream/domain
- 🧠 **5-Step Similarity Check Wizard** — Evaluate your proposed project title, domain, tags, and features against existing submissions
- 🚦 **Red / Yellow / Green Signals** — Instant originality score using Composite Jaccard & Tag Overlap Similarity, plus suggested differentiating tags
- 🎯 **Project Showcase Upload** — Submit approved projects with GitHub/live demo links directly to the repository
- 👤 **Personalized Dashboard** — Track your idea validation checks, profile details, and submission history
- 🏫 **Faculty Guide Portal** — Faculty can review pending synopses, add remarks, and approve or request revisions
- ⚡ **Hybrid Full-Stack + Cloud-Ready Architecture** — Routes seamlessly to FastAPI + SQLite when running locally, with automatic client-side persistence fallback on static hosting

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite 5, Tailwind CSS, Lucide Icons |
| **Backend** | Python 3, FastAPI, Uvicorn, Pydantic |
| **Database** | SQLite (via SQLAlchemy ORM) + Client-Side `localStorage` Fallback |
| **Similarity Engine** | Composite Jaccard Index + Input & Repository Tag Overlap |
| **Deployment** | Firebase Hosting (`originix-portal-7f8a.web.app`) |

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.10+** and **pip**
- **Node.js 18+** and **npm**

### Option 1: One-Click Launcher (Windows)
Double-click `run_originix.bat` in the project root — it starts both the FastAPI backend and Vite frontend servers and opens the app in your browser.

### Option 2: Manual Setup

**1. Clone the repository:**
```bash
git clone https://github.com/bhardwajatharv1/SKILLSYNC.git
cd SKILLSYNC
```

**2. Start the Backend (from repository root):**
```bash
pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

**3. Start the Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**4. Open in browser:**
- Frontend: [http://localhost:3000](http://localhost:3000)
- API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 📁 Project Structure

```
SKILLSYNC/
├── backend/
│   ├── main.py              # FastAPI application, auth, similarity & project API routes
│   ├── database.py          # SQLAlchemy models & SQLite DB initialization
│   ├── similarity.py        # Composite Jaccard similarity engine
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── public/              # Static media assets (logo, arrival video)
│   ├── src/
│   │   ├── services/
│   │   │   └── dataService.js # Hybrid API client & resilient local fallback engine
│   │   ├── App.jsx          # Main React application & UI views
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Global styles
│   ├── index.html           # HTML entry point
│   ├── vite.config.js       # Vite configuration & /api proxy
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── package.json         # Node.js dependencies
├── firebase.json            # Firebase Hosting configuration
├── .firebaserc              # Firebase project alias
├── run_originix.bat         # Windows one-click launcher
├── .gitignore
└── README.md
```

---

## 📊 Similarity Score Logic

| Score Range | Signal | Meaning |
|---|---|---|
| **> 60%** | 🔴 Red | High overlap — flagged as duplicate submission |
| **30% – 60%** | 🟡 Yellow | Moderate overlap — faculty review recommended |
| **< 30%** | 🟢 Green | Original idea — cleared for submission |

**Formula:** Composite Jaccard & Tag Overlap Index
```
Composite Similarity = (Input Coverage × 55%) + (Jaccard Index × 35%) + (Repository Coverage × 10%)
```

---

## 🔑 Demo Accounts (Instant Testing)

Originix includes one-click demo credentials directly on the sign-in modal:
- **Student Scholar**: `sachin@akgec.ac.in` (Password: `password123`)
- **Faculty Guide**: `faculty@akgec.ac.in` (Password: `password123`)

---

## 👨‍💻 Author

**Sachin Kumar** — AKGEC, Ghaziabad

---

## 📄 License

This project is for academic and educational purposes.
