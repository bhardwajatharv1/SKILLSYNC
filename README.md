# 🎓 ORIGINIX — College Project Repository & Idea Similarity Validation System

**ORIGINIX** is a smart project title and feature-tag validation system designed for college students and faculty. It prevents duplicate project submissions by comparing new project ideas against past college projects using domain-aware similarity matching.

Built for **Ajay Kumar Garg Engineering College (AKGEC)** — and adaptable for any institution.

---

## ✨ Features

- 🔐 **User Authentication** — Sign up, log in, and manage your scholar profile
- 📚 **Project Repository** — Browse, search, and filter past college projects by stream/domain
- 🧠 **5-Step Similarity Check Wizard** — Validate your project idea against existing submissions
- 🚦 **Red / Yellow / Green Signals** — Instant originality score using Jaccard Similarity
- 🎯 **Project Showcase Upload** — Submit your approved project to the repository
- 👤 **Personalized Dashboard** — Track your idea checks, profile, and submission history
- 🏫 **Faculty Guide Portal** — Faculty can review and approve student synopses

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite 5, Tailwind CSS, Lucide Icons |
| **Backend** | Python 3, FastAPI, Uvicorn |
| **Database** | SQLite (via SQLAlchemy ORM) |
| **Similarity Engine** | Jaccard Index + Tag Overlap Ratio |

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.10+** and **pip**
- **Node.js 18+** and **npm**

### Option 1: One-Click Launcher (Windows)
Double-click `run_originix.bat` in the project root — it starts both servers and opens the app in your browser.

### Option 2: Manual Setup

**1. Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/Originix.git
cd Originix
```

**2. Start the Backend:**
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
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
Originix/
├── backend/
│   ├── main.py              # FastAPI application & API routes
│   ├── database.py          # SQLAlchemy models & DB setup
│   ├── similarity.py        # Jaccard similarity engine
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main React application
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Global styles
│   ├── index.html           # HTML entry point
│   ├── vite.config.js       # Vite configuration
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── package.json         # Node.js dependencies
├── run_originix.bat          # Windows one-click launcher
├── .gitignore
└── README.md
```

---

## 📊 Similarity Score Logic

| Score Range | Signal | Meaning |
|---|---|---|
| **> 70%** | 🔴 Red | High overlap — submission blocked |
| **30% – 70%** | 🟡 Yellow | Moderate overlap — needs faculty review |
| **< 30%** | 🟢 Green | Original idea — cleared for submission |

**Formula:** Jaccard Similarity Index
```
Similarity = |Input Tags ∩ Existing Tags| / |Input Tags ∪ Existing Tags| × 100%
```

---

## 👨‍💻 Author

**Sachin Kumar** — AKGEC, Ghaziabad

---

## 📄 License

This project is for academic and educational purposes.
