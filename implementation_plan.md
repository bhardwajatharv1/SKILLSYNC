# Implementation Plan - ORIGINIX College Project Repository & Similarity Validation Platform

ORIGINIX is a smart project title and feature tag validation system designed for college students and faculty. It helps prevent duplicate project submissions by comparing new project ideas against past college projects using domain and functional feature tag similarity matching.

---

## Proposed Architecture & Workflow

```
┌─────────────────────────────────────────────────────────┐
│              ORIGINIX React Dashboard UI               │
│  - Project Repository Explorer & Search                 │
│  - Live Idea Similarity Validator (Red / Yellow / Green) │
│  - Interactive Tag Input & Domain Filter                │
│  - Project Submission Form                              │
└────────────────────────────┬────────────────────────────┘
                             │ HTTP REST API
                             ▼
┌─────────────────────────────────────────────────────────┐
│                 Python FastAPI Backend                  │
│  - `/api/projects` (GET, POST)                          │
│  - `/api/validate-idea` (POST tag similarity engine)    │
│  - `/api/seed` (POST database seeder)                   │
└────────────────────────────┬────────────────────────────┘
                             │ SQLAlchemy / SQLite
                             ▼
┌─────────────────────────────────────────────────────────┐
│                  SQLite Database File                   │
│  - `projects` table (Title, Domain, Tags, Year, etc.)   │
└─────────────────────────────────────────────────────────┘
```

---

## User Review Required

> [!IMPORTANT]
> **Similarity Score Threshold Logic:**
> - **Red Warning (>70% overlap):** High overlap detected. Project submission is blocked to prevent duplication.
> - **Yellow Warning (30% - 70% overlap):** Moderate overlap detected. flagged for faculty review or suggested alternative feature combinations.
> - **Green Light (<30% overlap):** Fresh & original project idea. Clean clearance to submit.
>
> Formula: Jaccard Similarity Index & Tag Overlap Ratio:
> $$\text{Similarity} = \frac{|\text{Input Tags} \cap \text{Existing Tags}|}{|\text{Input Tags} \cup \text{Existing Tags}|} \times 100\%$$

---

## Open Questions

None at this stage; requirements match the synopsis document and user prompt.

---

## Proposed Changes

### Backend (`/backend`)

#### [NEW] [main.py](file:///c:/Users/SACHIN%20KUMAR/Desktop/Originix/backend/main.py)
- FastAPI application entry point with CORS middleware.
- API endpoints:
  - `GET /api/health`
  - `GET /api/projects` (with domain and search query parameters)
  - `GET /api/projects/{id}`
  - `POST /api/projects` (add project to database)
  - `POST /api/validate-idea` (check similarity against database)
  - `POST /api/seed` (seed initial project repository)

#### [NEW] [database.py](file:///c:/Users/SACHIN%20KUMAR/Desktop/Originix/backend/database.py)
- SQLite database configuration using SQLAlchemy.
- Model definitions: `Project` (id, title, description, domain, tags (JSON/CSV list), year, guide, team_members, created_at).

#### [NEW] [similarity.py](file:///c:/Users/SACHIN%20KUMAR/Desktop/Originix/backend/similarity.py)
- Tag overlap and similarity matching engine.
- Computes tag intersection, Jaccard similarity index, and title keyword overlap.
- Categorizes result status: `RED` (>70%), `YELLOW` (30%-70%), `GREEN` (<30%).
- Provides suggestions for missing or complementary feature tags if similar projects are found.

#### [NEW] [requirements.txt](file:///c:/Users/SACHIN%20KUMAR/Desktop/Originix/backend/requirements.txt)
- Dependencies: `fastapi`, `uvicorn`, `sqlalchemy`, `pydantic`.

---

### Frontend (`/frontend`)

#### [NEW] Vite + React Project Setup
- Created using `npm create vite@latest` with React and Tailwind CSS.
- Lucide-react icons for UI visuals.

#### [NEW] [App.jsx](file:///c:/Users/SACHIN%20KUMAR/Desktop/Originix/frontend/src/App.jsx)
- Main Dashboard with tabbed layout:
  1. **Idea Similarity Checker**: Input Title, Domain, and Feature Tags (interactive chip entry + tag recommendations). Displays real-time matching, Red/Yellow/Green alert card, and tag breakdown against matched past projects.
  2. **Project Repository**: Searchable, filterable gallery of past college projects with domain badges, tag pills, and project details modal.
  3. **Submit Approved Project**: Form to record new approved projects into the college repository.
  4. **Analytics & Insights**: Overview of project domains, common tags, and originality statistics.

#### [NEW] [index.css](file:///c:/Users/SACHIN%20KUMAR/Desktop/Originix/frontend/src/index.css)
- Custom glassmorphism, gradient styling, animated status cards, custom scrollbars, dark modern palette.

---

## Verification Plan

### Automated / Server Tests
1. Start FastAPI server (`uvicorn main.py --reload --port 8000`).
2. Run database seeder (`POST /api/seed`).
3. Validate API endpoints using `curl` / Python requests:
   - Verify `POST /api/validate-idea` with tags `["Face Recognition", "Attendance Management", "Proxy Prevention"]` triggers `RED` (>70% match against pre-seeded Attendance System).
   - Verify partial tags trigger `YELLOW` (30%-60%).
   - Verify distinct tags trigger `GREEN` (<30%).

### Manual Verification
1. Launch React frontend (`npm run dev`).
2. Test live UI:
   - Search & filter projects in the Repository tab.
   - Enter project ideas in the Similarity Checker and test Red/Yellow/Green feedback UI.
   - Test submitting new projects and confirming they appear in the repository.
