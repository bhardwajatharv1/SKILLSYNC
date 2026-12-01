import React, { useState, useEffect, useRef } from 'react';
import apiService from './services/dataService';
import {
  Sparkles,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Search,
  Plus,
  BookOpen,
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
  ChevronRight,
  GraduationCap,
  Award,
  Check,
  X,
  ExternalLink,
  Lock,
  LogIn,
  LogOut,
  Clock,
  Github,
  Volume2,
  VolumeX,
  Zap,
  Lightbulb,
  FileCheck,
  Users,
  Target,
  Upload,
  UserPlus,
  Edit3,
  Mail,
  Building2,
  Phone,
  Trash2,
  Eye,
  ThumbsUp,
  MessageSquare
} from 'lucide-react';

const STREAMS = [
  "Computer Science & IT",
  "Electronics & Communication",
  "Electrical & Electronics",
  "Mechanical Engineering",
  "Civil Engineering",
  "Robotics & Automation",
  "Biotechnology"
];

const SUB_DOMAINS = [
  "Artificial Intelligence", "Machine Learning", "Cyber Security", "Cloud Computing",
  "Blockchain & Web3", "IoT & Smart Systems", "Computer Vision", "Natural Language Processing",
  "Embedded Systems", "Robotics & Mechatronics", "Renewable Energy", "Bio-Informatics"
];

const TECH_TAGS = [
  "Python", "FastAPI", "React", "Node.js", "OpenCV", "TensorFlow", "PyTorch",
  "Solidity", "Flutter", "Docker", "Kubernetes", "AWS", "C++", "Arduino",
  "Raspberry Pi", "PostgreSQL", "MongoDB", "Tailwind CSS", "Scikit-Learn"
];

const FEATURE_ALGORITHMS = [
  "Face Recognition", "Attendance Tracking", "Sentiment Analysis", "Fraud Detection",
  "Predictive Analytics", "Object Detection", "Encryption & Security", "Real-Time Monitoring",
  "AI Chatbot", "Recommendation System", "Smart Sensing", "Autonomous Navigation",
  "Liveness Verification", "AST Code Parsing", "Load Balancing", "Energy Optimization"
];

const AVATAR_OPTIONS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80"
];

export default function App() {
  // Splash Screen State (persisted per session to avoid annoying user on rapid reloads)
  const [showSplash, setShowSplash] = useState(() => {
    return !sessionStorage.getItem('originix_intro_seen');
  });
  const [splashFading, setSplashFading] = useState(false);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  // Main View State: 'landing', 'repository', 'faculty', 'dashboard'
  const [activeTab, setActiveTab] = useState('landing');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  // Toast Notification State
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Authentication State
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('register'); // 'login', 'register', 'forgot'

  const [authForm, setAuthForm] = useState({
    full_name: '',
    college_name: 'AKGEC',
    email: '',
    mobile_number: '',
    password: '',
    role: 'Student',
    department: 'Computer Science & IT'
  });
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Password Reset State
  const [resetEmail, setResetEmail] = useState('');
  const [resetOtp, setResetOtp] = useState('123456');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetStep, setResetStep] = useState(1);
  const [resetLoading, setResetLoading] = useState(false);

  // 5-Step Similarity Check Wizard State
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardStepError, setWizardStepError] = useState('');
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

  // Landing Page Search State
  const [landingSearchInput, setLandingSearchInput] = useState('');

  // Repository Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStreamFilter, setSelectedStreamFilter] = useState('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All');
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);

  // Faculty Review Portal State
  const [facultyFilter, setFacultyFilter] = useState('All'); // 'All', 'Pending Review', 'Approved', 'Revision Requested'
  const [facultySearch, setFacultySearch] = useState('');
  const [reviewingProject, setReviewingProject] = useState(null);
  const [facultyNotesInput, setFacultyNotesInput] = useState('');
  const [facultyActionLoading, setFacultyActionLoading] = useState(false);

  // User Dashboard State
  const [userChecks, setUserChecks] = useState([]);
  const [userBio, setUserBio] = useState('');
  const [editingBio, setEditingBio] = useState(false);
  const [userMobile, setUserMobile] = useState('');
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  // Logo fallback state
  const [logoLoaded, setLogoLoaded] = useState(true);

  // Showcase Project Upload Modal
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

  // Load User & Projects on Mount
  useEffect(() => {
    const user = apiService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setUserBio(user.bio || 'AKGEC Tech Enthusiast & Final Year Project Scholar.');
      setUserMobile(user.mobile_number || '+91 98765 43210');
    }
    fetchProjects();
  }, []);

  // Fetch checks when user changes
  useEffect(() => {
    if (currentUser?.email) {
      fetchUserChecks(currentUser.email);
    }
  }, [currentUser]);

  // Refetch projects when filters change
  useEffect(() => {
    fetchProjects();
  }, [selectedStreamFilter, searchQuery]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await apiService.getProjects({
        domain: selectedStreamFilter,
        search: searchQuery
      });
      setProjects(data);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserChecks = async (email) => {
    try {
      const data = await apiService.getUserChecks(email);
      setUserChecks(data);
    } catch (err) {
      console.error("Failed to fetch user checks:", err);
    }
  };

  const handleDeleteCheck = async (checkId) => {
    if (!currentUser?.email) return;
    try {
      await apiService.deleteUserCheck(checkId, currentUser.email);
      setUserChecks(prev => prev.filter(c => c.id !== checkId));
      showToast("Check record removed from history.", "info");
    } catch (err) {
      console.error("Failed to delete check:", err);
    }
  };

  const triggerSeedData = async () => {
    setLoading(true);
    try {
      const res = await apiService.seedData();
      await fetchProjects();
      showToast(res.message || "Repository successfully synchronized!");
    } catch (err) {
      console.error("Failed to seed data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Splash Video Handlers
  const handleSplashEnd = () => {
    setSplashFading(true);
    sessionStorage.setItem('originix_intro_seen', 'true');
    setTimeout(() => {
      setShowSplash(false);
    }, 700);
  };

  const replayIntroVideo = () => {
    setShowSplash(true);
    setSplashFading(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const toggleAudio = (e) => {
    if (e) e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  // Authentication Handlers
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    try {
      const data = await apiService.register(authForm);
      setCurrentUser(data.user);
      setAuthSuccess(`Account created! Welcome, ${data.user.full_name}!`);
      showToast(`Welcome to Originix, ${data.user.full_name}!`);
      setTimeout(() => {
        setShowAuthModal(false);
        setActiveTab('dashboard');
      }, 700);
    } catch (err) {
      setAuthError(err.message || 'Registration failed.');
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    try {
      const data = await apiService.login({
        email: authForm.email,
        password: authForm.password
      });

      setCurrentUser(data.user);
      setAuthSuccess(`Welcome back, ${data.user.full_name}!`);
      showToast(`Signed in as ${data.user.full_name} (${data.user.role})`);
      setTimeout(() => {
        setShowAuthModal(false);
        if (data.user.role === 'Faculty Guide') {
          setActiveTab('faculty');
        } else {
          setActiveTab('dashboard');
        }
      }, 600);
    } catch (err) {
      setAuthError(err.message || 'Invalid email or password.');
    }
  };

  const quickDemoLogin = async (email, password = 'password123') => {
    try {
      const data = await apiService.login({ email, password });
      setCurrentUser(data.user);
      setShowAuthModal(false);
      showToast(`Logged in as ${data.user.full_name} (${data.user.role})`);
      if (data.user.role === 'Faculty Guide') {
        setActiveTab('faculty');
      } else {
        setActiveTab('dashboard');
      }
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const handleRequestPasswordReset = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setResetLoading(true);

    try {
      const res = await apiService.forgotPassword(resetEmail);
      setAuthSuccess(res.message || `Verification code sent to ${resetEmail}`);
      setResetStep(2);
      showToast("Verification code generated (Demo OTP: 123456)");
    } catch (err) {
      setAuthError(err.message || "Failed to send reset code.");
    } finally {
      setResetLoading(false);
    }
  };

  const handleConfirmPasswordReset = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (newPassword !== confirmPassword) {
      setAuthError('New passwords do not match. Please verify both fields.');
      return;
    }
    if (newPassword.length < 4) {
      setAuthError('Password must be at least 4 characters long.');
      return;
    }

    setResetLoading(true);
    try {
      const res = await apiService.resetPassword({
        email: resetEmail,
        otp_code: resetOtp,
        new_password: newPassword
      });

      setCurrentUser(res.user);
      setAuthSuccess('Password reset successfully! Signing you in...');
      showToast(`Password updated! Welcome back, ${res.user.full_name}`);
      setTimeout(() => {
        setShowAuthModal(false);
        setAuthMode('login');
        setResetStep(1);
        setResetEmail('');
        setNewPassword('');
        setConfirmPassword('');
        if (res.user.role === 'Faculty Guide') {
          setActiveTab('faculty');
        } else {
          setActiveTab('dashboard');
        }
      }, 700);
    } catch (err) {
      setAuthError(err.message || 'Failed to reset password.');
    } finally {
      setResetLoading(false);
    }
  };

  const handleLogout = async () => {
    await apiService.logout();
    setCurrentUser(null);
    showToast("Signed out successfully.", "info");
    setActiveTab('landing');
  };

  const handleUpdateBio = async () => {
    if (!currentUser) return;
    try {
      const data = await apiService.updateProfile({
        email: currentUser.email,
        bio: userBio,
        mobile_number: userMobile
      });
      setCurrentUser(data.user);
      setEditingBio(false);
      showToast("Profile information updated!");
    } catch (err) {
      console.error("Failed to update profile bio:", err);
    }
  };

  const handleSelectAvatar = async (avatarUrl) => {
    if (!currentUser) return;
    try {
      const data = await apiService.updateProfile({
        email: currentUser.email,
        avatar_url: avatarUrl
      });
      setCurrentUser(data.user);
      setShowAvatarPicker(false);
      showToast("Profile avatar updated!");
    } catch (err) {
      console.error("Failed to update avatar:", err);
    }
  };

  // 5-Step Similarity Check Wizard Handlers
  const openWizardWithTitle = (initialTitle = '') => {
    setWizardData({
      title: initialTitle,
      stream: 'Computer Science & IT',
      sub_domains: ['Artificial Intelligence'],
      tags: ['Python', 'OpenCV'],
      features: ['Face Recognition', 'Attendance Tracking']
    });
    setWizardStep(1);
    setWizardStepError('');
    setWizardResult(null);
    setShowWizard(true);
  };

  const handleWizardNextStep = () => {
    setWizardStepError('');
    if (wizardStep === 1) {
      if (!wizardData.title.trim()) {
        setWizardStepError('Please enter your project title before proceeding.');
        return;
      }
    }
    setWizardStep(prev => Math.min(5, prev + 1));
  };

  const executeSimilarityCheck = async () => {
    setWizardValidating(true);
    try {
      const result = await apiService.validateIdea({
        title: wizardData.title || 'Untitled Innovation Project',
        domain: wizardData.stream,
        sub_domains: wizardData.sub_domains,
        tags: wizardData.tags,
        features: wizardData.features,
        user_email: currentUser?.email || null
      });
      setWizardResult(result);
      if (currentUser?.email) {
        fetchUserChecks(currentUser.email);
      }
      showToast(`Analysis complete: ${result.status} (${result.max_similarity}% similarity)`);
    } catch (err) {
      console.error("Failed to execute similarity check:", err);
    } finally {
      setWizardValidating(false);
    }
  };

  // Showcase Project Upload Handlers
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
    if (e && e.preventDefault) e.preventDefault();
    setShowcaseError('');
    setShowcaseSuccess('');
    setShowcaseSimilarityEval(null);

    if (!showcaseForm.title.trim()) {
      setShowcaseError('Please enter a project title.');
      return;
    }
    if (!showcaseForm.abstract.trim()) {
      setShowcaseError('Please enter a project abstract or description.');
      return;
    }
    if (showcaseForm.tech_stack.length === 0) {
      setShowcaseError('Please select at least one technology tag.');
      return;
    }

    setShowcaseUploading(true);
    try {
      const data = await apiService.uploadProject({
        ...showcaseForm,
        user_email: currentUser?.email || 'scholar@akgec.ac.in'
      });

      setShowcaseSuccess('Project successfully uploaded to ORIGINIX Showcase!');
      setShowcaseSimilarityEval(data.similarity_eval);
      showToast('Project published to ORIGINIX showcase!');
      await fetchProjects();
    } catch (err) {
      setShowcaseError(err.message || 'Failed to upload project showcase.');
      if (err.similarity_eval) {
        setShowcaseSimilarityEval(err.similarity_eval);
      }
    } finally {
      setShowcaseUploading(false);
    }
  };

  // Faculty Review Actions
  const handleUpdateStatus = async (projectId, newStatus) => {
    setFacultyActionLoading(true);
    try {
      await apiService.updateProjectStatus(projectId, {
        status: newStatus,
        faculty_notes: facultyNotesInput || undefined,
        reviewed_by: currentUser?.full_name || 'Faculty Guide'
      });
      showToast(`Project updated to "${newStatus}"!`);
      setReviewingProject(null);
      setFacultyNotesInput('');
      await fetchProjects();
    } catch (err) {
      showToast(err.message || "Failed to update project status.", "error");
    } finally {
      setFacultyActionLoading(false);
    }
  };

  // Filtered Faculty Submissions
  const facultySubmissions = projects.filter(p => {
    const matchesFilter = (
      facultyFilter === 'All' ||
      (facultyFilter === 'Pending Review' && (p.status === 'Pending Review' || p.status?.includes('Flagged') || p.status?.includes('Review'))) ||
      (facultyFilter === 'Approved' && (p.status === 'Approved' || p.status?.includes('Approved'))) ||
      (facultyFilter === 'Revision Requested' && (p.status === 'Revision Requested' || p.status === 'Under Review (Flagged)'))
    );
    const matchesSearch = !facultySearch.trim() || (
      p.title?.toLowerCase().includes(facultySearch.toLowerCase()) ||
      p.submitted_by?.toLowerCase().includes(facultySearch.toLowerCase()) ||
      p.team?.toLowerCase().includes(facultySearch.toLowerCase()) ||
      p.domain?.toLowerCase().includes(facultySearch.toLowerCase())
    );
    return matchesFilter && matchesSearch;
  });

  // Calculate live Faculty Stats
  const facultyStats = {
    pending: projects.filter(p => p.status === 'Pending Review' || p.status?.includes('Review') || p.status?.includes('Flagged')).length,
    approved: projects.filter(p => p.status === 'Approved' || p.status === 'Showcase Approved').length,
    flagged: projects.filter(p => p.status === 'Revision Requested' || p.status === 'Under Review (Flagged)').length,
    total: projects.length
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white">

      {/* FLOATING TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className={`px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 text-sm font-semibold text-white ${
            toast.type === 'error' ? 'bg-red-600' : toast.type === 'info' ? 'bg-slate-800' : 'bg-emerald-600'
          }`}>
            {toast.type === 'error' ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* 1. SPLASH / ARRIVAL ANIMATION OVERLAY */}
      {showSplash && (
        <div
          onClick={toggleAudio}
          className={`fixed inset-0 z-[100] w-screen h-screen bg-black flex items-center justify-center transition-opacity duration-700 overflow-hidden cursor-pointer ${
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
                  <span>Unmute Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-300" />
                  <span>Audio Enabled</span>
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

          {/* Video Player */}
          <video
            ref={videoRef}
            src="/arrival.mp4"
            autoPlay
            muted={isMuted}
            playsInline
            onEnded={handleSplashEnd}
            onError={handleSplashEnd}
            className="w-full h-full object-cover object-center"
          />

          {/* Brand Overlay at Bottom of Video */}
          <div className="absolute bottom-10 left-10 z-20 text-white flex items-center gap-3 bg-black/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 shadow-2xl">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-lg">✓</div>
            <div>
              <div className="font-extrabold text-lg tracking-tight">ORIGINIX</div>
              <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold">AKGEC Project Originality System</div>
            </div>
          </div>
        </div>
      )}

      {/* 2. HEADER NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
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
                onError={() => setLogoLoaded(false)}
                className="h-10 w-auto object-contain group-hover:scale-105 transition-transform"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-md">
                ✓
              </div>
            )}

            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-slate-900">
                Originix
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider -mt-1">
                AKGEC Project Portal
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            <button
              onClick={() => setActiveTab('landing')}
              className={`relative py-2 text-sm font-semibold transition-colors ${
                activeTab === 'landing' ? 'text-blue-600 font-bold' : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Home
              {activeTab === 'landing' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => openWizardWithTitle()}
              className="py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              Check Idea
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
                activeTab === 'repository' ? 'text-blue-600 font-bold' : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Repository
              {activeTab === 'repository' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('faculty')}
              className={`relative py-2 text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'faculty' ? 'text-blue-600 font-bold' : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <span>Faculty Portal</span>
              {facultyStats.pending > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-black">
                  {facultyStats.pending}
                </span>
              )}
              {activeTab === 'faculty' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>
          </nav>

          {/* Auth Actions */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors text-xs font-bold text-slate-800"
                >
                  {currentUser.avatar_url ? (
                    <img src={currentUser.avatar_url} alt="" className="w-7 h-7 rounded-full object-cover" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      {currentUser.full_name?.charAt(0) || 'S'}
                    </div>
                  )}
                  <div className="text-left hidden sm:block">
                    <div className="max-w-[110px] truncate leading-tight font-bold">{currentUser.full_name}</div>
                    <div className="text-[10px] text-blue-600 font-semibold">{currentUser.role}</div>
                  </div>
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
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                    setAuthSuccess('');
                    setShowAuthModal(true);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Sign In
                </button>

                <button
                  onClick={() => {
                    setAuthMode('register');
                    setAuthError('');
                    setAuthSuccess('');
                    setShowAuthModal(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Create Account
                </button>
              </div>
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
            <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 via-slate-50/40 to-slate-50 pt-12 pb-20 border-b border-slate-200/60">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                  {/* Left Column */}
                  <div className="lg:col-span-7 space-y-6">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 border border-blue-200 text-blue-700 text-xs font-bold tracking-wide">
                      <GraduationCap className="w-4 h-4 text-blue-600" />
                      AKGEC Project Verification &amp; Approval System
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
                      Validate Your Project Before You <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Submit</span>
                    </h1>

                    <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
                      Originix evaluates your proposed project idea against our official institutional repository of senior projects. Detect duplicate submissions, discover unique architectural differentiators, and guarantee faculty approval.
                    </p>

                    {/* Search Bar Input */}
                    <div className="p-2.5 rounded-2xl bg-white border border-slate-200 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 shadow-xl shadow-slate-200/50 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 transition-all">
                      <div className="flex items-center flex-1 pl-2">
                        <Search className="w-5 h-5 text-blue-600 mr-2 shrink-0" />
                        <input
                          type="text"
                          value={landingSearchInput}
                          onChange={(e) => setLandingSearchInput(e.target.value)}
                          placeholder="Enter proposed project title (e.g. Smart Drone Delivery)..."
                          className="w-full bg-transparent border-none text-slate-900 placeholder:text-slate-400 focus:outline-none text-sm font-medium"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && landingSearchInput.trim()) {
                              openWizardWithTitle(landingSearchInput.trim());
                            }
                          }}
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            if (landingSearchInput.trim()) {
                              setSearchQuery(landingSearchInput.trim());
                              setActiveTab('repository');
                            } else {
                              setActiveTab('repository');
                            }
                          }}
                          className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors shrink-0"
                        >
                          Browse Repository
                        </button>

                        <button
                          onClick={() => openWizardWithTitle(landingSearchInput.trim())}
                          className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all shrink-0 flex items-center justify-center gap-2"
                        >
                          <Sparkles className="w-4 h-4" /> Check Similarity
                        </button>
                      </div>
                    </div>

                    {/* Try Searches Like Chips */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-xs font-bold text-slate-500">Popular ideas:</span>
                      {[
                        'Smart Attendance System Face Recognition',
                        'Decentralized Voting Web3',
                        'IoT Home Energy Monitor',
                        'Breast Cancer Biopsy AI'
                      ].map((chip, idx) => (
                        <button
                          key={idx}
                          onClick={() => openWizardWithTitle(chip)}
                          className="px-3 py-1 rounded-full bg-white hover:bg-blue-50 text-blue-700 text-xs font-semibold border border-slate-200 shadow-2xs transition-colors"
                        >
                          + {chip}
                        </button>
                      ))}
                    </div>

                    {/* 3 Key Metrics */}
                    <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80">
                      <div className="flex items-start gap-3">
                        <Zap className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-extrabold text-slate-900 text-sm">Instant Scoring</div>
                          <div className="text-xs text-slate-500">Domain Jaccard Engine</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-extrabold text-slate-900 text-sm">Zero Rejections</div>
                          <div className="text-xs text-slate-500">Pre-validated with faculty</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-extrabold text-slate-900 text-sm">Smart Suggestions</div>
                          <div className="text-xs text-slate-500">Novel algorithm tags</div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Right Column: 3 Simple Steps Card */}
                  <div className="lg:col-span-5">
                    <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl shadow-slate-200/50 space-y-6 relative overflow-hidden">

                      <div className="text-center space-y-1.5">
                        <h3 className="text-2xl font-black text-slate-900">
                          3 Simple Steps to <span className="text-blue-600">Originality</span>
                        </h3>
                        <p className="text-xs text-slate-500">From idea to guide sign-off in minutes</p>
                      </div>

                      <div className="space-y-5 relative z-10 pt-2">

                        {/* Step 1 */}
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                            <Search className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-[11px]">1</span>
                              <h4 className="font-bold text-slate-900 text-sm">Input Idea &amp; Tech Stack</h4>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Specify your project title, branch, and proposed technologies in our 5-step wizard.
                            </p>
                          </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-xs">
                            <FileCheck className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[11px]">2</span>
                              <h4 className="font-bold text-slate-900 text-sm">Scan Historical Repository</h4>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Get immediate Green / Yellow / Red originality score against past year senior submissions.
                            </p>
                          </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 shadow-xs">
                            <Award className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-[11px]">3</span>
                              <h4 className="font-bold text-slate-900 text-sm">Faculty Pre-Approval</h4>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Faculty guides evaluate synopses and issue digital approvals directly in the portal.
                            </p>
                          </div>
                        </div>

                      </div>

                      {/* Bottom Banner */}
                      <button
                        onClick={() => openWizardWithTitle()}
                        className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                      >
                        Start 5-Step Similarity Check <ArrowRight className="w-4 h-4" />
                      </button>

                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* FEATURE BANNER */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Database className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Indexed Archive</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Cross-department archive of past AKGEC innovations
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Verified by Guides</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      All repository entries signed off by committee heads
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Student Driven</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Designed to prevent duplicate idea rejections
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Unique Suggestion AI</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Recommends novel modules to differentiate your idea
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
                  Explore approved senior year projects, technologies, and faculty guides across disciplines.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={triggerSeedData}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  title="Resets & refreshes master past project catalog"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Sync Repository
                </button>

                <button
                  onClick={() => openWizardWithTitle()}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md flex items-center gap-2"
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
                  className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="md:col-span-5 flex items-center gap-2">
                <select
                  value={selectedStreamFilter}
                  onChange={(e) => setSelectedStreamFilter(e.target.value)}
                  className="w-full py-3 px-3.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-blue-600 focus:outline-none bg-white"
                >
                  <option value="All">All Engineering Streams</option>
                  {STREAMS.map((s, idx) => (
                    <option key={idx} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Projects Grid */}
            {loading ? (
              <div className="py-20 text-center text-slate-400">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto text-blue-600" />
                <p className="mt-3 text-sm font-semibold">Loading verified repository records...</p>
              </div>
            ) : projects.length === 0 ? (
              <div className="py-16 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-4">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-bold text-slate-800">No Matching Projects Found</h3>
                <p className="text-xs text-slate-500">Try adjusting your search keywords or clear your branch filter.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedStreamFilter('All'); }}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => setSelectedProjectModal(proj)}
                    className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all flex flex-col justify-between space-y-4 cursor-pointer group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[11px] font-bold">
                          {proj.domain}
                        </span>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                          proj.status === 'Approved' || proj.status === 'Showcase Approved'
                            ? 'bg-emerald-50 text-emerald-700'
                            : proj.status === 'Revision Requested'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {proj.status || 'Approved'}
                        </span>
                      </div>

                      <h3 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                        {proj.title}
                      </h3>

                      <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                        {proj.abstract || proj.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap gap-1.5">
                        {(proj.tags || []).slice(0, 4).map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-medium">
                            #{t}
                          </span>
                        ))}
                        {(proj.tags || []).length > 4 && (
                          <span className="text-[10px] text-slate-400 font-bold">
                            +{(proj.tags || []).length - 4} more
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                        <span className="font-semibold text-slate-600 truncate max-w-[170px]">
                          Guide: {proj.guide}
                        </span>
                        <span className="text-blue-600 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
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

        {/* VIEW 3: FULL-FLEDGED FACULTY PORTAL */}
        {activeTab === 'faculty' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

            {/* Header Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-3xl font-black text-slate-900">AKGEC Faculty Guide &amp; Synopsis Portal</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                    Official Coordinator Panel
                  </span>
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Review student submissions, evaluate similarity overlap reports, and issue digital sign-offs or revision remarks.
                </p>
              </div>

              {currentUser?.role !== 'Faculty Guide' && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      setAuthMode('register');
                      setAuthForm(prev => ({ ...prev, role: 'Faculty Guide' }));
                      setAuthError('');
                      setAuthSuccess('');
                      setShowAuthModal(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <UserPlus className="w-4 h-4" /> Register Faculty Account
                  </button>
                  <button
                    onClick={() => quickDemoLogin('faculty@akgec.ac.in')}
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all"
                  >
                    Try Faculty Demo
                  </button>
                </div>
              )}
            </div>

            {/* Live KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div
                onClick={() => setFacultyFilter('Pending Review')}
                className={`p-6 rounded-3xl bg-white border cursor-pointer transition-all ${
                  facultyFilter === 'Pending Review' ? 'border-amber-500 shadow-md ring-2 ring-amber-100' : 'border-slate-200 shadow-xs hover:border-amber-300'
                }`}
              >
                <div className="text-xs font-bold text-slate-400 uppercase">Pending Synopsis Reviews</div>
                <div className="text-3xl font-black text-amber-600 mt-1">{facultyStats.pending}</div>
                <p className="text-xs text-slate-500 mt-1">Requires coordinator evaluation</p>
              </div>

              <div
                onClick={() => setFacultyFilter('Approved')}
                className={`p-6 rounded-3xl bg-white border cursor-pointer transition-all ${
                  facultyFilter === 'Approved' ? 'border-emerald-500 shadow-md ring-2 ring-emerald-100' : 'border-slate-200 shadow-xs hover:border-emerald-300'
                }`}
              >
                <div className="text-xs font-bold text-slate-400 uppercase">Approved Projects</div>
                <div className="text-3xl font-black text-emerald-600 mt-1">{facultyStats.approved}</div>
                <p className="text-xs text-slate-500 mt-1">Indexed in official AKGEC repository</p>
              </div>

              <div
                onClick={() => setFacultyFilter('Revision Requested')}
                className={`p-6 rounded-3xl bg-white border cursor-pointer transition-all ${
                  facultyFilter === 'Revision Requested' ? 'border-red-500 shadow-md ring-2 ring-red-100' : 'border-slate-200 shadow-xs hover:border-red-300'
                }`}
              >
                <div className="text-xs font-bold text-slate-400 uppercase">Flagged for Revision</div>
                <div className="text-3xl font-black text-red-600 mt-1">{facultyStats.flagged}</div>
                <p className="text-xs text-slate-500 mt-1">Returned for technical pivot</p>
              </div>

              <div
                onClick={() => setFacultyFilter('All')}
                className={`p-6 rounded-3xl bg-white border cursor-pointer transition-all ${
                  facultyFilter === 'All' ? 'border-blue-500 shadow-md ring-2 ring-blue-100' : 'border-slate-200 shadow-xs hover:border-blue-300'
                }`}
              >
                <div className="text-xs font-bold text-slate-400 uppercase">Total Submissions</div>
                <div className="text-3xl font-black text-blue-600 mt-1">{facultyStats.total}</div>
                <p className="text-xs text-slate-500 mt-1">Across all departments</p>
              </div>
            </div>

            {/* Filter Toolbar */}
            <div className="p-4 rounded-3xl bg-white border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {['All', 'Pending Review', 'Approved', 'Revision Requested'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFacultyFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      facultyFilter === tab
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[260px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Filter student submissions..."
                  value={facultySearch}
                  onChange={(e) => setFacultySearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Submissions List */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
              {facultySubmissions.length === 0 ? (
                <div className="p-12 text-center text-slate-500 space-y-2">
                  <FileCheck className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="font-bold text-sm">No submissions match the current filter.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-extrabold text-[10px]">
                        <th className="py-4 px-6">Project Title &amp; Branch</th>
                        <th className="py-4 px-6">Student Team</th>
                        <th className="py-4 px-6">Status</th>
                        <th className="py-4 px-6">Faculty Notes</th>
                        <th className="py-4 px-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {facultySubmissions.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-4 px-6 max-w-sm">
                            <div className="font-extrabold text-slate-900 text-sm">{p.title}</div>
                            <div className="text-[11px] text-blue-600 font-semibold">{p.domain} • {p.year}</div>
                          </td>

                          <td className="py-4 px-6">
                            <div className="font-semibold text-slate-800">{p.team}</div>
                            <div className="text-[11px] text-slate-400">{p.submitted_by}</div>
                          </td>

                          <td className="py-4 px-6">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                              p.status === 'Approved' || p.status === 'Showcase Approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : p.status === 'Revision Requested' || p.status === 'Under Review (Flagged)'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {p.status || 'Approved'}
                            </span>
                          </td>

                          <td className="py-4 px-6 text-slate-500 max-w-xs truncate text-[11px]">
                            {p.faculty_notes || <span className="text-slate-300 italic">No notes recorded</span>}
                          </td>

                          <td className="py-4 px-6 text-right">
                            <button
                              onClick={() => {
                                setReviewingProject(p);
                                setFacultyNotesInput(p.faculty_notes || '');
                              }}
                              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors shadow-2xs"
                            >
                              Review &amp; Sign-Off
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

        {/* VIEW 4: USER PROFILE DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

            {!currentUser ? (
              <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-4">
                <Lock className="w-12 h-12 text-slate-400 mx-auto" />
                <h3 className="text-2xl font-bold text-slate-800">Authentication Required</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Please log in or create an account to view your personalized scholar dashboard.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setAuthMode('register');
                      setAuthError('');
                      setAuthSuccess('');
                      setShowAuthModal(true);
                    }}
                    className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <UserPlus className="w-4 h-4" /> Create Free Account
                  </button>
                  <button
                    onClick={() => {
                      setAuthMode('login');
                      setAuthError('');
                      setAuthSuccess('');
                      setShowAuthModal(true);
                    }}
                    className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all cursor-pointer flex items-center gap-2"
                  >
                    <LogIn className="w-4 h-4" /> Sign In
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* User Profile Header Card */}
                <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl space-y-6 relative overflow-hidden">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

                    <div className="flex items-center gap-5">
                      {/* Avatar Picker Trigger */}
                      <div
                        onClick={() => setShowAvatarPicker(true)}
                        className="relative group cursor-pointer"
                        title="Click to change scholar avatar"
                      >
                        {currentUser.avatar_url ? (
                          <img src={currentUser.avatar_url} alt="" className="w-20 h-20 rounded-2xl object-cover shadow-lg" />
                        ) : (
                          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-3xl font-black shadow-lg shadow-blue-500/20">
                            {currentUser.full_name?.charAt(0) || 'S'}
                          </div>
                        )}
                        <div className="absolute inset-0 rounded-2xl bg-slate-900/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Edit3 className="w-6 h-6" />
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

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingBio(!editingBio)}
                        className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        {editingBio ? 'Cancel Editing' : 'Edit Profile'}
                      </button>
                    </div>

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
                    <div className="p-10 text-center bg-white rounded-3xl border border-slate-200 text-slate-500 space-y-2">
                      <Clock className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-sm font-semibold">No project checks performed yet.</p>
                      <p className="text-xs text-slate-400">Click "New Similarity Check" to evaluate your proposed innovation idea.</p>
                    </div>
                  ) : (
                    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                              <th className="py-3.5 px-6">Project Title</th>
                              <th className="py-3.5 px-6">Stream</th>
                              <th className="py-3.5 px-6">Similarity Score</th>
                              <th className="py-3.5 px-6">Status</th>
                              <th className="py-3.5 px-6">Date</th>
                              <th className="py-3.5 px-6 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {userChecks.map((item) => (
                              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                <td className="py-3.5 px-6 font-bold text-slate-900">
                                  {item.title}
                                </td>
                                <td className="py-3.5 px-6 text-slate-600 font-medium">
                                  {item.stream}
                                </td>
                                <td className="py-3.5 px-6 font-extrabold text-sm">
                                  {item.similarity_score}%
                                </td>
                                <td className="py-3.5 px-6">
                                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                                    item.status === 'GREEN'
                                      ? 'bg-emerald-100 text-emerald-700'
                                      : item.status === 'YELLOW'
                                      ? 'bg-amber-100 text-amber-700'
                                      : 'bg-red-100 text-red-700'
                                  }`}>
                                    {item.status} ({item.status_title || 'Validated'})
                                  </span>
                                </td>
                                <td className="py-3.5 px-6 text-slate-400 font-medium">
                                  {item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Today'}
                                </td>
                                <td className="py-3.5 px-6 text-right">
                                  <button
                                    onClick={() => handleDeleteCheck(item.id)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                                    title="Delete check history"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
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

      </main>

      {/* 3. SIGN-UP / AUTHENTICATION MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative animate-in fade-in zoom-in duration-200">

            {/* Modal Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  {authMode === 'register' && (
                    <>
                      <UserPlus className="w-5 h-5 text-blue-400" /> Create Your Account
                    </>
                  )}
                  {authMode === 'login' && (
                    <>
                      <LogIn className="w-5 h-5 text-blue-400" /> Sign In to Originix
                    </>
                  )}
                  {authMode === 'forgot' && (
                    <>
                      <Lock className="w-5 h-5 text-blue-400" /> Password Recovery
                    </>
                  )}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {authMode === 'register' && 'Join Originix to showcase projects & verify idea novelty'}
                  {authMode === 'login' && 'Enter your credentials to access your scholar workspace'}
                  {authMode === 'forgot' && 'Reset your password with your verified institutional email'}
                </p>
              </div>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">

              {/* Mode Tabs */}
              {authMode !== 'forgot' ? (
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => { setAuthMode('register'); setAuthError(''); setAuthSuccess(''); }}
                    className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      authMode === 'register' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Create Account
                  </button>
                  <button
                    type="button"
                    onClick={() => { setAuthMode('login'); setAuthError(''); setAuthSuccess(''); }}
                    className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      authMode === 'login' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <LogIn className="w-3.5 h-3.5" /> Sign In
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between p-1 bg-blue-50/80 rounded-xl px-3 py-2 border border-blue-100">
                  <span className="text-xs font-black text-blue-900 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-blue-600" /> Password Recovery
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setAuthError('');
                      setAuthSuccess('');
                      setResetStep(1);
                    }}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    ← Back to Sign In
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
                <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-left">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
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
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="yourname@gmail.com or scholar@akgec.ac.in"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">College / Institute Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ajay Kumar Garg Engineering College (AKGEC)"
                      value={authForm.college_name}
                      onChange={(e) => setAuthForm({ ...authForm, college_name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Role *</label>
                      <select
                        value={authForm.role}
                        onChange={(e) => setAuthForm({ ...authForm, role: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none bg-white"
                      >
                        <option value="Student">Student Scholar</option>
                        <option value="Faculty Guide">Faculty Guide</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Department *</label>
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
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Password *</label>
                    <input
                      type="password"
                      required
                      placeholder="Create a secure password (min 4 characters)"
                      value={authForm.password}
                      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <UserPlus className="w-4 h-4" /> Create Account &amp; Sign In
                  </button>

                  <div className="text-center pt-1 text-xs text-slate-500">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => { setAuthMode('login'); setAuthError(''); setAuthSuccess(''); }}
                      className="font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      Sign In
                    </button>
                  </div>
                </form>
              )}

              {/* LOGIN FORM */}
              {authMode === 'login' && (
                <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your registered email"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-slate-700">Password *</label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetEmail(authForm.email);
                          setAuthMode('forgot');
                          setResetStep(1);
                          setAuthError('');
                          setAuthSuccess('');
                        }}
                        className="text-[11px] font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <input
                      type="password"
                      required
                      placeholder="Enter your password"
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

                  <div className="text-center pt-1 text-xs text-slate-500">
                    Don't have an account yet?{' '}
                    <button
                      type="button"
                      onClick={() => { setAuthMode('register'); setAuthError(''); setAuthSuccess(''); }}
                      className="font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      Create one for free
                    </button>
                  </div>
                </form>
              )}

              {/* FORGOT / RESET PASSWORD FORM */}
              {authMode === 'forgot' && (
                <div className="space-y-4 text-left">
                  {resetStep === 1 ? (
                    <form onSubmit={handleRequestPasswordReset} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Institutional Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="name@akgec.ac.in"
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          We will generate a 6-digit verification code to reset your scholar account password.
                        </p>
                      </div>

                      <button
                        type="submit"
                        disabled={resetLoading}
                        className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {resetLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" /> Sending Verification Code...
                          </>
                        ) : (
                          <>
                            Send Verification Code (OTP) <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleConfirmPasswordReset} className="space-y-3.5">
                      <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200 text-blue-950 text-xs space-y-1">
                        <div className="font-extrabold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Verification Code Sent!
                        </div>
                        <p className="text-[11px] text-blue-800">
                          Demo OTP for <span className="font-bold">{resetEmail}</span>: <code className="bg-white px-2 py-0.5 rounded font-black text-blue-600">123456</code>
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          6-Digit Verification Code (OTP) *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          placeholder="123456"
                          value={resetOtp}
                          onChange={(e) => setResetOtp(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold tracking-widest text-center focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          New Password *
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="At least 4 characters"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Confirm New Password *
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="Re-enter new password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={resetLoading}
                        className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-1"
                      >
                        {resetLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" /> Updating Credentials...
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4" /> Reset Password &amp; Sign In
                          </>
                        )}
                      </button>

                      <div className="text-center pt-1">
                        <button
                          type="button"
                          onClick={() => setResetStep(1)}
                          className="text-xs text-slate-500 hover:text-slate-800 underline"
                        >
                          Change Email / Resend Code
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* Optional Demo Accounts (subtle footer helper) */}
              <div className="pt-3 border-t border-slate-100 text-center">
                <div className="text-[11px] text-slate-400 font-medium mb-1.5 flex items-center justify-center gap-1">
                  <Zap className="w-3 h-3 text-amber-500" />
                  <span>Just exploring? Try quick test accounts:</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => quickDemoLogin('sachin@akgec.ac.in')}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    Student Demo
                  </button>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => quickDemoLogin('faculty@akgec.ac.in')}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    Faculty Demo
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* 4. 5-STEP SIMILARITY CHECK WIZARD MODAL */}
      {showWizard && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative flex flex-col max-h-[92vh]">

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

            {/* Step Error Warning */}
            {wizardStepError && (
              <div className="mx-6 mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{wizardStepError}</span>
              </div>
            )}

            {/* Wizard Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">

              {/* STEP 1: Title Entry & Stream Selection */}
              {wizardStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Step 1: Project Title &amp; Engineering Stream</h4>
                    <p className="text-xs text-slate-500 mt-1">Enter your proposed project title and choose your core discipline.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Proposed Project Title *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Smart Attendance System using Face Recognition"
                        value={wizardData.title}
                        onChange={(e) => {
                          setWizardData({ ...wizardData, title: e.target.value });
                          if (wizardStepError) setWizardStepError('');
                        }}
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none ${
                          wizardStepError ? 'border-red-500' : 'border-slate-200 focus:border-blue-600'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Main Engineering Discipline</label>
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
                    <h4 className="text-lg font-bold text-slate-900">Step 2: Sub-domain / Research Focus</h4>
                    <p className="text-xs text-slate-500 mt-1">Select the sub-domains that define your technical approach.</p>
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
                    <p className="text-xs text-slate-500 mt-1">Select programming languages, libraries, or frameworks used.</p>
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
                      placeholder="Type custom tech tag and press enter..."
                      value={customTagInput}
                      onChange={(e) => setCustomTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && customTagInput.trim()) {
                          e.preventDefault();
                          if (!wizardData.tags.includes(customTagInput.trim())) {
                            setWizardData({ ...wizardData, tags: [...wizardData.tags, customTagInput.trim()] });
                          }
                          setCustomTagInput('');
                        }
                      }}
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
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Core Functional Features & Algorithms */}
              {wizardStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Step 4: Functional Features &amp; Algorithms</h4>
                    <p className="text-xs text-slate-500 mt-1">Select the key components and algorithms in your proposal.</p>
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
                        <p className="text-xs text-slate-500 mt-1">Review your parameters before running the originality engine.</p>
                      </div>

                      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                        <div>
                          <span className="font-bold text-slate-500">Project Title: </span>
                          <span className="font-extrabold text-slate-900">{wizardData.title || 'Untitled Innovation'}</span>
                        </div>

                        <div>
                          <span className="font-bold text-slate-500">Discipline: </span>
                          <span className="font-bold text-blue-600">{wizardData.stream}</span>
                        </div>

                        <div>
                          <span className="font-bold text-slate-500">Sub-domains: </span>
                          <span className="font-medium text-slate-700">{wizardData.sub_domains.join(', ') || 'None selected'}</span>
                        </div>

                        <div>
                          <span className="font-bold text-slate-500">Technologies: </span>
                          <span className="font-medium text-slate-700">{wizardData.tags.join(', ') || 'None selected'}</span>
                        </div>

                        <div>
                          <span className="font-bold text-slate-500">Features: </span>
                          <span className="font-medium text-slate-700">{wizardData.features.join(', ') || 'None selected'}</span>
                        </div>
                      </div>

                      <button
                        onClick={executeSimilarityCheck}
                        disabled={wizardValidating}
                        className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {wizardValidating ? (
                          <>
                            <RefreshCw className="w-5 h-5 animate-spin" />
                            Evaluating Against Repository...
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
                          <div className="flex items-center gap-2.5">
                            {wizardResult.status === 'GREEN' && <ShieldCheck className="w-8 h-8 text-emerald-600" />}
                            {wizardResult.status === 'YELLOW' && <AlertTriangle className="w-8 h-8 text-amber-600" />}
                            {wizardResult.status === 'RED' && <ShieldAlert className="w-8 h-8 text-red-600" />}
                            <div>
                              <h4 className="text-lg font-black">{wizardResult.status_title}</h4>
                              <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                                {wizardResult.status === 'GREEN' ? 'Cleared for Guide Submission' : wizardResult.status === 'YELLOW' ? 'Moderate Overlap' : 'Duplicate Warning'}
                              </span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-3xl font-black">{wizardResult.max_similarity}%</span>
                            <span className="block text-[10px] uppercase tracking-wider font-bold">Similarity</span>
                          </div>
                        </div>

                        <p className="text-xs leading-relaxed font-medium">
                          {wizardResult.status_message}
                        </p>

                        <div className="p-3 rounded-xl bg-white/70 border border-current/10 text-xs font-semibold">
                          <strong>Recommendation:</strong> {wizardResult.recommendation}
                        </div>
                      </div>

                      {/* Matching Past Senior Projects */}
                      {wizardResult.all_matches?.length > 0 && (
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Matching Past Senior Projects ({wizardResult.all_matches.length})
                          </h5>

                          <div className="space-y-2">
                            {wizardResult.all_matches.map((m, idx) => (
                              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                                <div>
                                  <div className="font-bold text-slate-900">{m.title}</div>
                                  <div className="text-[11px] text-slate-500">{m.domain} • Matched Tags: {(m.matched_tags || []).join(', ') || 'Domain overlap'}</div>
                                </div>
                                <span className="font-black text-slate-800 shrink-0 ml-3">{m.similarity}% Overlap</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Recommended Distinct Alternative Tags (NOW WORKING!) */}
                      {(wizardResult.suggested_tags?.length > 0 || wizardResult.suggested_unique_tags?.length > 0) && (
                        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
                          <h5 className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4 text-blue-600" />
                            Recommended Novel Modules to Differentiate Your Project:
                          </h5>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {(wizardResult.suggested_tags || wizardResult.suggested_unique_tags).map((st, idx) => (
                              <span key={idx} className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold shadow-2xs">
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
                onClick={() => {
                  setWizardStepError('');
                  if (wizardResult) {
                    setWizardResult(null);
                  } else {
                    setWizardStep(wizardStep - 1);
                  }
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 disabled:opacity-30 cursor-pointer"
              >
                Back
              </button>

              <div className="flex items-center gap-2">
                {wizardStep < 5 && (
                  <button
                    type="button"
                    onClick={handleWizardNextStep}
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 cursor-pointer"
                  >
                    Next Step →
                  </button>
                )}

                {wizardStep === 5 && wizardResult && (
                  <>
                    <button
                      type="button"
                      onClick={() => openWizardWithTitle()}
                      className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Check Another Idea
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowWizard(false);
                        setActiveTab('dashboard');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" /> Save &amp; Finish
                    </button>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 5. FACULTY REVIEW MODAL */}
      {reviewingProject && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 space-y-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setReviewingProject(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-800 text-xs font-bold">
                  {reviewingProject.domain}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                  {reviewingProject.sub_domain || 'General'}
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mt-2">
                {reviewingProject.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Submitted by: <span className="font-bold text-slate-800">{reviewingProject.team}</span> ({reviewingProject.submitted_by})
              </p>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase text-slate-400">Project Abstract / Architecture</h5>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed max-h-48 overflow-y-auto">
                {reviewingProject.abstract || reviewingProject.description}
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase text-slate-400">Proposed Tech Stack</h5>
              <div className="flex flex-wrap gap-1.5">
                {(reviewingProject.tech_stack || reviewingProject.tags || []).map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Faculty Notes Textarea */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" /> Faculty Review Comments / Requirements:
              </label>
              <textarea
                rows={3}
                placeholder="Enter technical recommendations, revision requests, or approval sign-off remarks..."
                value={facultyNotesInput}
                onChange={(e) => setFacultyNotesInput(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
              />
            </div>

            {/* Approval Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                disabled={facultyActionLoading}
                onClick={() => handleUpdateStatus(reviewingProject.id, 'Revision Requested')}
                className="px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-800 text-xs font-bold hover:bg-amber-100 transition-colors"
              >
                Request Revision
              </button>

              <button
                type="button"
                disabled={facultyActionLoading}
                onClick={() => handleUpdateStatus(reviewingProject.id, 'Approved')}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Approve &amp; Index Project
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 6. PROJECT DETAILS MODAL */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 md:p-8 space-y-6 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProjectModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1"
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
              <h3 className="text-2xl font-black text-slate-900">
                {selectedProjectModal.title}
              </h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedProjectModal.abstract || selectedProjectModal.description}
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 space-y-2 text-xs">
              <div><span className="font-bold text-slate-700">Faculty Guide:</span> {selectedProjectModal.guide}</div>
              <div><span className="font-bold text-slate-700">Student Team:</span> {selectedProjectModal.team}</div>
              <div><span className="font-bold text-slate-700">Academic Year:</span> {selectedProjectModal.year}</div>
              {selectedProjectModal.faculty_notes && (
                <div className="pt-1 text-blue-800 font-medium">
                  <span className="font-bold">Faculty Review Notes:</span> {selectedProjectModal.faculty_notes}
                </div>
              )}
            </div>

            {(selectedProjectModal.github_link || selectedProjectModal.live_link) && (
              <div className="flex items-center gap-3 pt-1">
                {selectedProjectModal.github_link && (
                  <a
                    href={selectedProjectModal.github_link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" /> GitHub Repository
                  </a>
                )}
                {selectedProjectModal.live_link && (
                  <a
                    href={selectedProjectModal.live_link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {(selectedProjectModal.tags || []).map((t, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. SHOWCASE PROJECT UPLOAD MODAL */}
      {showShowcaseModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 md:p-8 space-y-6 relative my-8 max-h-[90vh] overflow-y-auto">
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
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none font-semibold"
                />
              </div>

              {/* Stream & Sub-domain */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Engineering Discipline *
                  </label>
                  <select
                    value={showcaseForm.domain}
                    onChange={e => setShowcaseForm({ ...showcaseForm, domain: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white font-medium"
                  >
                    {STREAMS.map((s, idx) => (
                      <option key={idx} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Sub-Domain / Focus
                  </label>
                  <select
                    value={showcaseForm.sub_domain}
                    onChange={e => setShowcaseForm({ ...showcaseForm, sub_domain: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white font-medium"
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

                <input
                  type="text"
                  placeholder="Type custom tech tag and press Enter..."
                  value={showcaseTechTagInput}
                  onChange={e => setShowcaseTechTagInput(e.target.value)}
                  onKeyDown={handleAddCustomShowcaseTag}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Abstract */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Project Abstract / Description *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your technical architecture, algorithms, and key deliverables..."
                  value={showcaseForm.abstract}
                  onChange={e => setShowcaseForm({ ...showcaseForm, abstract: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
                />
              </div>

              {/* Links */}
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
                    placeholder="https://project-demo.web.app"
                    value={showcaseForm.live_link}
                    onChange={e => setShowcaseForm({ ...showcaseForm, live_link: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Team & Guide */}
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
                  className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={showcaseUploading}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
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

      {/* 8. AVATAR PICKER MODAL */}
      {showAvatarPicker && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 space-y-4 relative">
            <button
              onClick={() => setShowAvatarPicker(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>

            <h4 className="text-base font-bold text-slate-900">Choose Scholar Avatar</h4>
            <div className="grid grid-cols-3 gap-3">
              {AVATAR_OPTIONS.map((av, idx) => (
                <img
                  key={idx}
                  src={av}
                  alt=""
                  onClick={() => handleSelectAvatar(av)}
                  className="w-20 h-20 rounded-2xl object-cover cursor-pointer hover:ring-4 hover:ring-blue-500 transition-all shadow-xs"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-sm">✓</div>
            <span className="font-extrabold text-white text-base">ORIGINIX</span>
            <span>— Ajay Kumar Garg Engineering College (AKGEC)</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={replayIntroVideo}
              className="text-slate-400 hover:text-white transition-colors underline"
            >
              Replay Intro Video
            </button>
            <span>•</span>
            <div>
              Built for Student Innovation &amp; Project Originality
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
