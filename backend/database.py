import os
import json
from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, Float, Boolean
from sqlalchemy.orm import declarative_base, sessionmaker

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "originix.db")
DATABASE_URL = f"sqlite:///{DB_PATH}"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class UserModel(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(150), nullable=False)
    email = Column(String(150), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(50), default="Student") # Student / Faculty Guide
    department = Column(String(100), default="Computer Science & Engineering")
    college_name = Column(String(150), default="AKGEC")
    mobile_number = Column(String(20), nullable=True)
    bio = Column(Text, nullable=True)
    avatar_url = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "full_name": self.full_name,
            "email": self.email,
            "role": self.role,
            "department": self.department,
            "college_name": self.college_name or "AKGEC",
            "mobile_number": self.mobile_number or "",
            "bio": self.bio or "",
            "avatar_url": self.avatar_url or "",
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

class ProjectModel(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    domain = Column(String(100), nullable=False, index=True)
    sub_domain = Column(String(100), default="")
    tags_json = Column(Text, nullable=False) # JSON array of tag strings
    tech_stack_json = Column(Text, default="[]")
    abstract = Column(Text, default="")
    github_link = Column(String(255), nullable=True)
    live_link = Column(String(255), nullable=True)
    is_showcase = Column(Boolean, default=False)
    year = Column(Integer, default=2026)
    guide = Column(String(150), default="Faculty Guide")
    team = Column(String(255), default="Student Team")
    status = Column(String(50), default="Approved")
    submitted_by = Column(String(150), default="student@akgec.ac.in")
    faculty_notes = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    @property
    def tags(self):
        try:
            return json.loads(self.tags_json)
        except Exception:
            return [t.strip() for t in self.tags_json.split(",") if t.strip()]

    @property
    def tech_stack(self):
        try:
            return json.loads(self.tech_stack_json) if self.tech_stack_json else []
        except Exception:
            return [t.strip() for t in self.tech_stack_json.split(",") if t.strip()]

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "description": self.abstract or self.description,
            "abstract": self.abstract or self.description,
            "domain": self.domain,
            "sub_domain": self.sub_domain or "",
            "tags": self.tags,
            "tech_stack": self.tech_stack or self.tags,
            "github_link": self.github_link or "",
            "live_link": self.live_link or "",
            "is_showcase": bool(self.is_showcase),
            "year": self.year,
            "guide": self.guide,
            "team": self.team,
            "status": self.status,
            "submitted_by": self.submitted_by,
            "faculty_notes": self.faculty_notes or "",
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

class ProjectCheckHistory(Base):
    __tablename__ = "project_checks"

    id = Column(Integer, primary_key=True, index=True)
    user_email = Column(String(150), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    stream = Column(String(100), nullable=False)
    sub_domains_json = Column(Text, nullable=False, default="[]")
    tags_json = Column(Text, nullable=False, default="[]")
    features_json = Column(Text, nullable=False, default="[]")
    similarity_score = Column(Float, default=0.0)
    status = Column(String(50), default="GREEN") # GREEN, YELLOW, RED
    status_title = Column(String(150), default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    def to_dict(self):
        try:
            sub_domains = json.loads(self.sub_domains_json)
        except Exception:
            sub_domains = []
        try:
            tags = json.loads(self.tags_json)
        except Exception:
            tags = []
        try:
            features = json.loads(self.features_json)
        except Exception:
            features = []

        return {
            "id": self.id,
            "user_email": self.user_email,
            "title": self.title,
            "stream": self.stream,
            "sub_domains": sub_domains,
            "tags": tags,
            "features": features,
            "similarity_score": self.similarity_score,
            "status": self.status,
            "status_title": self.status_title,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

def init_db():
    Base.metadata.create_all(bind=engine)
    try:
        import sqlite3
        conn = sqlite3.connect(DB_PATH)
        cur = conn.cursor()
        cols = [c[1] for c in cur.execute("PRAGMA table_info(projects)").fetchall()]
        additions = [
            ("submitted_by", "VARCHAR(150) DEFAULT 'student@akgec.ac.in'"),
            ("sub_domain", "VARCHAR(100) DEFAULT ''"),
            ("tech_stack_json", "TEXT DEFAULT '[]'"),
            ("abstract", "TEXT DEFAULT ''"),
            ("github_link", "VARCHAR(255)"),
            ("live_link", "VARCHAR(255)"),
            ("is_showcase", "BOOLEAN DEFAULT 0"),
            ("faculty_notes", "TEXT DEFAULT ''")
        ]
        for name, col_type in additions:
            if name not in cols:
                cur.execute(f"ALTER TABLE projects ADD COLUMN {name} {col_type}")

        # Ensure users table columns exist
        user_cols = [c[1] for c in cur.execute("PRAGMA table_info(users)").fetchall()]
        user_additions = [
            ("role", "VARCHAR(50) DEFAULT 'Student'"),
            ("department", "VARCHAR(100) DEFAULT 'Computer Science & Engineering'"),
            ("college_name", "VARCHAR(150) DEFAULT 'AKGEC'"),
            ("mobile_number", "VARCHAR(20) DEFAULT ''"),
            ("bio", "TEXT DEFAULT ''"),
            ("avatar_url", "TEXT DEFAULT ''"),
            ("created_at", "DATETIME")
        ]
        for name, col_type in user_additions:
            if name not in user_cols:
                cur.execute(f"ALTER TABLE users ADD COLUMN {name} {col_type}")

        conn.commit()
        conn.close()
    except Exception as e:
        print("DB migration check error:", e)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

