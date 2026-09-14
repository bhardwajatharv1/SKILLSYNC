import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Search, 
  Plus, 
  Filter, 
  BookOpen, 
  Layers, 
  CheckCircle2, 
  XCircle, 
  Info, 
  Tag, 
  User, 
  Calendar, 
  FileText, 
  RefreshCw, 
  ArrowRight,
  Database,
  BarChart3,
  Award,
  Lock,
  LogOut,
  LogIn,
  UserPlus,
  Building2,
  Mail,
  Key,
  X,
  Check,
  ChevronRight,
  Phone,
  Edit3,
  Upload,
  Cpu,
  Zap,
  CheckCircle,
  HelpCircle,
  Clock,
  Sparkle,
  Lightbulb,
  FileCheck,
  Users,
  Target,
  Volume2,
  VolumeX,
  Github,
  ExternalLink
} from 'lucide-react';

const STREAMS = [
  "Computer Science & IT",
  "Electronics & Communication",
  "Electrical & Electronics",
  "Mechanical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Aerospace Engineering",
  "Robotics & Automation",
  "Biotechnology"
];

const SUB_DOMAINS = [
  "Artificial Intelligence",
  "Cyber Security",
  "Web Development",
  "Cloud Computing",
  "IoT & Smart Systems",
  "Blockchain & Web3",
  "Data Science & Analytics",
  "Data Mining",
  "Mobile App Development"
];

const TECH_TAGS = [
  "Python", "React", "PyTorch", "TensorFlow", "OpenCV", "Node.js", "FastAPI",
  "Solidity", "Flutter", "Docker", "Kubernetes", "AWS", "C++", "Arduino",
  "Raspberry Pi", "PostgreSQL", "MongoDB", "Tailwind CSS", "Scikit-Learn"
];

const FEATURE_ALGORITHMS = [
  "Face Recognition", "Attendance Tracking", "Sentiment Analysis", "Fraud Detection",
  "Predictive Analytics", "Object Detection", "Encryption & Security", "Real-Time Monitoring",
  "AI Chatbot", "Recommendation System", "Smart Sensing", "Autonomous Navigation",
  "Liveness Verification", "AST Code Parsing", "Load Balancing", "Energy Optimization"
];

export default function App() {
  // Splash Screen State
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const videoRef = useRef(null);

  // Main View State: 'landing', 'repository', 'dashboard', 'faculty'
  const [activeTab, setActiveTab] = useState('landing');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  // Authentication State
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('register'); // 'login', 'register', 'otp'
  
  const [authForm, setAuthForm] = useState({
    full_name: '',
    college_name: 'AKGEC',
    email: '',
    mobile_number: '',
    password: '',
    role: 'Student',
    department: 'Computer Science & IT'
  });
  
  const [otpCode, setOtpCode] = useState(['1', '2', '3', '4', '5', '6']);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // 5-Step Similarity Check Wizard State
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    title: '',
    stream: 'Computer Science & IT',
    sub_domains: ['Artificial Intelligence'],
    tags: ['Python', 'OpenCV'],
    features: ['Face Recognition', 'Attendance Tracking']
  });
  const [customTagInput, setCustomTagInput] = useState('');
  const [wizardValidating, setWizardValidating] = useState(false);
  const [wizardResult, setWizardResult] = useState(null);

  // Repository Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStreamFilter, setSelectedStreamFilter] = useState('All');
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);

  // User Dashboard State
  const [userChecks, setUserChecks] = useState([]);
  const [userBio, setUserBio] = useState('');
  const [editingBio, setEditingBio] = useState(false);
  const [userMobile, setUserMobile] = useState('');

  // Logo fallback state
  const [logoLoaded, setLogoLoaded] = useState(true);

  // Audio State & Handler for Splash Video
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = (e) => {
    if (e) e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted) {
        videoRef.current.play().catch(err => console.log("Audio play error:", err));
      }
    }
  };

  // Project Showcase Upload State
  const [showShowcaseModal, setShowShowcaseModal] = useState(false);
  const [showcaseForm, setShowcaseForm] = useState({
    title: '',
    domain: 'Computer Science & IT',
    sub_domain: 'Artificial Intelligence',
    tech_stack: ['Python', 'React'],
    abstract: '',
    github_link: '',
    live_link: '',
    guide: 'Prof. S. K. Sharma',
    team: 'Student Team'
  });
  const [showcaseTechTagInput, setShowcaseTechTagInput] = useState('');
  const [showcaseUploading, setShowcaseUploading] = useState(false);
  const [showcaseError, setShowcaseError] = useState('');
  const [showcaseSuccess, setShowcaseSuccess] = useState('');
  const [showcaseSimilarityEval, setShowcaseSimilarityEval] = useState(null);

  const handleOpenShowcase = () => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthError('Please sign in or create an account to showcase your project.');
      setShowAuthModal(true);
    } else {
      setShowcaseError('');
      setShowcaseSuccess('');
      setShowcaseSimilarityEval(null);
      setShowShowcaseModal(true);
    }
  };

  const handleToggleShowcaseTag = (tag) => {
    setShowcaseForm(prev => {
      const exists = prev.tech_stack.includes(tag);
      return {
        ...prev,
        tech_stack: exists 
          ? prev.tech_stack.filter(t => t !== tag)
          : [...prev.tech_stack, tag]
      };
    });
  };

  const handleAddCustomShowcaseTag = (e) => {
    if (e.key === 'Enter' && showcaseTechTagInput.trim()) {
      e.preventDefault();
      const newTag = showcaseTechTagInput.trim();
      if (!showcaseForm.tech_stack.includes(newTag)) {
        setShowcaseForm(prev => ({
          ...prev,
          tech_stack: [...prev.tech_stack, newTag]
        }));
      }
      setShowcaseTechTagInput('');
    }
  };

  const handleShowcaseSubmit = async (e) => {
    e.preventDefault();
    setShowcaseError('');
    setShowcaseSuccess('');
    setShowcaseSimilarityEval(null);

    if (!showcaseForm.title.trim()) {
      setShowcaseError('Please enter a project title.');
      return;
    }
    if (!showcaseForm.abstract.trim()) {
      setShowcaseError('Please enter a project abstract/description.');
      return;
    }
    if (showcaseForm.tech_stack.length === 0) {
      setShowcaseError('Please select or add at least one tech stack tag.');
      return;
    }

    setShowcaseUploading(true);
    try {
      const res = await fetch('/api/projects/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...showcaseForm,
          user_email: currentUser?.email || 'student@akgec.ac.in'
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setShowcaseError(data.detail || 'Failed to upload project showcase.');
        if (data.detail && data.detail.includes('Duplicate')) {
          setShowcaseSimilarityEval({
            status: 'RED',
            title: 'Duplicate Submission Blocked',
            message: data.detail
          });
        }
        return;
      }

      setShowcaseSuccess('Project successfully uploaded to ORIGINIX Showcase!');
      setShowcaseSimilarityEval(data.similarity_eval);
      fetchProjects();
    } catch (err) {
      setShowcaseError('Network error while uploading project showcase.');
    } finally {
      setShowcaseUploading(false);
    }
  };

  // Handle Splash Screen Video End / Timeout Fallback
  const handleSplashEnd = () => {
    if (splashFading) return;
    setSplashFading(true);
    setTimeout(() => {
      setShowSplash(false);
    }, 600);
  };

  // Fallback Timer to hide splash if video takes too long or autoPlay is blocked
  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      if (showSplash) {
        handleSplashEnd();
      }
    }, 12000); // 12 seconds max duration fallback

    return () => clearTimeout(fallbackTimer);
  }, [showSplash]);

  // Check stored user session on mount
  useEffect(() => {
    const saved = localStorage.getItem('originix_user');
    if (saved) {
      try {
        const u = JSON.parse(saved);
        setCurrentUser(u);
        setUserBio(u.bio || 'AKGEC Tech Enthusiast & Final Year Project Scholar.');
        setUserMobile(u.mobile_number || '+91 98765 43210');
      } catch (e) {
        localStorage.removeItem('originix_user');
      }
    }
    fetchProjects();
  }, []);

  // Fetch projects when filters change
  useEffect(() => {
    fetchProjects();
  }, [selectedStreamFilter, searchQuery]);

  // Fetch user checks history if logged in
  useEffect(() => {
    if (currentUser?.email) {
      fetchUserChecks(currentUser.email);
    }
  }, [currentUser]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      let url = '/api/projects?';
      if (selectedStreamFilter && selectedStreamFilter !== 'All') {
        url += `domain=${encodeURIComponent(selectedStreamFilter)}&`;
      }
      if (searchQuery) {
        url += `search=${encodeURIComponent(searchQuery)}`;
      }
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserChecks = async (email) => {
    try {
      const res = await fetch(`/api/user/checks?email=${encodeURIComponent(email)}`);
      if (res.ok) {
        const data = await res.json();
        setUserChecks(data);
      }
    } catch (err) {
      console.error("Failed to fetch user checks:", err);
    }
  };

  const triggerSeedData = async () => {
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      if (res.ok) {
        fetchProjects();
      }
    } catch (err) {
      console.error("Failed to seed data:", err);
    }
  };

  // Auth Handling with Direct Account Creation & Login
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const emailClean = authForm.email.trim().toLowerCase();

    if (!emailClean || !emailClean.includes('@') || !emailClean.includes('.')) {
      setAuthError('Please enter a valid email address (e.g. name@example.com)');
      return;
    }

    if (!authForm.full_name.trim()) {
      setAuthError('Please enter your Full Name.');
      return;
    }

    if (!authForm.password || authForm.password.length < 4) {
      setAuthError('Please enter a password with at least 4 characters.');
      return;
    }

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: authForm.full_name.trim(),
          email: emailClean,
          password: authForm.password,
          college_name: authForm.college_name || 'AKGEC',
          mobile_number: authForm.mobile_number || '',
          role: authForm.role || 'Student',
          department: authForm.department || 'Computer Science & IT'
        })
      });
      const data = await res.json();

      if (!res.ok) {
        setAuthError(data.detail || 'Registration failed.');
        return;
      }

      setCurrentUser(data.user);
      localStorage.setItem('originix_user', JSON.stringify(data.user));
      setAuthSuccess(`Account created! Welcome, ${data.user.full_name || 'Scholar'}!`);
      setTimeout(() => {
        setShowAuthModal(false);
        setActiveTab('dashboard');
      }, 600);
    } catch (err) {
      setAuthError('Network error while registering account.');
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const emailClean = authForm.email.trim().toLowerCase();

    if (!emailClean || !emailClean.includes('@')) {
      setAuthError('Please enter a valid email address.');
      return;
    }

    if (!authForm.password) {
      setAuthError('Please enter your password.');
      return;
    }

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailClean,
          password: authForm.password
        })
      });
      const data = await res.json();

      if (!res.ok) {
        setAuthError(data.detail || 'Invalid email or password.');
        return;
      }

      setCurrentUser(data.user);
      localStorage.setItem('originix_user', JSON.stringify(data.user));
      setAuthSuccess(`Welcome back, ${data.user.full_name || 'Scholar'}!`);
      setTimeout(() => {
        setShowAuthModal(false);
        setActiveTab('dashboard');
      }, 500);
    } catch (err) {
      setAuthError('Network error during login.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('originix_user');
    setActiveTab('landing');
  };

  const handleUpdateBio = async () => {
    if (!currentUser) return;
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: currentUser.email,
          bio: userBio,
          mobile_number: userMobile
        })
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        localStorage.setItem('originix_user', JSON.stringify(data.user));
        setEditingBio(false);
      }
    } catch (err) {
      console.error("Failed to update profile bio:", err);
    }
  };

  // Open 5-Step Similarity Check Wizard
  const openWizardWithTitle = (initialTitle = '') => {
    setWizardData({
      title: initialTitle,
      stream: 'Computer Science & IT',
      sub_domains: ['Artificial Intelligence'],
      tags: ['Python', 'OpenCV'],
      features: ['Face Recognition', 'Attendance Tracking']
    });
    setWizardStep(1);
    setWizardResult(null);
    setShowWizard(true);
  };

  // Execute 5-Step Similarity Check
  const executeSimilarityCheck = async () => {
    setWizardValidating(true);
    try {
      const res = await fetch('/api/validate-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: wizardData.title || 'Untitled Innovation Project',
          domain: wizardData.stream,
          sub_domains: wizardData.sub_domains,
          tags: wizardData.tags,
          features: wizardData.features,
          user_email: currentUser?.email || null
        })
      });
      if (res.ok) {
        const result = await res.json();
        setWizardResult(result);
        if (currentUser?.email) {
          fetchUserChecks(currentUser.email);
        }
      }
    } catch (err) {
      console.error("Failed to execute similarity check:", err);
    } finally {
      setWizardValidating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-500 selection:text-white">
      
      {/* 1. SPLASH / ARRIVAL ANIMATION OVERLAY */}
      {showSplash && (
        <div 
          onClick={toggleAudio}
          className={`fixed inset-0 z-50 bg-slate-950 flex items-center justify-center transition-opacity duration-700 relative overflow-hidden cursor-pointer ${
            splashFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {/* Top Controls: Sound Toggle & Skip Intro */}
          <div className="absolute top-6 right-6 z-30 flex items-center gap-3">
            <button
              onClick={toggleAudio}
              className="px-4 py-2 rounded-full bg-blue-600/90 hover:bg-blue-500 text-white text-xs font-bold backdrop-blur-md border border-white/30 transition-all flex items-center gap-1.5 shadow-lg"
              title="Toggle Audio"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span>Unmute Sound</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-300" />
                  <span>Sound On</span>
                </>
              )}
            </button>

            <button
              onClick={handleSplashEnd}
              className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/40 text-white text-xs font-bold backdrop-blur-md border border-white/30 transition-all flex items-center gap-1.5"
            >
              Skip Intro →
            </button>
          </div>

          {/* Video Player - Full Logo Visibility with object-contain */}
          <video
            ref={videoRef}
            src="/arrival.mp4"
            autoPlay
            muted={isMuted}
            playsInline
            onEnded={handleSplashEnd}
            onError={() => {
              if (videoRef.current && videoRef.current.src.includes('arrival.mp4')) {
                videoRef.current.src = '/arrival.mp4.mp4';
              } else {
                handleSplashEnd();
              }
            }}
            className="w-full h-full object-contain max-h-screen max-w-7xl mx-auto"
          />

          {/* Brand Overlay at Bottom of Video */}
          <div className="absolute bottom-10 left-10 z-20 text-white flex items-center gap-3 bg-black/50 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center font-bold">✓</div>
            <div>
              <div className="font-extrabold text-lg tracking-tight">ORIGINIX</div>
              <div className="text-[10px] text-slate-300 uppercase tracking-widest">AKGEC Project Portal</div>
            </div>
          </div>
        </div>
      )}

      {/* 2. HEADER NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo & Title */}
          <div 
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            {logoLoaded ? (
              <img 
                src="/logo.png" 
                alt="Originix Logo" 
                onError={() => {
                  // Fallback if logo.png is logo.png.png
                  setLogoLoaded(true);
                }}
                className="h-10 w-auto object-contain group-hover:scale-105 transition-transform" 
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-md">
                ✓
              </div>
            )}
            
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black tracking-tight text-slate-900">
                Originix
              </span>
            </div>
          </div>

          {/* Header Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => setActiveTab('landing')}
              className={`relative py-2 text-sm font-semibold transition-colors ${
                activeTab === 'landing' 
                  ? 'text-blue-600 font-bold' 
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Home
              {activeTab === 'landing' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => openWizardWithTitle()}
              className="py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              Check Project
            </button>

            <button
              onClick={handleOpenShowcase}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" />
              Showcase Project
            </button>

            <button
              onClick={() => setActiveTab('repository')}
              className={`relative py-2 text-sm font-semibold transition-colors ${
                activeTab === 'repository' 
                  ? 'text-blue-600 font-bold' 
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Repository
              {activeTab === 'repository' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => {
                if (!currentUser) {
                  setAuthMode('login');
                  setShowAuthModal(true);
                } else {
                  setActiveTab('dashboard');
                }
              }}
              className={`relative py-2 text-sm font-semibold transition-colors ${
                activeTab === 'dashboard' 
                  ? 'text-blue-600 font-bold' 
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Dashboard
              {activeTab === 'dashboard' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('faculty')}
              className={`relative py-2 text-sm font-semibold transition-colors ${
                activeTab === 'faculty' 
                  ? 'text-blue-600 font-bold' 
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Faculty Portal
              {activeTab === 'faculty' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>
          </nav>

          {/* Auth Actions */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors text-xs font-bold text-slate-800"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                    {currentUser.full_name?.charAt(0) || 'S'}
                  </div>
                  <span className="max-w-[120px] truncate">{currentUser.full_name}</span>
                </button>

                <button
                  onClick={handleLogout}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                    setShowAuthModal(true);
                  }}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-blue-600 hover:bg-slate-50 transition-colors"
                >
                  Login
                </button>

                <button
                  onClick={() => {
                    setAuthMode('register');
                    setAuthError('');
                    setShowAuthModal(true);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-all flex items-center gap-2"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

        </div>
      </header>

      {/* MAIN VIEW CONTENT */}
      <main className="flex-1">

        {/* VIEW 1: LANDING PAGE */}
        {activeTab === 'landing' && (
          <div className="space-y-16 pb-20">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-slate-50/50 pt-10 pb-16 border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  
                  {/* Left Column */}
                  <div className="lg:col-span-7 space-y-6">
                    
                    {/* Student & Faculty Badge */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wide">
                      <Check className="w-4 h-4 text-blue-600 stroke-[3]" />
                      Built for Students &amp; Faculty
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
                      Check Your Project Before You <span className="text-blue-600">Submit</span>
                    </h1>

                    <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                      Originix helps you verify your project idea against our repository of previous projects and discover better alternatives before faculty submission.
                    </p>

                    {/* Search Bar Input */}
                    <div className="p-2 rounded-2xl bg-white border border-slate-200 focus-within:border-blue-600 shadow-lg shadow-slate-200/50 flex items-center gap-2 transition-all">
                      <Search className="w-5 h-5 text-blue-600 ml-3 shrink-0" />
                      <input 
                        type="text"
                        placeholder="Enter project title or keywords..."
                        className="flex-1 bg-transparent border-none text-slate-900 placeholder:text-slate-400 focus:outline-none text-sm font-medium"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && e.target.value.trim()) {
                            openWizardWithTitle(e.target.value.trim());
                          }
                        }}
                      />
                      <button
                        onClick={(e) => {
                          const val = e.currentTarget.previousElementSibling.value;
                          openWizardWithTitle(val);
                        }}
                        className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm transition-all"
                      >
                        Check Project
                      </button>
                    </div>

                    {/* Try Searches Like Chips */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-xs font-bold text-slate-500">Try searches like:</span>
                      {[
                        'AI Attendance System',
                        'Smart Health Tracker',
                        'E-Commerce Website'
                      ].map((chip, idx) => (
                        <button
                          key={idx}
                          onClick={() => openWizardWithTitle(chip)}
                          className="px-3.5 py-1.5 rounded-full bg-white hover:bg-blue-50 text-blue-600 text-xs font-semibold border border-blue-100 shadow-2xs transition-colors"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    {/* 3 Key Metrics */}
                    <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/60">
                      <div className="flex items-start gap-3">
                        <Zap className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-bold text-slate-900 text-sm">Instant Results</div>
                          <div className="text-xs text-slate-500">Get results in seconds</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Search className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-bold text-slate-900 text-sm">Smart Matching</div>
                          <div className="text-xs text-slate-500">AI-powered similarity check</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Lightbulb className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-bold text-slate-900 text-sm">Better Suggestions</div>
                          <div className="text-xs text-slate-500">Alternative ideas &amp; titles</div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Right Column: 3 Simple Steps Card */}
                  <div className="lg:col-span-5">
                    <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl shadow-slate-200/40 space-y-8 relative overflow-hidden">

                      <div className="text-center space-y-2">
                        <h3 className="text-2xl font-bold text-slate-900">
                          3 Simple Steps to Use <span className="text-blue-600">Originix</span>
                        </h3>
                        <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto" />
                      </div>

                      <div className="space-y-6 relative z-10">
                        
                        {/* Step 1 */}
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            <Search className="w-6 h-6" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">1</span>
                              <h4 className="font-bold text-slate-900 text-sm">Enter Your Project Idea</h4>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Type your project title, keywords, or a short description in the search box.
                            </p>
                          </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <FileCheck className="w-6 h-6" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">2</span>
                              <h4 className="font-bold text-slate-900 text-sm">Get Similarity Results</h4>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Originix scans our repository and shows matching or similar existing projects.
                            </p>
                          </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                            <Lightbulb className="w-6 h-6" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs">3</span>
                              <h4 className="font-bold text-slate-900 text-sm">Discover Better Ideas</h4>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              If similar projects exist, get alternative suggestions to make your idea unique.
                            </p>
                          </div>
                        </div>

                      </div>

                      {/* Bottom Blue Badge */}
                      <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold text-center flex items-center justify-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-blue-600" />
                        Make smarter choices. Avoid rejections. Save time.
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* FEATURE BANNER (4 Feature Cards matching mockup) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Database className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Large Repository</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Thousands of projects from previous batches
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Secure &amp; Reliable</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Data verified and managed by faculty coordinators
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Student Friendly</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Designed to save time and reduce rejections
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Better Approval Rate</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Increase chances of project approval with unique ideas
                    </p>
                  </div>
                </div>

              </div>
            </section>

          </div>
        )}

        {/* VIEW 2: REPOSITORY VIEW */}
        {activeTab === 'repository' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <h2 className="text-3xl font-black text-slate-900">AKGEC Project Repository</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Explore approved senior year projects, technologies, and faculty guides.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={triggerSeedData}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Re-seed Projects
                </button>

                <button
                  onClick={() => openWizardWithTitle()}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-md flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Check New Idea
                </button>
              </div>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 relative">
                <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects by title, description, or tech stack..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none text-sm"
                />
              </div>

              <div className="md:col-span-5 flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-xs font-semibold text-slate-400 shrink-0">Stream:</span>
                <select
                  value={selectedStreamFilter}
                  onChange={(e) => setSelectedStreamFilter(e.target.value)}
                  className="w-full py-3 px-3 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-600 focus:outline-none"
                >
                  <option value="All">All Streams</option>
                  {STREAMS.map((s, idx) => (
                    <option key={idx} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Projects Grid */}
            {loading ? (
              <div className="py-16 text-center text-slate-400">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto text-blue-600" />
                <p className="mt-2 text-sm">Loading repository entries...</p>
              </div>
            ) : projects.length === 0 ? (
              <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-bold text-slate-800">No Projects Found</h3>
                <p className="text-xs text-slate-500">Try clearing search filters or seed the database.</p>
                <button
                  onClick={triggerSeedData}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold"
                >
                  Seed Sample Projects
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all flex flex-col justify-between space-y-4 cursor-pointer"
                    onClick={() => setSelectedProjectModal(proj)}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold">
                          {proj.domain}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {proj.year}
                        </span>
                      </div>

                      <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2">
                        {proj.title}
                      </h3>

                      <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tags.slice(0, 4).map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold">
                            #{t}
                          </span>
                        ))}
                        {proj.tags.length > 4 && (
                          <span className="text-[10px] text-slate-400 font-bold">
                            +{proj.tags.length - 4} more
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                        <span className="font-medium">Guide: {proj.guide}</span>
                        <span className="text-blue-600 font-semibold flex items-center gap-1">
                          Details <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* VIEW 3: USER PROFILE DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            
            {!currentUser ? (
              <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-4">
                <Lock className="w-12 h-12 text-slate-400 mx-auto" />
                <h3 className="text-2xl font-bold text-slate-800">Authentication Required</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Please log in or create an account to view your personalized scholar dashboard.
                </p>
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setShowAuthModal(true);
                  }}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
                >
                  Sign In / Register
                </button>
              </div>
            ) : (
              <>
                {/* User Profile Header Card */}
                <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl space-y-6 relative overflow-hidden">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    
                    <div className="flex items-center gap-5">
                      {/* Avatar Placeholder */}
                      <div className="relative group cursor-pointer">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 text-white flex items-center justify-center text-3xl font-black shadow-lg shadow-blue-500/20">
                          {currentUser.full_name?.charAt(0) || 'S'}
                        </div>
                        <div className="absolute inset-0 rounded-2xl bg-slate-900/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Upload className="w-6 h-6" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h2 className="text-2xl font-extrabold text-slate-900">
                            {currentUser.full_name}
                          </h2>
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                            {currentUser.role || 'Student'}
                          </span>
                        </div>

                        <p className="text-sm text-blue-600 font-medium flex items-center gap-1.5">
                          <Mail className="w-4 h-4" /> {currentUser.email}
                        </p>

                        <p className="text-xs text-slate-500 font-medium flex items-center gap-3">
                          <span><Building2 className="w-3.5 h-3.5 inline mr-1" />{currentUser.college_name || 'AKGEC'}</span>
                          <span>•</span>
                          <span>{currentUser.department || 'Computer Science & IT'}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setEditingBio(!editingBio)}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      {editingBio ? 'Cancel Editing' : 'Edit Profile'}
                    </button>

                  </div>

                  {/* Bio & Contact Details */}
                  {editingBio ? (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">About Bio</label>
                        <textarea 
                          rows={2}
                          value={userBio}
                          onChange={(e) => setUserBio(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-blue-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Mobile Number</label>
                        <input 
                          type="text"
                          value={userMobile}
                          onChange={(e) => setUserMobile(e.target.value)}
                          className="w-full p-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-blue-600"
                        />
                      </div>
                      <button
                        onClick={handleUpdateBio}
                        className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold"
                      >
                        Save Profile Updates
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-slate-600">
                      <div>
                        <span className="font-bold text-slate-800">Bio: </span>
                        {userBio || "Final Year Project Scholar at Ajay Kumar Garg Engineering College."}
                      </div>
                      <div className="shrink-0 font-medium text-slate-500">
                        <Phone className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                        {userMobile || "+91 98765 43210"}
                      </div>
                    </div>
                  )}

                </div>

                {/* Saved Checks & Submission History */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900">
                      Your Project Check History ({userChecks.length})
                    </h3>

                    <button
                      onClick={() => openWizardWithTitle()}
                      className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      New Similarity Check
                    </button>
                  </div>

                  {userChecks.length === 0 ? (
                    <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 space-y-2">
                      <Clock className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-sm font-semibold">No project checks performed yet.</p>
                      <p className="text-xs text-slate-400">Click "New Similarity Check" to evaluate your project idea.</p>
                    </div>
                  ) : (
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              <th className="py-3.5 px-4">Project Title</th>
                              <th className="py-3.5 px-4">Stream</th>
                              <th className="py-3.5 px-4">Similarity Score</th>
                              <th className="py-3.5 px-4">Status</th>
                              <th className="py-3.5 px-4">Date</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-xs">
                            {userChecks.map((item) => (
                              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                <td className="py-3.5 px-4 font-bold text-slate-900">
                                  {item.title}
                                </td>
                                <td className="py-3.5 px-4 text-slate-600 font-medium">
                                  {item.stream}
                                </td>
                                <td className="py-3.5 px-4 font-extrabold">
                                  {item.similarity_score}%
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                    item.status === 'GREEN' 
                                      ? 'bg-emerald-100 text-emerald-700' 
                                      : item.status === 'YELLOW'
                                      ? 'bg-amber-100 text-amber-700'
                                      : 'bg-red-100 text-red-700'
                                  }`}>
                                    {item.status} ({item.status_title || 'Validated'})
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-slate-400 font-medium">
                                  {item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Today'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                </div>
              </>
            )}

          </div>
        )}

        {/* VIEW 4: FACULTY PORTAL */}
        {activeTab === 'faculty' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="border-b border-slate-200 pb-6">
              <h2 className="text-3xl font-extrabold text-slate-900">AKGEC Faculty Guide Portal</h2>
              <p className="text-sm text-slate-500 mt-1">
                Review submitted student project synopsis, similarity reports, and issue final approvals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase">Pending Synopsis Reviews</div>
                <div className="text-3xl font-black text-amber-600">12</div>
                <p className="text-xs text-slate-500">Requires faculty guide sign-off</p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase">Approved Projects</div>
                <div className="text-3xl font-black text-emerald-600">148</div>
                <p className="text-xs text-slate-500">Indexed in AKGEC repository</p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase">Duplicate Flagged</div>
                <div className="text-3xl font-black text-red-600">4</div>
                <p className="text-xs text-slate-500">Returned to student team for revision</p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-slate-200 text-center space-y-4">
              <Award className="w-12 h-12 text-blue-600 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900">Faculty Guide Sync Dashboard</h3>
              <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
                Faculty members can log in with their credentials to review and approve student project synopses directly from this panel.
              </p>
            </div>
          </div>
        )}

      </main>

      {/* 3. SIGN-UP / AUTHENTICATION & OTP MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative animate-in fade-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-1.5">
                  <span className="text-blue-400">✓</span> Originix Auth
                </h3>
                <p className="text-xs text-slate-400">Institutional AKGEC Student Access</p>
              </div>
              <button 
                onClick={() => setShowAuthModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">

              {/* Mode Tabs */}
              {authMode !== 'otp' && (
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                  <button
                    onClick={() => { setAuthMode('login'); setAuthError(''); }}
                    className={`py-2 rounded-lg transition-all ${
                      authMode === 'login' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => { setAuthMode('register'); setAuthError(''); }}
                    className={`py-2 rounded-lg transition-all ${
                      authMode === 'register' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    Register
                  </button>
                </div>
              )}

              {/* Error Message Display */}
              {authError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Success Message Display */}
              {authSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{authSuccess}</span>
                </div>
              )}

              {/* REGISTER FORM */}
              {authMode === 'register' && (
                <form onSubmit={handleRegisterSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sachin Kumar"
                      value={authForm.full_name}
                      onChange={(e) => setAuthForm({ ...authForm, full_name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com (or @akgec.ac.in)"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">College / Institute</label>
                      <input
                        type="text"
                        placeholder="AKGEC"
                        value={authForm.college_name}
                        onChange={(e) => setAuthForm({ ...authForm, college_name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Role</label>
                      <select
                        value={authForm.role}
                        onChange={(e) => setAuthForm({ ...authForm, role: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none bg-white"
                      >
                        <option value="Student">Student</option>
                        <option value="Faculty Guide">Faculty Guide</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Department</label>
                    <select
                      value={authForm.department}
                      onChange={(e) => setAuthForm({ ...authForm, department: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none bg-white"
                    >
                      {STREAMS.map(stream => (
                        <option key={stream} value={stream}>{stream}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Mobile (Optional)</label>
                      <input
                        type="text"
                        placeholder="+91 9876543210"
                        value={authForm.mobile_number}
                        onChange={(e) => setAuthForm({ ...authForm, mobile_number: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={authForm.password}
                        onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Create Account & Sign In <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => { setAuthMode('login'); setAuthError(''); }}
                      className="text-xs text-slate-500 hover:text-blue-600 font-medium transition-colors"
                    >
                      Already have an account? <span className="font-bold text-blue-600">Sign In</span>
                    </button>
                  </div>
                </form>
              )}

              {/* LOGIN FORM */}
              {authMode === 'login' && (
                <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={authForm.password}
                      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <LogIn className="w-4 h-4" /> Sign In
                  </button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => { setAuthMode('register'); setAuthError(''); }}
                      className="text-xs text-slate-500 hover:text-blue-600 font-medium transition-colors"
                    >
                      Don't have an account? <span className="font-bold text-blue-600">Create Account</span>
                    </button>
                  </div>
                </form>
              )}

            </div>

          </div>
        </div>
      )}

      {/* 5. 5-STEP PROJECT SIMILARITY CHECK WIZARD MODAL */}
      {showWizard && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative flex flex-col max-h-[90vh]">
            
            {/* Wizard Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  5-Step Project Similarity Check
                </h3>
                <p className="text-xs text-slate-400">Step {wizardStep} of 5</p>
              </div>
              <button 
                onClick={() => setShowWizard(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Wizard Step Progress Bar */}
            <div className="w-full bg-slate-100 h-1.5 shrink-0">
              <div 
                className="bg-blue-600 h-full transition-all duration-300"
                style={{ width: `${(wizardStep / 5) * 100}%` }}
              />
            </div>

            {/* Wizard Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">

              {/* STEP 1: Title Entry & Stream Selection */}
              {wizardStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Step 1: Project Title &amp; Engineering Stream</h4>
                    <p className="text-xs text-slate-500 mt-1">Enter your proposed project title and primary discipline.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Project Title</label>
                      <input
                        type="text"
                        placeholder="e.g. Smart Attendance System using Face Recognition"
                        value={wizardData.title}
                        onChange={(e) => setWizardData({ ...wizardData, title: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Main Engineering Stream</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {STREAMS.map((s, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setWizardData({ ...wizardData, stream: s })}
                            className={`p-3 rounded-xl text-xs font-bold border text-left transition-all ${
                              wizardData.stream === s
                                ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-xs'
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Sub-domain / Branch Focus */}
              {wizardStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Step 2: Sub-domain / Branch Focus</h4>
                    <p className="text-xs text-slate-500 mt-1">Select sub-domains that define your research area.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SUB_DOMAINS.map((sub, idx) => {
                      const isSelected = wizardData.sub_domains.includes(sub);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            const updated = isSelected
                              ? wizardData.sub_domains.filter((item) => item !== sub)
                              : [...wizardData.sub_domains, sub];
                            setWizardData({ ...wizardData, sub_domains: updated });
                          }}
                          className={`p-3.5 rounded-xl text-xs font-bold border text-left flex items-center justify-between transition-all ${
                            isSelected
                              ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span>{sub}</span>
                          {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: Technology & Framework Tags */}
              {wizardStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Step 3: Technology &amp; Framework Tags</h4>
                    <p className="text-xs text-slate-500 mt-1">Select programming languages, frameworks, or cloud platforms.</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {TECH_TAGS.map((t, idx) => {
                      const isSelected = wizardData.tags.includes(t);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            const updated = isSelected
                              ? wizardData.tags.filter((item) => item !== t)
                              : [...wizardData.tags, t];
                            setWizardData({ ...wizardData, tags: updated });
                          }}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                            isSelected
                              ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                              : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          #{t}
                        </button>
                      );
                    })}
                  </div>

                  {/* Add Custom Tag */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add custom technology tag..."
                      value={customTagInput}
                      onChange={(e) => setCustomTagInput(e.target.value)}
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (customTagInput.trim() && !wizardData.tags.includes(customTagInput.trim())) {
                          setWizardData({ ...wizardData, tags: [...wizardData.tags, customTagInput.trim()] });
                          setCustomTagInput('');
                        }
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold"
                    >
                      Add Tag
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Core Functional Features & Algorithms */}
              {wizardStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Step 4: Core Functional Features &amp; Algorithms</h4>
                    <p className="text-xs text-slate-500 mt-1">Choose core modules or algorithms present in your project.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {FEATURE_ALGORITHMS.map((feat, idx) => {
                      const isSelected = wizardData.features.includes(feat);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            const updated = isSelected
                              ? wizardData.features.filter((item) => item !== feat)
                              : [...wizardData.features, feat];
                            setWizardData({ ...wizardData, features: updated });
                          }}
                          className={`p-3 rounded-xl text-xs font-bold border text-left flex items-center justify-between transition-all ${
                            isSelected
                              ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span>{feat}</span>
                          {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5: Final Review & Similarity Execution */}
              {wizardStep === 5 && (
                <div className="space-y-6">
                  
                  {!wizardResult ? (
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">Step 5: Final Review &amp; Execution</h4>
                        <p className="text-xs text-slate-500 mt-1">Review your selections before running the similarity check engine.</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                        <div>
                          <span className="font-bold text-slate-500">Project Title: </span>
                          <span className="font-extrabold text-slate-900">{wizardData.title || 'Untitled Project'}</span>
                        </div>

                        <div>
                          <span className="font-bold text-slate-500">Main Stream: </span>
                          <span className="font-bold text-blue-600">{wizardData.stream}</span>
                        </div>

                        <div>
                          <span className="font-bold text-slate-500">Sub-domains: </span>
                          <span className="font-medium text-slate-700">{wizardData.sub_domains.join(', ')}</span>
                        </div>

                        <div>
                          <span className="font-bold text-slate-500">Technologies: </span>
                          <span className="font-medium text-slate-700">{wizardData.tags.join(', ')}</span>
                        </div>

                        <div>
                          <span className="font-bold text-slate-500">Features/Algorithms: </span>
                          <span className="font-medium text-slate-700">{wizardData.features.join(', ')}</span>
                        </div>
                      </div>

                      <button
                        onClick={executeSimilarityCheck}
                        disabled={wizardValidating}
                        className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                      >
                        {wizardValidating ? (
                          <>
                            <RefreshCw className="w-5 h-5 animate-spin" />
                            Evaluating Similarity Engine...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-5 h-5" />
                            Execute Similarity Check Now
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    
                    /* HIGH-IMPACT SIMILARITY RESULT CARD */
                    <div className="space-y-6 animate-in fade-in duration-300">
                      
                      {/* Result Banner */}
                      <div className={`p-6 rounded-2xl border ${
                        wizardResult.status === 'GREEN'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : wizardResult.status === 'YELLOW'
                          ? 'bg-amber-50 border-amber-200 text-amber-900'
                          : 'bg-red-50 border-red-200 text-red-900'
                      } space-y-3`}>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {wizardResult.status === 'GREEN' && <ShieldCheck className="w-7 h-7 text-emerald-600" />}
                            {wizardResult.status === 'YELLOW' && <AlertTriangle className="w-7 h-7 text-amber-600" />}
                            {wizardResult.status === 'RED' && <ShieldAlert className="w-7 h-7 text-red-600" />}
                            <h4 className="text-lg font-black">{wizardResult.status_title}</h4>
                          </div>

                          <div className="text-right">
                            <span className="text-2xl font-black">{wizardResult.max_similarity}%</span>
                            <span className="block text-[10px] uppercase tracking-wider font-bold">Similarity</span>
                          </div>
                        </div>

                        <p className="text-xs leading-relaxed font-medium">
                          {wizardResult.status_message}
                        </p>
                      </div>

                      {/* Matching Past Senior Projects */}
                      {wizardResult.all_matches?.length > 0 && (
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Matching Past Senior Projects ({wizardResult.all_matches.length})
                          </h5>

                          <div className="space-y-2">
                            {wizardResult.all_matches.map((m, idx) => (
                              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                                <div>
                                  <div className="font-bold text-slate-900">{m.title}</div>
                                  <div className="text-[11px] text-slate-500">{m.domain}</div>
                                </div>
                                <span className="font-black text-slate-700">{m.similarity}% Match</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Recommended Distinct Alternative Tags */}
                      {wizardResult.suggested_tags?.length > 0 && (
                        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 space-y-2">
                          <h5 className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-blue-600" />
                            Recommended Unique Modules to Add:
                          </h5>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {wizardResult.suggested_tags.map((st, idx) => (
                              <span key={idx} className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                                + {st}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  )}

                </div>
              )}

            </div>

            {/* Wizard Navigation Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0">
              <button
                type="button"
                disabled={wizardStep === 1}
                onClick={() => setWizardStep(wizardStep - 1)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 disabled:opacity-30"
              >
                Back
              </button>

              {wizardStep < 5 && (
                <button
                  type="button"
                  onClick={() => setWizardStep(wizardStep + 1)}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20"
                >
                  Next Step →
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* PROJECT DETAILS MODAL */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 space-y-6 relative">
            <button 
              onClick={() => setSelectedProjectModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                  {selectedProjectModal.domain}
                </span>
                {selectedProjectModal.is_showcase && (
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" /> Showcase Entry
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                {selectedProjectModal.title}
              </h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedProjectModal.description || selectedProjectModal.abstract}
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 space-y-2 text-xs">
              <div><span className="font-bold">Faculty Guide:</span> {selectedProjectModal.guide}</div>
              <div><span className="font-bold">Student Team:</span> {selectedProjectModal.team}</div>
              <div><span className="font-bold">Academic Year:</span> {selectedProjectModal.year}</div>
              {selectedProjectModal.submitted_by && (
                <div><span className="font-bold">Submitted By:</span> {selectedProjectModal.submitted_by}</div>
              )}
            </div>

            {(selectedProjectModal.github_link || selectedProjectModal.live_link) && (
              <div className="flex items-center gap-3 pt-2">
                {selectedProjectModal.github_link && (
                  <a
                    href={selectedProjectModal.github_link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" /> GitHub Repository
                  </a>
                )}
                {selectedProjectModal.live_link && (
                  <a
                    href={selectedProjectModal.live_link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo Link
                  </a>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {selectedProjectModal.tags.map((t, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-xs font-semibold">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SHOWCASE PROJECT UPLOAD MODAL */}
      {showShowcaseModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 md:p-8 space-y-6 relative my-8">
            <button 
              onClick={() => setShowShowcaseModal(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> ORIGINIX Showcase
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                Showcase Your Student Project
              </h3>
              <p className="text-xs text-slate-500">
                Publish your project to the official AKGEC repository for faculty recognition and originality checks.
              </p>
            </div>

            {/* Error & Similarity Alert */}
            {showcaseError && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-red-700">
                  <ShieldAlert className="w-5 h-5" />
                  <span>{showcaseError}</span>
                </div>
              </div>
            )}

            {/* Success Alert */}
            {showcaseSuccess && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-700">
                  <ShieldCheck className="w-5 h-5" />
                  <span>{showcaseSuccess}</span>
                </div>
                {showcaseSimilarityEval && (
                  <div className="text-[11px] text-emerald-800 pt-1">
                    Similarity evaluation score: <strong>{showcaseSimilarityEval.max_similarity}%</strong> (Status: {showcaseSimilarityEval.status_title})
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleShowcaseSubmit} className="space-y-5">
              
              {/* Project Title */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Smart IoT Solar Tracking & Power Optimizer"
                  value={showcaseForm.title}
                  onChange={e => setShowcaseForm({ ...showcaseForm, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Stream & Sub-domain */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Engineering Stream / Domain *
                  </label>
                  <select
                    value={showcaseForm.domain}
                    onChange={e => setShowcaseForm({ ...showcaseForm, domain: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    {STREAMS.map((s, idx) => (
                      <option key={idx} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Sub-Domain / Specialization
                  </label>
                  <select
                    value={showcaseForm.sub_domain}
                    onChange={e => setShowcaseForm({ ...showcaseForm, sub_domain: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    {SUB_DOMAINS.map((sd, idx) => (
                      <option key={idx} value={sd}>{sd}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tech Stack Selectable Tags */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Tech Stack &amp; Technologies *
                </label>
                <div className="flex flex-wrap gap-1.5 p-3 rounded-2xl bg-slate-50 border border-slate-200 max-h-32 overflow-y-auto">
                  {TECH_TAGS.map((tag, idx) => {
                    const selected = showcaseForm.tech_stack.includes(tag);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleToggleShowcaseTag(tag)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          selected
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-400'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '} {tag}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Tech Tag Input */}
                <input
                  type="text"
                  placeholder="Type custom tech tag and press Enter..."
                  value={showcaseTechTagInput}
                  onChange={e => setShowcaseTechTagInput(e.target.value)}
                  onKeyDown={handleAddCustomShowcaseTag}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Abstract / Project Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Project Abstract / Description *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your project's technical architecture, algorithms, and key deliverables..."
                  value={showcaseForm.abstract}
                  onChange={e => setShowcaseForm({ ...showcaseForm, abstract: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
                />
              </div>

              {/* Links: GitHub & Live Demo */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Github className="w-3.5 h-3.5" /> GitHub Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/user/project-repo"
                    value={showcaseForm.github_link}
                    onChange={e => setShowcaseForm({ ...showcaseForm, github_link: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <ExternalLink className="w-3.5 h-3.5" /> Live Demo URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://project-demo.vercel.app"
                    value={showcaseForm.live_link}
                    onChange={e => setShowcaseForm({ ...showcaseForm, live_link: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Team Members & Guide */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Student Team Members
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma, Ananya Verma"
                    value={showcaseForm.team}
                    onChange={e => setShowcaseForm({ ...showcaseForm, team: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Faculty Guide
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Prof. S. K. Verma"
                    value={showcaseForm.guide}
                    onChange={e => setShowcaseForm({ ...showcaseForm, guide: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowShowcaseModal(false)}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={showcaseUploading}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {showcaseUploading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Evaluating &amp; Publishing...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Publish Project Showcase
                    </>
                  )}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Originix Logo" className="h-6 w-auto brightness-200" />
            <span className="font-bold text-white text-base">ORIGINIX</span>
            <span>— Ajay Kumar Garg Engineering College (AKGEC)</span>
          </div>

          <div>
            Built with React &amp; FastAPI for Student Innovation &amp; Project Originality
          </div>
        </div>
      </footer>

    </div>
  );
}
