import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import json
import hashlib
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session

from database import init_db, get_db, ProjectModel, UserModel, ProjectCheckHistory
from similarity import evaluate_idea

app = FastAPI(
    title="ORIGINIX API",
    description="AKGEC Student Project Repository & Idea Similarity Validation System",
    version="2.1.0"
)

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    init_db()
    try:
        db = SessionLocal()
        seed_database(force=False, db=db)
        db.close()
    except Exception as e:
        print("Startup seed error:", e)

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

# Pydantic Schemas
class UserRegisterRequest(BaseModel):
    full_name: str
    college_name: Optional[str] = "AKGEC"
    email: str
    mobile_number: Optional[str] = ""
    password: str
    role: Optional[str] = "Student"
    department: Optional[str] = "Computer Science & Engineering"

class SendOTPRequest(BaseModel):
    email: str

class VerifyOTPRequest(BaseModel):
    email: str
    otp_code: str
    full_name: Optional[str] = ""
    college_name: Optional[str] = "AKGEC"
    mobile_number: Optional[str] = ""
    password: Optional[str] = ""
    role: Optional[str] = "Student"
    department: Optional[str] = "Computer Science & Engineering"

class UserLoginRequest(BaseModel):
    email: str
    password: str

class ForgotPasswordRequest(BaseModel):
    email: str

class ResetPasswordRequest(BaseModel):
    email: str
    otp_code: str
    new_password: str

class UserProfileUpdate(BaseModel):
    email: str
    full_name: Optional[str] = None
    mobile_number: Optional[str] = None
    bio: Optional[str] = None
    department: Optional[str] = None
    avatar_url: Optional[str] = None

class ProjectCreate(BaseModel):
    title: str
    description: str
    domain: str
    tags: List[str]
    year: Optional[int] = 2026
    guide: Optional[str] = "Faculty Guide"
    team: Optional[str] = "Student Team"
    submitted_by: Optional[str] = "student@akgec.ac.in"

class ProjectShowcaseUpload(BaseModel):
    title: str
    domain: str
    sub_domain: Optional[str] = ""
    tech_stack: List[str]
    abstract: str
    github_link: Optional[str] = ""
    live_link: Optional[str] = ""
    guide: Optional[str] = "Faculty Guide"
    team: Optional[str] = "Student Team"
    user_email: Optional[str] = "student@akgec.ac.in"

class ProjectStatusUpdate(BaseModel):
    status: str # Approved, Pending Review, Revision Requested, Rejected
    faculty_notes: Optional[str] = ""
    reviewed_by: Optional[str] = ""

class ValidateIdeaRequest(BaseModel):
    title: str
    domain: str
    sub_domains: Optional[List[str]] = []
    tags: Optional[List[str]] = []
    features: Optional[List[str]] = []
    user_email: Optional[str] = None

# Initial Seed Data
SAMPLE_PROJECTS = [
    {
        "title": "Smart Attendance System using Face Recognition & Proxy Prevention",
        "description": "An automated classroom attendance system utilizing OpenCV and Deep Learning for real-time face detection, live liveness verification to prevent photo proxy, and automated attendance logging with real-time faculty notifications.",
        "abstract": "An automated classroom attendance system utilizing OpenCV and Deep Learning for real-time face detection, live liveness verification to prevent photo proxy, and automated attendance logging with real-time faculty notifications.",
        "domain": "Computer Science & IT",
        "sub_domain": "Artificial Intelligence",
        "tags": ["Face Recognition", "Attendance Tracking", "Proxy Prevention", "Computer Vision", "Python", "Deep Learning", "OpenCV"],
        "tech_stack": ["Python", "OpenCV", "PyTorch", "FastAPI", "React"],
        "year": 2025,
        "guide": "Mr. Pronab Kumar Adhikari",
        "team": "Atharv Bhardwaj, Unnati Chauhan, Vaishnavi Yadav, Yash Jain",
        "status": "Approved",
        "is_showcase": True,
        "github_link": "https://github.com/akgec-scholars/smart-attendance-facerec",
        "live_link": "",
        "submitted_by": "atharv.b@akgec.ac.in",
        "faculty_notes": "Outstanding implementation with proven proxy defense during live department trials."
    },
    {
        "title": "AI-Powered Automated Code Plagiarism & Similarity Detector",
        "description": "A web application that analyzes programming assignment submissions using AST (Abstract Syntax Tree) comparison and tokenization to detect hidden source code plagiarism and structural similarity across codebases.",
        "abstract": "A web application that analyzes programming assignment submissions using AST (Abstract Syntax Tree) comparison and tokenization to detect hidden source code plagiarism and structural similarity across codebases.",
        "domain": "Computer Science & IT",
        "sub_domain": "Cyber Security",
        "tags": ["Plagiarism Detection", "AST Code Parsing", "Abstract Syntax Tree", "Natural Language Processing", "Python", "Web Application"],
        "tech_stack": ["Python", "FastAPI", "React", "Docker", "PostgreSQL"],
        "year": 2025,
        "guide": "Dr. A. P. Sharma",
        "team": "Rohan Gupta, Sneha Sharma",
        "status": "Approved",
        "is_showcase": True,
        "github_link": "https://github.com/akgec-scholars/code-plagiarism-ast",
        "live_link": "https://plag-detector-akgec.web.app",
        "submitted_by": "rohan.g@akgec.ac.in",
        "faculty_notes": "Verified against 500+ student lab submissions. Excellent parsing accuracy."
    },
    {
        "title": "IoT Based Smart Home Energy Monitor & Load Controller",
        "description": "An Internet of Things (IoT) embedded system to measure household power consumption per appliance and automatically optimize electricity bills using ESP32 microcontrollers and predictive load shedding.",
        "abstract": "An Internet of Things (IoT) embedded system to measure household power consumption per appliance and automatically optimize electricity bills using ESP32 microcontrollers and predictive load shedding.",
        "domain": "Electrical & Electronics",
        "sub_domain": "IoT & Smart Systems",
        "tags": ["IoT", "Energy Monitoring", "Smart Home", "ESP32", "Microcontrollers", "Energy Optimization", "Real-Time Monitoring"],
        "tech_stack": ["Arduino", "ESP32", "C++", "MQTT", "Node.js"],
        "year": 2024,
        "guide": "Prof. S. K. Verma",
        "team": "Aman Verma, Priya Singh",
        "status": "Approved",
        "is_showcase": True,
        "github_link": "https://github.com/akgec-scholars/smart-energy-iot",
        "live_link": "",
        "submitted_by": "aman.v@akgec.ac.in",
        "faculty_notes": "Hardware prototype tested in Power Lab. Demonstrated 18% peak load reduction."
    },
    {
        "title": "Decentralized Electronic Voting System with Blockchain Verification",
        "description": "A secure digital voting platform built on Ethereum smart contracts and Zero-Knowledge Proofs to ensure transparent, tamper-proof ballot tallying for college student council elections.",
        "abstract": "A secure digital voting platform built on Ethereum smart contracts and Zero-Knowledge Proofs to ensure transparent, tamper-proof ballot tallying for college student council elections.",
        "domain": "Computer Science & IT",
        "sub_domain": "Blockchain & Web3",
        "tags": ["Blockchain", "Smart Contracts", "Encryption & Security", "Ethereum", "Decentralized Security", "Web3", "Solidity"],
        "tech_stack": ["Solidity", "React", "Node.js", "Docker", "Tailwind CSS"],
        "year": 2025,
        "guide": "Dr. Meenakshi Sundaram",
        "team": "Vikram Sethi, Ananya Roy",
        "status": "Approved",
        "is_showcase": True,
        "github_link": "https://github.com/akgec-scholars/blockchain-voting",
        "live_link": "https://evote-akgec.web.app",
        "submitted_by": "vikram.s@akgec.ac.in",
        "faculty_notes": "Approved for student council mock voting phase."
    },
    {
        "title": "Autonomous Obstacle Avoidance Rover using LIDAR & ROS",
        "description": "Robotics navigation system equipped with 2D LIDAR sensors and Robot Operating System (ROS) for dynamic path planning, obstacle evasion, and SLAM mapping in GPS-denied environments.",
        "abstract": "Robotics navigation system equipped with 2D LIDAR sensors and Robot Operating System (ROS) for dynamic path planning, obstacle evasion, and SLAM mapping in GPS-denied environments.",
        "domain": "Robotics & Automation",
        "sub_domain": "IoT & Smart Systems",
        "tags": ["Robotics", "LIDAR", "Autonomous Navigation", "Sensors", "Arduino", "Smart Sensing", "Raspberry Pi"],
        "tech_stack": ["Python", "C++", "Raspberry Pi", "Arduino", "ROS"],
        "year": 2025,
        "guide": "Dr. Sunita Tewari",
        "team": "Kabir Mehta, Riya Mittal",
        "status": "Approved",
        "is_showcase": True,
        "github_link": "https://github.com/akgec-scholars/lidar-rover-ros",
        "live_link": "",
        "submitted_by": "kabir.m@akgec.ac.in",
        "faculty_notes": "Autonomous navigation successfully demonstrated in mechanical workshop corridors."
    },
    {
        "title": "Smart Water Quality Monitoring & Leakage Detection Network",
        "description": "Sensor-driven IoT telemetry network to continuous monitor pH, turbidity, dissolved oxygen, and pipe pressure to detect municipal water contamination and physical infrastructure leaks.",
        "abstract": "Sensor-driven IoT telemetry network to continuous monitor pH, turbidity, dissolved oxygen, and pipe pressure to detect municipal water contamination and physical infrastructure leaks.",
        "domain": "Civil Engineering",
        "sub_domain": "IoT & Smart Systems",
        "tags": ["IoT", "Smart Sensing", "Water Monitoring", "Real-Time Monitoring", "GIS Mapping", "Sensors"],
        "tech_stack": ["Arduino", "Python", "PostgreSQL", "React", "Docker"],
        "year": 2024,
        "guide": "Prof. R. C. Goel",
        "team": "Devansh Singh, Ishita Gupta",
        "status": "Approved",
        "is_showcase": True,
        "github_link": "https://github.com/akgec-scholars/smart-water-telemetry",
        "live_link": "",
        "submitted_by": "devansh.s@akgec.ac.in",
        "faculty_notes": "Implemented across college water tank telemetry nodes."
    },
    {
        "title": "Hybrid Electric Vehicle Regenerative Braking & BMS Controller",
        "description": "Advanced embedded controller optimizing energy recovery during deceleration for small electric vehicles, paired with an active cell-balancing Battery Management System.",
        "abstract": "Advanced embedded controller optimizing energy recovery during deceleration for small electric vehicles, paired with an active cell-balancing Battery Management System.",
        "domain": "Mechanical Engineering",
        "sub_domain": "IoT & Smart Systems",
        "tags": ["Energy Optimization", "Real-Time Monitoring", "Smart Sensing", "Load Balancing", "Microcontrollers"],
        "tech_stack": ["C++", "Arduino", "MATLAB", "Scikit-Learn"],
        "year": 2025,
        "guide": "Dr. Rajiv Kumar",
        "team": "Arjun Dixit, Neha Kashyap",
        "status": "Approved",
        "is_showcase": True,
        "github_link": "https://github.com/akgec-scholars/ev-regenerative-bms",
        "live_link": "",
        "submitted_by": "arjun.d@akgec.ac.in",
        "faculty_notes": "Regenerative braking test bench efficiency verified at 14.3% recovery."
    },
    {
        "title": "AI-Driven Clinical Breast Cancer Histopathology Image Classifier",
        "description": "Deep Convolutional Neural Network (CNN) with Vision Transformers designed to assist oncologists by accurately classifying benign vs malignant biopsy slides with high sensitivity.",
        "abstract": "Deep Convolutional Neural Network (CNN) with Vision Transformers designed to assist oncologists by accurately classifying benign vs malignant biopsy slides with high sensitivity.",
        "domain": "Biotechnology",
        "sub_domain": "Artificial Intelligence",
        "tags": ["Predictive Analytics", "Deep Learning", "Computer Vision", "Object Detection", "AI Chatbot"],
        "tech_stack": ["Python", "TensorFlow", "PyTorch", "FastAPI", "React"],
        "year": 2025,
        "guide": "Dr. Pratibha Singh",
        "team": "Simran Kaur, Tanmay Bansal",
        "status": "Approved",
        "is_showcase": True,
        "github_link": "https://github.com/akgec-scholars/histopath-cancer-ai",
        "live_link": "https://mediscan-akgec.web.app",
        "submitted_by": "simran.k@akgec.ac.in",
        "faculty_notes": "Model reached 94.6% F1 score on BreakHis benchmark."
    },
    {
        "title": "5G-Enabled Remote Patient Health Telemetry & Arrhythmia Detector",
        "description": "Wearable sensor node streaming continuous ECG, SpO2, and pulse data over MQTT to an edge inference server for early detection of cardiac arrhythmia anomalies.",
        "abstract": "Wearable sensor node streaming continuous ECG, SpO2, and pulse data over MQTT to an edge inference server for early detection of cardiac arrhythmia anomalies.",
        "domain": "Electronics & Communication",
        "sub_domain": "IoT & Smart Systems",
        "tags": ["IoT", "Real-Time Monitoring", "Smart Sensing", "Predictive Analytics", "Sensors"],
        "tech_stack": ["C++", "ESP32", "Python", "MQTT", "Flutter"],
        "year": 2026,
        "guide": "Dr. V. K. Pandey",
        "team": "Harshit Saxena, Pooja Mishra",
        "status": "Pending Review",
        "is_showcase": False,
        "github_link": "https://github.com/akgec-scholars/ecg-telemetry-5g",
        "live_link": "",
        "submitted_by": "harshit.s@akgec.ac.in",
        "faculty_notes": "Synopsis submitted for mid-term evaluation. Need clinical calibration proof."
    },
    {
        "title": "Automated Dual-Axis Solar Tracking System with Dust Detection",
        "description": "Solar PV array optimization platform using stepper motors and LDR sensor matrix to track maximum solar irradiance alongside optical dust accumulation alerts.",
        "abstract": "Solar PV array optimization platform using stepper motors and LDR sensor matrix to track maximum solar irradiance alongside optical dust accumulation alerts.",
        "domain": "Mechanical Engineering",
        "sub_domain": "IoT & Smart Systems",
        "tags": ["Energy Optimization", "Sensors", "Smart Sensing", "Arduino", "Microcontrollers"],
        "tech_stack": ["Arduino", "C++", "Python", "MQTT"],
        "year": 2026,
        "guide": "Prof. Nitin Goel",
        "team": "Kartik Tyagi, Shreya Agarwal",
        "status": "Revision Requested",
        "is_showcase": False,
        "github_link": "https://github.com/akgec-scholars/solar-dualaxis-tracker",
        "live_link": "",
        "submitted_by": "kartik.t@akgec.ac.in",
        "faculty_notes": "High overlap with past year PV projects. Please integrate automated dust cleaning mechanism or MPPT algorithm to ensure uniqueness."
    }
]

@app.get("/")
def read_root():
    return {"message": "ORIGINIX AKGEC API is running", "status": "online"}

# Send OTP Endpoint
@app.post("/api/auth/send-otp")
def send_otp(req: SendOTPRequest):
    email_clean = req.email.strip().lower()
    
    if not email_clean or "@" not in email_clean or "." not in email_clean.split("@")[-1]:
        raise HTTPException(
            status_code=400,
            detail="Please provide a valid email address."
        )
        
    return {
        "message": f"Verification 6-digit OTP code sent to {email_clean}",
        "otp_simulated": "123456",
        "email": email_clean
    }

# Verify OTP & Complete Auth Endpoint
@app.post("/api/auth/verify-otp")
def verify_otp(req: VerifyOTPRequest, db: Session = Depends(get_db)):
    email_clean = req.email.strip().lower()
    
    if not email_clean or "@" not in email_clean or "." not in email_clean.split("@")[-1]:
        raise HTTPException(
            status_code=400,
            detail="Please provide a valid email address."
        )

    if req.otp_code.strip() != "123456":
        raise HTTPException(status_code=400, detail="Invalid 6-digit OTP code. Please enter 123456 for verification.")

    user = db.query(UserModel).filter(UserModel.email == email_clean).first()
    if not user:
        # Create new user
        password_val = req.password if req.password else "OriginixPass@123"
        user = UserModel(
            full_name=req.full_name.strip() if req.full_name else email_clean.split("@")[0].capitalize(),
            email=email_clean,
            password_hash=hash_password(password_val),
            college_name=req.college_name or "AKGEC",
            mobile_number=req.mobile_number or "",
            role=req.role or "Student",
            department=req.department or "Computer Science & Engineering"
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    return {
        "message": "OTP Verification successful! Signed in.",
        "user": user.to_dict()
    }

# Authentication Routes (Registration & Login)
@app.post("/api/auth/register")
def register_user(req: UserRegisterRequest, db: Session = Depends(get_db)):
    email_clean = req.email.strip().lower()
    
    # Validate Email Format
    if not email_clean or "@" not in email_clean or "." not in email_clean.split("@")[-1]:
        raise HTTPException(
            status_code=400,
            detail="Please enter a valid email address (e.g. name@example.com)"
        )

    if not req.password or len(req.password.strip()) < 4:
        raise HTTPException(
            status_code=400,
            detail="Password must be at least 4 characters long."
        )

    existing = db.query(UserModel).filter(UserModel.email == email_clean).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists.")

    new_user = UserModel(
        full_name=req.full_name.strip() if req.full_name.strip() else email_clean.split("@")[0].capitalize(),
        email=email_clean,
        password_hash=hash_password(req.password),
        college_name=req.college_name or "AKGEC",
        mobile_number=req.mobile_number or "",
        role=req.role or "Student",
        department=req.department or "Computer Science & Engineering"
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "Account created successfully!",
        "user": new_user.to_dict()
    }

@app.post("/api/auth/login")
def login_user(req: UserLoginRequest, db: Session = Depends(get_db)):
    email_clean = req.email.strip().lower()

    if not email_clean:
        raise HTTPException(status_code=400, detail="Email is required.")

    user = db.query(UserModel).filter(
        UserModel.email == email_clean,
        UserModel.password_hash == hash_password(req.password)
    ).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    return {
        "message": "Sign in successful",
        "user": user.to_dict()
    }

@app.post("/api/auth/forgot-password")
def forgot_password(req: ForgotPasswordRequest, db: Session = Depends(get_db)):
    email_clean = req.email.strip().lower()
    if not email_clean or "@" not in email_clean:
        raise HTTPException(status_code=400, detail="Please enter a valid institutional email address.")

    user = db.query(UserModel).filter(UserModel.email == email_clean).first()
    if not user:
        raise HTTPException(status_code=404, detail="No registered account found with this email.")

    return {
        "message": f"Password reset verification code sent to {email_clean}",
        "otp_simulated": "123456",
        "email": email_clean
    }

@app.post("/api/auth/reset-password")
def reset_password(req: ResetPasswordRequest, db: Session = Depends(get_db)):
    email_clean = req.email.strip().lower()
    if not email_clean or "@" not in email_clean:
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")

    if req.otp_code.strip() != "123456":
        raise HTTPException(status_code=400, detail="Invalid 6-digit verification code. Please enter 123456.")

    if not req.new_password or len(req.new_password.strip()) < 4:
        raise HTTPException(status_code=400, detail="New password must be at least 4 characters long.")

    user = db.query(UserModel).filter(UserModel.email == email_clean).first()
    if not user:
        raise HTTPException(status_code=404, detail="No registered account found with this email.")

    user.password_hash = hash_password(req.new_password)
    db.commit()
    db.refresh(user)

    return {
        "message": "Password successfully reset! You can now sign in with your new password.",
        "user": user.to_dict()
    }

# User Profile Routes
@app.get("/api/user/profile")
def get_user_profile(email: str, db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.email == email.strip().lower()).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user.to_dict()

@app.put("/api/user/profile")
def update_user_profile(req: UserProfileUpdate, db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.email == req.email.strip().lower()).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if req.full_name is not None:
        user.full_name = req.full_name.strip()
    if req.mobile_number is not None:
        user.mobile_number = req.mobile_number.strip()
    if req.bio is not None:
        user.bio = req.bio.strip()
    if req.department is not None:
        user.department = req.department.strip()
    if req.avatar_url is not None:
        user.avatar_url = req.avatar_url.strip()

    db.commit()
    db.refresh(user)
    return {"message": "Profile updated successfully", "user": user.to_dict()}

@app.get("/api/user/checks")
def get_user_check_history(email: str, db: Session = Depends(get_db)):
    checks = db.query(ProjectCheckHistory).filter(
        ProjectCheckHistory.user_email == email.strip().lower()
    ).order_by(ProjectCheckHistory.id.desc()).all()
    return [c.to_dict() for c in checks]

# Project Routes
@app.get("/api/projects")
def get_projects(
    domain: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(ProjectModel)

    if domain and domain.strip() and domain.lower() != "all":
        query = query.filter(ProjectModel.domain.ilike(f"%{domain.strip()}%"))

    projects = query.order_by(ProjectModel.id.desc()).all()
    project_list = [p.to_dict() for p in projects]

    if search and search.strip():
        s = search.strip().lower()
        filtered = []
        for p in project_list:
            if (s in p["title"].lower() or 
                s in p["description"].lower() or 
                any(s in t.lower() for t in p["tags"])):
                filtered.append(p)
        return filtered

    return project_list

@app.get("/api/projects/{project_id}")
def get_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(ProjectModel).filter(ProjectModel.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project.to_dict()

@app.post("/api/projects")
def create_project(project_data: ProjectCreate, db: Session = Depends(get_db)):
    # Validate similarity before saving to prevent duplicate insertion
    all_projects = [p.to_dict() for p in db.query(ProjectModel).all()]
    eval_result = evaluate_idea(project_data.title, project_data.domain, project_data.tags, all_projects)

    if eval_result["status"] == "RED":
        raise HTTPException(
            status_code=400,
            detail=f"Duplicate Project Detected! Similarity score: {eval_result['max_similarity']}%. Submission blocked."
        )

    new_proj = ProjectModel(
        title=project_data.title,
        description=project_data.description,
        domain=project_data.domain,
        tags_json=json.dumps(project_data.tags),
        year=project_data.year or 2026,
        guide=project_data.guide or "Faculty Guide",
        team=project_data.team or "Student Team",
        submitted_by=project_data.submitted_by or "student@akgec.ac.in",
        status="Approved" if eval_result["status"] == "GREEN" else "Pending Review"
    )

    db.add(new_proj)
    db.commit()
    db.refresh(new_proj)

    return {
        "message": "Project registered successfully",
        "project": new_proj.to_dict(),
        "similarity_eval": eval_result
    }

@app.post("/api/projects/upload")
def upload_project_showcase(req: ProjectShowcaseUpload, db: Session = Depends(get_db)):
    email_clean = (req.user_email or "student@akgec.ac.in").strip().lower()
    
    # Evaluate similarity against all existing senior & showcase projects
    all_projects = [p.to_dict() for p in db.query(ProjectModel).all()]
    eval_result = evaluate_idea(
        input_title=req.title,
        input_domain=req.domain,
        input_tags=req.tech_stack,
        existing_projects=all_projects,
        sub_domains=[req.sub_domain] if req.sub_domain else [],
        features=[]
    )

    if eval_result["status"] == "RED":
        raise HTTPException(
            status_code=400,
            detail=f"Duplicate Project Detected! Similarity score: {eval_result['max_similarity']}%. Submission blocked due to high overlap with existing projects."
        )

    combined_tags = list(dict.fromkeys(req.tech_stack + ([req.sub_domain] if req.sub_domain else [])))

    new_showcase = ProjectModel(
        title=req.title,
        description=req.abstract,
        abstract=req.abstract,
        domain=req.domain,
        sub_domain=req.sub_domain or "",
        tags_json=json.dumps(combined_tags),
        tech_stack_json=json.dumps(req.tech_stack),
        github_link=req.github_link or "",
        live_link=req.live_link or "",
        is_showcase=True,
        year=2026,
        guide=req.guide or "Faculty Guide",
        team=req.team or "Student Team",
        status="Showcase",
        submitted_by=email_clean
    )

    db.add(new_showcase)
    db.commit()
    db.refresh(new_showcase)

    return {
        "message": "Project successfully uploaded to ORIGINIX Showcase!",
        "project": new_showcase.to_dict(),
        "similarity_eval": eval_result
    }

@app.put("/api/projects/{project_id}/status")
def update_project_status(project_id: int, req: ProjectStatusUpdate, db: Session = Depends(get_db)):
    project = db.query(ProjectModel).filter(ProjectModel.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    project.status = req.status
    if req.faculty_notes is not None:
        project.faculty_notes = req.faculty_notes
    
    db.commit()
    db.refresh(project)
    return {
        "message": f"Project status updated to {req.status}",
        "project": project.to_dict()
    }

@app.delete("/api/user/checks/{check_id}")
def delete_user_check(check_id: int, email: str, db: Session = Depends(get_db)):
    check = db.query(ProjectCheckHistory).filter(
        ProjectCheckHistory.id == check_id,
        ProjectCheckHistory.user_email == email.strip().lower()
    ).first()
    if not check:
        raise HTTPException(status_code=404, detail="Check record not found")
    db.delete(check)
    db.commit()
    return {"message": "Check history record deleted successfully"}

@app.post("/api/validate-idea")
def validate_idea(req: ValidateIdeaRequest, db: Session = Depends(get_db)):
    all_projects = [p.to_dict() for p in db.query(ProjectModel).all()]
    eval_result = evaluate_idea(
        input_title=req.title,
        input_domain=req.domain,
        input_tags=req.tags or [],
        existing_projects=all_projects,
        sub_domains=req.sub_domains or [],
        features=req.features or []
    )

    # Save to user check history if email is provided
    if req.user_email and req.user_email.strip():
        check_entry = ProjectCheckHistory(
            user_email=req.user_email.strip().lower(),
            title=req.title,
            stream=req.domain,
            sub_domains_json=json.dumps(req.sub_domains or []),
            tags_json=json.dumps(req.tags or []),
            features_json=json.dumps(req.features or []),
            similarity_score=eval_result["max_similarity"],
            status=eval_result["status"],
            status_title=eval_result["status_title"]
        )
        db.add(check_entry)
        db.commit()

    return eval_result

@app.post("/api/seed")
def seed_database(force: bool = False, db: Session = Depends(get_db)):
    if force:
        db.query(ProjectModel).delete()
        db.commit()

    count = db.query(ProjectModel).count()
    if count > 0 and not force:
        return {"message": "Database already seeded", "count": count}

    added = []
    for item in SAMPLE_PROJECTS:
        proj = ProjectModel(
            title=item["title"],
            description=item.get("description", ""),
            abstract=item.get("abstract", item.get("description", "")),
            domain=item["domain"],
            sub_domain=item.get("sub_domain", ""),
            tags_json=json.dumps(item.get("tags", [])),
            tech_stack_json=json.dumps(item.get("tech_stack", [])),
            year=item.get("year", 2026),
            guide=item.get("guide", "Faculty Guide"),
            team=item.get("team", "Student Team"),
            status=item.get("status", "Approved"),
            is_showcase=item.get("is_showcase", False),
            github_link=item.get("github_link", ""),
            live_link=item.get("live_link", ""),
            faculty_notes=item.get("faculty_notes", ""),
            submitted_by=item.get("submitted_by", "student@akgec.ac.in")
        )
        db.add(proj)
        added.append(item["title"])

    # Ensure default demo users exist
    demo_users = [
        {
            "full_name": "Sachin Kumar",
            "email": "sachin@akgec.ac.in",
            "role": "Student",
            "department": "Computer Science & IT",
            "bio": "AKGEC Final Year Scholar & Full Stack Innovator passionate about AI and distributed systems.",
            "mobile_number": "+91 98765 43210"
        },
        {
            "full_name": "Dr. A. P. Sharma",
            "email": "faculty@akgec.ac.in",
            "role": "Faculty Guide",
            "department": "Computer Science & IT",
            "bio": "Professor & Project Evaluation Committee Member at Ajay Kumar Garg Engineering College.",
            "mobile_number": "+91 98112 33445"
        },
        {
            "full_name": "Dr. Pratibha Singh",
            "email": "pratibha@akgec.ac.in",
            "role": "Faculty Guide",
            "department": "Biotechnology",
            "bio": "Associate Professor & Biotechnology Project Coordinator at AKGEC.",
            "mobile_number": "+91 98711 22334"
        }
    ]
    for u_info in demo_users:
        if not db.query(UserModel).filter(UserModel.email == u_info["email"]).first():
            u = UserModel(
                full_name=u_info["full_name"],
                email=u_info["email"],
                password_hash=hash_password("password123"),
                role=u_info["role"],
                department=u_info["department"],
                college_name="AKGEC",
                bio=u_info["bio"],
                mobile_number=u_info["mobile_number"]
            )
            db.add(u)

    db.commit()
    return {"message": f"Successfully seeded {len(added)} past AKGEC projects and demo users", "projects": added}

