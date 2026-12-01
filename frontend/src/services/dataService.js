/**
 * ORIGINIX Intelligent Hybrid Client-Side & Backend API Data Engine
 * Automatically routes calls to FastAPI backend when running locally,
 * and seamlessly provides full-featured local offline persistence when deployed on Firebase Hosting.
 */

// Initial Seed Projects across AKGEC Engineering Streams
export const INITIAL_PROJECTS = [
  {
    id: 1,
    title: "Smart Attendance System using Face Recognition & Proxy Prevention",
    description: "An automated classroom attendance system utilizing OpenCV and Deep Learning for real-time face detection, live liveness verification to prevent photo proxy, and automated attendance logging with real-time faculty notifications.",
    abstract: "An automated classroom attendance system utilizing OpenCV and Deep Learning for real-time face detection, live liveness verification to prevent photo proxy, and automated attendance logging with real-time faculty notifications.",
    domain: "Computer Science & IT",
    sub_domain: "Artificial Intelligence",
    tags: ["Face Recognition", "Attendance Tracking", "Proxy Prevention", "Computer Vision", "Python", "Deep Learning", "OpenCV"],
    tech_stack: ["Python", "OpenCV", "PyTorch", "FastAPI", "React"],
    year: 2025,
    guide: "Mr. Pronab Kumar Adhikari",
    team: "Atharv Bhardwaj, Unnati Chauhan, Vaishnavi Yadav, Yash Jain",
    status: "Approved",
    is_showcase: true,
    github_link: "https://github.com/akgec-scholars/smart-attendance-facerec",
    live_link: "",
    submitted_by: "atharv.b@akgec.ac.in",
    faculty_notes: "Outstanding implementation with proven proxy defense during live department trials.",
    created_at: new Date(Date.now() - 30 * 86400000).toISOString()
  },
  {
    id: 2,
    title: "AI-Powered Automated Code Plagiarism & Similarity Detector",
    description: "A web application that analyzes programming assignment submissions using AST (Abstract Syntax Tree) comparison and tokenization to detect hidden source code plagiarism and structural similarity across codebases.",
    abstract: "A web application that analyzes programming assignment submissions using AST (Abstract Syntax Tree) comparison and tokenization to detect hidden source code plagiarism and structural similarity across codebases.",
    domain: "Computer Science & IT",
    sub_domain: "Cyber Security",
    tags: ["Plagiarism Detection", "AST Code Parsing", "Abstract Syntax Tree", "Natural Language Processing", "Python", "Web Application"],
    tech_stack: ["Python", "FastAPI", "React", "Docker", "PostgreSQL"],
    year: 2025,
    guide: "Dr. A. P. Sharma",
    team: "Rohan Gupta, Sneha Sharma",
    status: "Approved",
    is_showcase: true,
    github_link: "https://github.com/akgec-scholars/code-plagiarism-ast",
    live_link: "https://plag-detector-akgec.web.app",
    submitted_by: "rohan.g@akgec.ac.in",
    faculty_notes: "Verified against 500+ student lab submissions. Excellent parsing accuracy.",
    created_at: new Date(Date.now() - 45 * 86400000).toISOString()
  },
  {
    id: 3,
    title: "IoT Based Smart Home Energy Monitor & Load Controller",
    description: "An Internet of Things (IoT) embedded system to measure household power consumption per appliance and automatically optimize electricity bills using ESP32 microcontrollers and predictive load shedding.",
    abstract: "An Internet of Things (IoT) embedded system to measure household power consumption per appliance and automatically optimize electricity bills using ESP32 microcontrollers and predictive load shedding.",
    domain: "Electrical & Electronics",
    sub_domain: "IoT & Smart Systems",
    tags: ["IoT", "Energy Monitoring", "Smart Home", "ESP32", "Microcontrollers", "Energy Optimization", "Real-Time Monitoring"],
    tech_stack: ["Arduino", "ESP32", "C++", "MQTT", "Node.js"],
    year: 2024,
    guide: "Prof. S. K. Verma",
    team: "Aman Verma, Priya Singh",
    status: "Approved",
    is_showcase: true,
    github_link: "https://github.com/akgec-scholars/smart-energy-iot",
    live_link: "",
    submitted_by: "aman.v@akgec.ac.in",
    faculty_notes: "Hardware prototype tested in Power Lab. Demonstrated 18% peak load reduction.",
    created_at: new Date(Date.now() - 60 * 86400000).toISOString()
  },
  {
    id: 4,
    title: "Decentralized Electronic Voting System with Blockchain Verification",
    description: "A secure digital voting platform built on Ethereum smart contracts and Zero-Knowledge Proofs to ensure transparent, tamper-proof ballot tallying for college student council elections.",
    abstract: "A secure digital voting platform built on Ethereum smart contracts and Zero-Knowledge Proofs to ensure transparent, tamper-proof ballot tallying for college student council elections.",
    domain: "Computer Science & IT",
    sub_domain: "Blockchain & Web3",
    tags: ["Blockchain", "Smart Contracts", "Encryption & Security", "Ethereum", "Decentralized Security", "Web3", "Solidity"],
    tech_stack: ["Solidity", "React", "Node.js", "Docker", "Tailwind CSS"],
    year: 2025,
    guide: "Dr. Meenakshi Sundaram",
    team: "Vikram Sethi, Ananya Roy",
    status: "Approved",
    is_showcase: true,
    github_link: "https://github.com/akgec-scholars/blockchain-voting",
    live_link: "https://evote-akgec.web.app",
    submitted_by: "vikram.s@akgec.ac.in",
    faculty_notes: "Approved for student council mock voting phase.",
    created_at: new Date(Date.now() - 20 * 86400000).toISOString()
  },
  {
    id: 5,
    title: "Autonomous Obstacle Avoidance Rover using LIDAR & ROS",
    description: "Robotics navigation system equipped with 2D LIDAR sensors and Robot Operating System (ROS) for dynamic path planning, obstacle evasion, and SLAM mapping in GPS-denied environments.",
    abstract: "Robotics navigation system equipped with 2D LIDAR sensors and Robot Operating System (ROS) for dynamic path planning, obstacle evasion, and SLAM mapping in GPS-denied environments.",
    domain: "Robotics & Automation",
    sub_domain: "IoT & Smart Systems",
    tags: ["Robotics", "LIDAR", "Autonomous Navigation", "Sensors", "Arduino", "Smart Sensing", "Raspberry Pi"],
    tech_stack: ["Python", "C++", "Raspberry Pi", "Arduino", "ROS"],
    year: 2025,
    guide: "Dr. Sunita Tewari",
    team: "Kabir Mehta, Riya Mittal",
    status: "Approved",
    is_showcase: true,
    github_link: "https://github.com/akgec-scholars/lidar-rover-ros",
    live_link: "",
    submitted_by: "kabir.m@akgec.ac.in",
    faculty_notes: "Autonomous navigation successfully demonstrated in mechanical workshop corridors.",
    created_at: new Date(Date.now() - 15 * 86400000).toISOString()
  },
  {
    id: 6,
    title: "Smart Water Quality Monitoring & Leakage Detection Network",
    description: "Sensor-driven IoT telemetry network to continuous monitor pH, turbidity, dissolved oxygen, and pipe pressure to detect municipal water contamination and physical infrastructure leaks.",
    abstract: "Sensor-driven IoT telemetry network to continuous monitor pH, turbidity, dissolved oxygen, and pipe pressure to detect municipal water contamination and physical infrastructure leaks.",
    domain: "Civil Engineering",
    sub_domain: "IoT & Smart Systems",
    tags: ["IoT", "Smart Sensing", "Water Monitoring", "Real-Time Monitoring", "GIS Mapping", "Sensors"],
    tech_stack: ["Arduino", "Python", "PostgreSQL", "React", "Docker"],
    year: 2024,
    guide: "Prof. R. C. Goel",
    team: "Devansh Singh, Ishita Gupta",
    status: "Approved",
    is_showcase: true,
    github_link: "https://github.com/akgec-scholars/smart-water-telemetry",
    live_link: "",
    submitted_by: "devansh.s@akgec.ac.in",
    faculty_notes: "Implemented across college water tank telemetry nodes.",
    created_at: new Date(Date.now() - 75 * 86400000).toISOString()
  },
  {
    id: 7,
    title: "Hybrid Electric Vehicle Regenerative Braking & BMS Controller",
    description: "Advanced embedded controller optimizing energy recovery during deceleration for small electric vehicles, paired with an active cell-balancing Battery Management System.",
    abstract: "Advanced embedded controller optimizing energy recovery during deceleration for small electric vehicles, paired with an active cell-balancing Battery Management System.",
    domain: "Mechanical Engineering",
    sub_domain: "IoT & Smart Systems",
    tags: ["Energy Optimization", "Real-Time Monitoring", "Smart Sensing", "Load Balancing", "Microcontrollers"],
    tech_stack: ["C++", "Arduino", "MATLAB", "Scikit-Learn"],
    year: 2025,
    guide: "Dr. Rajiv Kumar",
    team: "Arjun Dixit, Neha Kashyap",
    status: "Approved",
    is_showcase: true,
    github_link: "https://github.com/akgec-scholars/ev-regenerative-bms",
    live_link: "",
    submitted_by: "arjun.d@akgec.ac.in",
    faculty_notes: "Regenerative braking test bench efficiency verified at 14.3% recovery.",
    created_at: new Date(Date.now() - 10 * 86400000).toISOString()
  },
  {
    id: 8,
    title: "AI-Driven Clinical Breast Cancer Histopathology Image Classifier",
    description: "Deep Convolutional Neural Network (CNN) with Vision Transformers designed to assist oncologists by accurately classifying benign vs malignant biopsy slides with high sensitivity.",
    abstract: "Deep Convolutional Neural Network (CNN) with Vision Transformers designed to assist oncologists by accurately classifying benign vs malignant biopsy slides with high sensitivity.",
    domain: "Biotechnology",
    sub_domain: "Artificial Intelligence",
    tags: ["Predictive Analytics", "Deep Learning", "Computer Vision", "Object Detection", "AI Chatbot"],
    tech_stack: ["Python", "TensorFlow", "PyTorch", "FastAPI", "React"],
    year: 2025,
    guide: "Dr. Pratibha Singh",
    team: "Simran Kaur, Tanmay Bansal",
    status: "Approved",
    is_showcase: true,
    github_link: "https://github.com/akgec-scholars/histopath-cancer-ai",
    live_link: "https://mediscan-akgec.web.app",
    submitted_by: "simran.k@akgec.ac.in",
    faculty_notes: "Model reached 94.6% F1 score on BreakHis benchmark.",
    created_at: new Date(Date.now() - 5 * 86400000).toISOString()
  },
  {
    id: 9,
    title: "5G-Enabled Remote Patient Health Telemetry & Arrhythmia Detector",
    description: "Wearable sensor node streaming continuous ECG, SpO2, and pulse data over MQTT to an edge inference server for early detection of cardiac arrhythmia anomalies.",
    abstract: "Wearable sensor node streaming continuous ECG, SpO2, and pulse data over MQTT to an edge inference server for early detection of cardiac arrhythmia anomalies.",
    domain: "Electronics & Communication",
    sub_domain: "IoT & Smart Systems",
    tags: ["IoT", "Real-Time Monitoring", "Smart Sensing", "Predictive Analytics", "Sensors"],
    tech_stack: ["C++", "ESP32", "Python", "MQTT", "Flutter"],
    year: 2026,
    guide: "Dr. V. K. Pandey",
    team: "Harshit Saxena, Pooja Mishra",
    status: "Pending Review",
    is_showcase: false,
    github_link: "https://github.com/akgec-scholars/ecg-telemetry-5g",
    live_link: "",
    submitted_by: "harshit.s@akgec.ac.in",
    faculty_notes: "Synopsis submitted for mid-term evaluation. Need clinical calibration proof.",
    created_at: new Date(Date.now() - 3 * 86400000).toISOString()
  },
  {
    id: 10,
    title: "Automated Dual-Axis Solar Tracking System with Dust Detection",
    description: "Solar PV array optimization platform using stepper motors and LDR sensor matrix to track maximum solar irradiance alongside optical dust accumulation alerts.",
    abstract: "Solar PV array optimization platform using stepper motors and LDR sensor matrix to track maximum solar irradiance alongside optical dust accumulation alerts.",
    domain: "Mechanical Engineering",
    sub_domain: "IoT & Smart Systems",
    tags: ["Energy Optimization", "Sensors", "Smart Sensing", "Arduino", "Microcontrollers"],
    tech_stack: ["Arduino", "C++", "Python", "MQTT"],
    year: 2026,
    guide: "Prof. Nitin Goel",
    team: "Kartik Tyagi, Shreya Agarwal",
    status: "Revision Requested",
    is_showcase: false,
    github_link: "https://github.com/akgec-scholars/solar-dualaxis-tracker",
    live_link: "",
    submitted_by: "kartik.t@akgec.ac.in",
    faculty_notes: "High overlap with past year PV projects. Please integrate automated dust cleaning mechanism or MPPT algorithm to ensure uniqueness.",
    created_at: new Date(Date.now() - 2 * 86400000).toISOString()
  }
];

// Precomputed SHA-256 for 'password123':
const DEFAULT_PASSWORD_HASH = "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f";

// Initial Demo Users for Instant Scholar & Faculty Testing
export const INITIAL_USERS = [
  {
    id: 1,
    full_name: "Sachin Kumar",
    email: "sachin@akgec.ac.in",
    password_hash: DEFAULT_PASSWORD_HASH,
    role: "Student",
    department: "Computer Science & IT",
    college_name: "AKGEC",
    mobile_number: "+91 98765 43210",
    bio: "AKGEC Final Year Scholar & Full Stack Innovator passionate about AI and distributed systems.",
    avatar_url: "",
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    full_name: "Dr. A. P. Sharma",
    email: "faculty@akgec.ac.in",
    password_hash: DEFAULT_PASSWORD_HASH,
    role: "Faculty Guide",
    department: "Computer Science & IT",
    college_name: "AKGEC",
    mobile_number: "+91 98112 33445",
    bio: "Professor & Project Evaluation Committee Member at Ajay Kumar Garg Engineering College.",
    avatar_url: "",
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    full_name: "Dr. Pratibha Singh",
    email: "pratibha@akgec.ac.in",
    password_hash: DEFAULT_PASSWORD_HASH,
    role: "Faculty Guide",
    department: "Biotechnology",
    college_name: "AKGEC",
    mobile_number: "+91 98711 22334",
    bio: "Associate Professor & Biotechnology Project Coordinator at AKGEC.",
    avatar_url: "",
    created_at: new Date().toISOString()
  }
];

const STORAGE_KEYS = {
  PROJECTS: 'originix_repository_projects_v3',
  USERS: 'originix_registered_users_v3',
  SESSION: 'originix_user_session_v3',
  CHECKS: 'originix_user_checks_history_v3'
};

function getStorageJSON(key, defaultVal) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
    // eslint-disable-next-line no-unused-vars
  } catch (e) {
    return defaultVal;
  }
}

function setStorageJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    // eslint-disable-next-line no-unused-vars
  } catch (e) {
    // quota exceeded or private mode
  }
}

export function initializeStorage() {
  const currentProjects = getStorageJSON(STORAGE_KEYS.PROJECTS, null);
  if (!currentProjects || !Array.isArray(currentProjects) || currentProjects.length === 0) {
    setStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  }

  const currentUsers = getStorageJSON(STORAGE_KEYS.USERS, null);
  if (!currentUsers || !Array.isArray(currentUsers) || currentUsers.length === 0) {
    setStorageJSON(STORAGE_KEYS.USERS, INITIAL_USERS);
  } else {
    // Ensure default initial users are always seeded
    let updated = false;
    INITIAL_USERS.forEach(initUser => {
      if (!currentUsers.some(u => u.email.toLowerCase() === initUser.email.toLowerCase())) {
        currentUsers.push(initUser);
        updated = true;
      }
    });
    if (updated) {
      setStorageJSON(STORAGE_KEYS.USERS, currentUsers);
    }
  }

  const currentChecks = getStorageJSON(STORAGE_KEYS.CHECKS, null);
  if (!currentChecks) {
    setStorageJSON(STORAGE_KEYS.CHECKS, []);
  }
}

initializeStorage();

// Custom Backend Error to distinguish remote 4xx errors from offline / HTML fallbacks
class BackendError extends Error {
  constructor(message) {
    super(message);
    this.name = 'BackendError';
    this.isBackendError = true;
  }
}

// Client Password Hashing (SHA-256)
async function hashPassword(str) {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode(str);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return str;
  } catch (e) {
    return str; // fallback
  }
}

// Resilient API Fetch Helper with Timeout & Static Host Awareness
async function fetchWithTimeout(resource, options = {}, timeoutMs = 2500) {
  // If running on a static cloud host (e.g. Firebase Hosting, Vercel, Netlify) where no local
  // FastAPI backend is configured at /api, avoid sending network requests that return index.html (200 OK text/html).
  if (
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1' &&
    typeof resource === 'string' &&
    resource.startsWith('/api')
  ) {
    throw new Error('BACKEND_OFFLINE: Static hosting deployment');
  }

  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(resource, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);

    // If static server or error page returned HTML instead of JSON:
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json') && typeof resource === 'string' && resource.startsWith('/api')) {
      throw new Error('BACKEND_OFFLINE: Server returned non-JSON response');
    }

    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

// Tag Normalizer
export function normalizeTag(tag) {
  if (!tag) return "";
  const cleaned = tag.trim().toLowerCase().replace(/[^\w\s]/g, "");
  return cleaned.replace(/\s+/g, " ");
}

// Jaccard & Tag Similarity Engine
export function calculateTagSimilarity(inputTags, projectTags) {
  if (!inputTags || !projectTags || inputTags.length === 0 || projectTags.length === 0) {
    return { score: 0.0, matched_tags: [], jaccard: 0.0, input_coverage: 0.0, proj_coverage: 0.0 };
  }

  const normInputMap = {};
  inputTags.forEach(t => {
    if (t && t.trim()) normInputMap[normalizeTag(t)] = t;
  });

  const normProjMap = {};
  projectTags.forEach(t => {
    if (t && t.trim()) normProjMap[normalizeTag(t)] = t;
  });

  const setInput = new Set(Object.keys(normInputMap));
  const setProj = new Set(Object.keys(normProjMap));

  if (setInput.size === 0 || setProj.size === 0) {
    return { score: 0.0, matched_tags: [], jaccard: 0.0, input_coverage: 0.0, proj_coverage: 0.0 };
  }

  const intersection = new Set([...setInput].filter(x => setProj.has(x)));
  const union = new Set([...setInput, ...setProj]);

  const jaccardScore = intersection.size / union.size;
  const inputCoverage = intersection.size / setInput.size;
  const projCoverage = intersection.size / setProj.size;

  const compositeScore = (inputCoverage * 0.55) + (jaccardScore * 0.35) + (projCoverage * 0.10);
  const compositePercentage = Math.round(compositeScore * 1000) / 10;
  const matchedOriginalTags = [...intersection].map(k => normInputMap[k] || normProjMap[k]);

  return {
    score: compositePercentage,
    matched_tags: matchedOriginalTags,
    jaccard: Math.round(jaccardScore * 1000) / 10,
    input_coverage: Math.round(inputCoverage * 1000) / 10,
    proj_coverage: Math.round(projCoverage * 1000) / 10
  };
}

// Title Word Similarity
export function calculateTitleSimilarity(title1, title2) {
  if (!title1 || !title2) return 0.0;
  const stopWords = new Set(["a", "an", "the", "using", "for", "in", "with", "and", "of", "system", "based", "to", "on"]);
  const extractWords = (t) => {
    const matches = t.toLowerCase().match(/\b\w+\b/g) || [];
    return new Set(matches.filter(w => !stopWords.has(w) && w.length > 2));
  };

  const w1 = extractWords(title1);
  const w2 = extractWords(title2);

  if (w1.size === 0 || w2.size === 0) return 0.0;

  const intersection = new Set([...w1].filter(x => w2.has(x)));
  const minLen = Math.min(w1.size, w2.size);
  return Math.round(((intersection.size / minLen) * 100) * 10) / 10;
}

// Master Idea Evaluator
export function evaluateIdea(inputTitle, inputDomain, inputTags, existingProjects, subDomains = [], features = []) {
  const analysisResults = [];
  let maxSimilarity = 0.0;
  let mostSimilarProject = null;

  const combinedInputTags = [...(inputTags || [])];
  if (subDomains && subDomains.length) combinedInputTags.push(...subDomains);
  if (features && features.length) combinedInputTags.push(...features);

  for (const proj of existingProjects) {
    const projDomain = proj.domain || "";
    const domainMatch = (
      projDomain.trim().toLowerCase().includes(inputDomain.trim().toLowerCase()) ||
      inputDomain.trim().toLowerCase().includes(projDomain.trim().toLowerCase())
    );

    const projTags = [...(proj.tags || [])];
    if (proj.tech_stack && Array.isArray(proj.tech_stack)) projTags.push(...proj.tech_stack);
    if (proj.sub_domain) projTags.push(proj.sub_domain);

    const tagSim = calculateTagSimilarity(combinedInputTags, projTags);
    const titleSim = calculateTitleSimilarity(inputTitle, proj.title || "");

    let combinedSim = (tagSim.score * 0.70) + (titleSim * 0.30);
    if (!domainMatch) combinedSim *= 0.85;

    combinedSim = Math.min(100.0, Math.round(combinedSim * 10) / 10);

    const matchDetail = {
      project_id: proj.id,
      title: proj.title,
      domain: proj.domain,
      sub_domain: proj.sub_domain || "",
      tags: projTags,
      similarity: combinedSim,
      tag_similarity: tagSim.score,
      title_similarity: titleSim,
      matched_tags: tagSim.matched_tags,
      domain_match: domainMatch,
      is_showcase: Boolean(proj.is_showcase)
    };

    analysisResults.push(matchDetail);

    if (combinedSim > maxSimilarity) {
      maxSimilarity = combinedSim;
      mostSimilarProject = matchDetail;
    }
  }

  analysisResults.sort((a, b) => b.similarity - a.similarity);

  // Standardized Thresholds:
  // > 60% -> RED (High Overlap)
  // 30% - 60% -> YELLOW (Moderate Overlap)
  // < 30% -> GREEN (Unique & Fresh)
  let status = "GREEN";
  let badgeColor = "green";
  let statusTitle = "Fresh & Unique Project (<30% Overlap)";
  let statusMessage = `Low similarity score (${maxSimilarity}%). Excellent! Your project idea appears distinct and original.`;
  let recommendation = "Great job! Your project idea is ready for formal faculty guide approval.";

  if (maxSimilarity > 60.0) {
    status = "RED";
    badgeColor = "red";
    statusTitle = "High Similarity Detected (>60% Overlap)";
    statusMessage = `High similarity detected (${maxSimilarity}%). Significant technical or functional overlap with existing project: "${mostSimilarProject?.title || 'Senior Project'}".`;
    recommendation = "Consider pivoting your core algorithms, focusing on a unique target audience, or integrating novel technical modules.";
  } else if (maxSimilarity >= 30.0) {
    status = "YELLOW";
    badgeColor = "yellow";
    statusTitle = "Moderate Overlap Detected (30%-60%)";
    statusMessage = `Moderate similarity score (${maxSimilarity}%). Project shares some features or tech stack with existing repository entries.`;
    recommendation = "Highlight your unique technical differentiators, novel hardware integration, or custom dataset to ensure faculty approval.";
  }

  // Generate unique recommendations
  const poolEnhancements = [
    "Differential Privacy", "Edge AI Processing", "Federated Learning", "Zero-Knowledge Proofs",
    "AST Graph Matching", "Real-Time Telemetry", "Explainable AI (XAI)", "Energy Harvesting",
    "Blockchain Audit Trail", "Zero Trust Auth", "Biometric Encryption", "MQTT Microservices"
  ];

  const suggestedUniqueTags = poolEnhancements
    .filter(t => !combinedInputTags.some(ct => normalizeTag(ct) === normalizeTag(t)))
    .slice(0, 4);

  return {
    status,
    badge_color: badgeColor,
    status_title: statusTitle,
    status_message: statusMessage,
    recommendation,
    max_similarity: maxSimilarity,
    most_similar_project: mostSimilarProject,
    all_matches: analysisResults.slice(0, 5),
    suggested_tags: suggestedUniqueTags,
    suggested_unique_tags: suggestedUniqueTags, // Both property names supported!
    input_analyzed: {
      title: inputTitle,
      domain: inputDomain,
      tags_count: combinedInputTags.length
    }
  };
}

// Unified API Service
export const apiService = {

  // 1. GET PROJECTS (Hybrid: Backend First -> Local Fallback)
  async getProjects(filter = {}) {
    // Attempt backend fetch
    try {
      let url = '/api/projects?';
      if (filter.domain && filter.domain !== 'All') {
        url += `domain=${encodeURIComponent(filter.domain)}&`;
      }
      if (filter.search && filter.search.trim()) {
        url += `search=${encodeURIComponent(filter.search.trim())}&`;
      }

      const res = await fetchWithTimeout(url, {}, 2000);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          // Sync backend data to local cache if no active filters
          if (!filter.search && (!filter.domain || filter.domain === 'All')) {
            setStorageJSON(STORAGE_KEYS.PROJECTS, data);
          }
          return data;
        }
      }
    } catch (err) {
      // Backend offline or timeout -> proceed to local storage
    }

    // Local Storage Fallback
    const projects = getStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    let result = [...projects];

    if (filter.domain && filter.domain !== 'All') {
      const domFilter = filter.domain.toLowerCase();
      result = result.filter(p => (p.domain || '').toLowerCase().includes(domFilter));
    }

    if (filter.search && filter.search.trim()) {
      const q = filter.search.toLowerCase().trim();
      result = result.filter(p => {
        const titleMatch = (p.title || '').toLowerCase().includes(q);
        const descMatch = (p.description || '').toLowerCase().includes(q);
        const tagMatch = (p.tags || []).some(t => t.toLowerCase().includes(q));
        const techMatch = (p.tech_stack || []).some(t => t.toLowerCase().includes(q));
        const teamMatch = (p.team || '').toLowerCase().includes(q);
        const guideMatch = (p.guide || '').toLowerCase().includes(q);
        return titleMatch || descMatch || tagMatch || techMatch || teamMatch || guideMatch;
      });
    }

    result.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    return result;
  },

  // 2. GET SINGLE PROJECT
  async getProject(projectId) {
    try {
      const res = await fetchWithTimeout(`/api/projects/${projectId}`, {}, 1500);
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    const projects = getStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    return projects.find(p => p.id === Number(projectId)) || null;
  },

  // 3. UPLOAD PROJECT SHOWCASE
  async uploadProject(showcaseForm) {
    if (!showcaseForm.title || !showcaseForm.title.trim()) {
      throw new Error('Please enter a project title.');
    }
    if (!showcaseForm.abstract || !showcaseForm.abstract.trim()) {
      throw new Error('Please enter a project abstract or description.');
    }
    if (!showcaseForm.tech_stack || showcaseForm.tech_stack.length === 0) {
      throw new Error('Please select or specify at least one tech stack tag.');
    }

    // Perform similarity validation against existing projects
    const allProjects = getStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    const evalResult = evaluateIdea(
      showcaseForm.title,
      showcaseForm.domain,
      showcaseForm.tech_stack,
      allProjects,
      showcaseForm.sub_domain ? [showcaseForm.sub_domain] : [],
      []
    );

    if (evalResult.status === 'RED' && !showcaseForm.force_upload) {
      const error = new Error(`Duplicate Project Detected! Similarity score: ${evalResult.max_similarity}%. Submission blocked due to close overlap with "${evalResult.most_similar_project?.title}".`);
      error.status = 'RED';
      error.similarity_eval = evalResult;
      throw error;
    }

    // Attempt backend POST
    try {
      const res = await fetchWithTimeout('/api/projects/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(showcaseForm)
      }, 3000);

      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.project) {
          const localProjs = getStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
          localProjs.unshift(data.project);
          setStorageJSON(STORAGE_KEYS.PROJECTS, localProjs);
          return data;
        }
      } else if (res) {
        const errData = await res.json().catch(() => null);
        if (errData && errData.detail) throw new BackendError(errData.detail);
      }
    } catch (err) {
      if (err.isBackendError || (err.message && err.message.includes('Duplicate'))) throw err;
      // Backend offline -> proceed with local persistence
    }

    // Local save
    const combinedTags = Array.from(new Set([
      ...showcaseForm.tech_stack,
      ...(showcaseForm.sub_domain ? [showcaseForm.sub_domain] : [])
    ]));

    const newProject = {
      id: Date.now(),
      title: showcaseForm.title.trim(),
      description: showcaseForm.abstract.trim(),
      abstract: showcaseForm.abstract.trim(),
      domain: showcaseForm.domain || 'Computer Science & IT',
      sub_domain: showcaseForm.sub_domain || 'Artificial Intelligence',
      tags: combinedTags,
      tech_stack: showcaseForm.tech_stack,
      github_link: showcaseForm.github_link || '',
      live_link: showcaseForm.live_link || '',
      is_showcase: true,
      year: parseInt(showcaseForm.year, 10) || 2026,
      guide: showcaseForm.guide || 'Prof. S. K. Sharma',
      team: showcaseForm.team || 'Student Scholar Team',
      status: evalResult.status === 'RED' ? 'Under Review (Flagged)' : 'Showcase Approved',
      submitted_by: showcaseForm.user_email || 'scholar@akgec.ac.in',
      faculty_notes: evalResult.status === 'RED' ? 'Flagged for high similarity review by coordinator.' : '',
      created_at: new Date().toISOString()
    };

    allProjects.unshift(newProject);
    setStorageJSON(STORAGE_KEYS.PROJECTS, allProjects);

    // Save to user check history
    if (showcaseForm.user_email) {
      const checks = getStorageJSON(STORAGE_KEYS.CHECKS, []);
      checks.unshift({
        id: Date.now(),
        user_email: showcaseForm.user_email,
        title: showcaseForm.title,
        stream: showcaseForm.domain,
        sub_domains: showcaseForm.sub_domain ? [showcaseForm.sub_domain] : [],
        tags: showcaseForm.tech_stack,
        features: ['Uploaded Showcase Project'],
        similarity_score: evalResult.max_similarity,
        status: evalResult.status,
        status_title: evalResult.status_title,
        created_at: new Date().toISOString()
      });
      setStorageJSON(STORAGE_KEYS.CHECKS, checks);
    }

    return {
      message: 'Project successfully uploaded to ORIGINIX Showcase!',
      project: newProject,
      similarity_eval: evalResult
    };
  },

  // 4. VALIDATE IDEA (Similarity Wizard Check)
  async validateIdea(wizardData) {
    try {
      const res = await fetchWithTimeout('/api/validate-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: wizardData.title,
          domain: wizardData.stream || wizardData.domain,
          sub_domains: wizardData.sub_domains || [],
          tags: wizardData.tags || [],
          features: wizardData.features || [],
          user_email: wizardData.user_email || null
        })
      }, 3000);

      if (res.ok) {
        const result = await res.json();
        // Ensure both properties are present
        if (!result.suggested_tags && result.suggested_unique_tags) {
          result.suggested_tags = result.suggested_unique_tags;
        }
        return result;
      }
    } catch (e) {
      // Backend offline -> run client evaluator
    }

    const projects = getStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    const evalResult = evaluateIdea(
      wizardData.title || 'Untitled Innovation Project',
      wizardData.domain || wizardData.stream || 'Computer Science & IT',
      wizardData.tags || [],
      projects,
      wizardData.sub_domains || [],
      wizardData.features || []
    );

    if (wizardData.user_email) {
      const checks = getStorageJSON(STORAGE_KEYS.CHECKS, []);
      checks.unshift({
        id: Date.now(),
        user_email: wizardData.user_email,
        title: wizardData.title,
        stream: wizardData.domain || wizardData.stream,
        sub_domains: wizardData.sub_domains || [],
        tags: wizardData.tags || [],
        features: wizardData.features || [],
        similarity_score: evalResult.max_similarity,
        status: evalResult.status,
        status_title: evalResult.status_title,
        created_at: new Date().toISOString()
      });
      setStorageJSON(STORAGE_KEYS.CHECKS, checks);
    }

    return evalResult;
  },

  // 5. UPDATE PROJECT STATUS (Faculty Review & Sign-Off)
  async updateProjectStatus(projectId, statusData) {
    try {
      const res = await fetchWithTimeout(`/api/projects/${projectId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(statusData)
      }, 2500);

      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.project) {
          // Update local cache
          const projects = getStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
          const idx = projects.findIndex(p => p.id === Number(projectId));
          if (idx !== -1) {
            projects[idx] = data.project;
            setStorageJSON(STORAGE_KEYS.PROJECTS, projects);
          }
          return data;
        }
      }
    } catch (e) {
      // backend offline
    }

    // Local Storage Update
    const projects = getStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    const idx = projects.findIndex(p => p.id === Number(projectId));
    if (idx === -1) throw new Error('Project not found');

    projects[idx] = {
      ...projects[idx],
      status: statusData.status,
      faculty_notes: statusData.faculty_notes !== undefined ? statusData.faculty_notes : projects[idx].faculty_notes
    };

    setStorageJSON(STORAGE_KEYS.PROJECTS, projects);
    return {
      message: `Project status successfully updated to ${statusData.status}`,
      project: projects[idx]
    };
  },

  // 6. USER CHECKS HISTORY
  async getUserChecks(email) {
    if (!email) return [];
    try {
      const res = await fetchWithTimeout(`/api/user/checks?email=${encodeURIComponent(email)}`, {}, 2000);
      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data) return data;
      }
    } catch (e) {
      // fallback
    }

    const checks = getStorageJSON(STORAGE_KEYS.CHECKS, []);
    return checks.filter(c => (c.user_email || '').toLowerCase() === email.toLowerCase());
  },

  // 7. DELETE USER CHECK RECORD
  async deleteUserCheck(checkId, email) {
    try {
      await fetchWithTimeout(`/api/user/checks/${checkId}?email=${encodeURIComponent(email)}`, {
        method: 'DELETE'
      }, 2000);
    } catch (e) {
      // local
    }

    const checks = getStorageJSON(STORAGE_KEYS.CHECKS, []);
    const updated = checks.filter(c => c.id !== checkId);
    setStorageJSON(STORAGE_KEYS.CHECKS, updated);
    return { success: true };
  },

  // 8. AUTHENTICATION: REGISTER
  async register(formData) {
    const emailClean = (formData.email || '').trim().toLowerCase();
    if (!emailClean || !emailClean.includes('@') || !emailClean.includes('.')) {
      throw new Error('Please enter a valid institutional email address.');
    }
    if (!formData.full_name || !formData.full_name.trim()) {
      throw new Error('Please enter your full name.');
    }
    if (!formData.password || formData.password.length < 4) {
      throw new Error('Password must be at least 4 characters long.');
    }

    // Try backend registration if available locally
    try {
      const res = await fetchWithTimeout('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: formData.full_name.trim(),
          email: emailClean,
          password: formData.password,
          college_name: formData.college_name || 'AKGEC',
          mobile_number: formData.mobile_number || '',
          role: formData.role || 'Student',
          department: formData.department || 'Computer Science & IT'
        })
      }, 3000);

      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.user) {
          setStorageJSON(STORAGE_KEYS.SESSION, data.user);
          localStorage.setItem('originix_user', JSON.stringify(data.user));
          return data;
        }
      } else if (res) {
        const err = await res.json().catch(() => null);
        if (err && err.detail) throw new BackendError(err.detail);
      }
    } catch (err) {
      if (err.isBackendError) {
        throw err;
      }
      // Backend offline or non-JSON -> proceed with local registration
    }

    const users = getStorageJSON(STORAGE_KEYS.USERS, INITIAL_USERS);
    const existing = users.find(u => u.email.toLowerCase() === emailClean);
    if (existing) {
      throw new Error('An account with this email already exists. Please login instead.');
    }

    const passwordHash = await hashPassword(formData.password);

    const newUser = {
      id: Date.now(),
      full_name: formData.full_name.trim(),
      email: emailClean,
      password_hash: passwordHash,
      password: formData.password,
      college_name: formData.college_name || 'AKGEC',
      mobile_number: formData.mobile_number || '',
      role: formData.role || 'Student',
      department: formData.department || 'Computer Science & IT',
      bio: formData.bio || 'AKGEC Scholar passionate about student project innovation.',
      avatar_url: formData.avatar_url || '',
      created_at: new Date().toISOString()
    };

    users.push(newUser);
    setStorageJSON(STORAGE_KEYS.USERS, users);

    const safeUser = { ...newUser };
    delete safeUser.password_hash;
    delete safeUser.password;
    setStorageJSON(STORAGE_KEYS.SESSION, safeUser);
    localStorage.setItem('originix_user', JSON.stringify(safeUser));

    return {
      message: 'Account created successfully! Welcome to Originix.',
      user: safeUser
    };
  },

  // 9. AUTHENTICATION: LOGIN
  async login(formData) {
    const emailClean = (formData.email || '').trim().toLowerCase();
    if (!emailClean || !emailClean.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (!formData.password) {
      throw new Error('Please enter your password.');
    }

    // Try backend login if available locally
    try {
      const res = await fetchWithTimeout('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailClean,
          password: formData.password
        })
      }, 3000);

      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.user) {
          setStorageJSON(STORAGE_KEYS.SESSION, data.user);
          localStorage.setItem('originix_user', JSON.stringify(data.user));
          return data;
        }
      } else if (res) {
        const err = await res.json().catch(() => null);
        if (err && err.detail) throw new BackendError(err.detail);
      }
    } catch (err) {
      if (err.isBackendError) {
        throw err;
      }
      // Backend offline -> proceed with local login
    }

    const users = getStorageJSON(STORAGE_KEYS.USERS, INITIAL_USERS);
    const user = users.find(u => u.email.toLowerCase() === emailClean);

    if (!user) {
      throw new Error('No account found with this email. Please check your credentials or click "Create Account".');
    }

    const inputHash = await hashPassword(formData.password);
    const isMatch = (
      user.password_hash === inputHash ||
      user.password === formData.password ||
      (user.password_hash === DEFAULT_PASSWORD_HASH && formData.password === 'password123')
    );

    if (!isMatch) {
      throw new Error('Incorrect password. Please try again or use "Forgot password?".');
    }

    const safeUser = { ...user };
    delete safeUser.password_hash;
    delete safeUser.password;
    setStorageJSON(STORAGE_KEYS.SESSION, safeUser);
    localStorage.setItem('originix_user', JSON.stringify(safeUser));

    return {
      message: 'Login successful! Welcome back.',
      user: safeUser
    };
  },

  // 10. FORGOT PASSWORD (REQUEST OTP)
  async forgotPassword(email) {
    const emailClean = (email || '').trim().toLowerCase();
    if (!emailClean || !emailClean.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }

    try {
      const res = await fetchWithTimeout('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailClean })
      }, 2500);

      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data) return data;
      } else if (res) {
        const err = await res.json().catch(() => null);
        if (err && err.detail) throw new BackendError(err.detail);
      }
    } catch (e) {
      if (e.isBackendError) throw e;
    }

    // Local fallback check
    const users = getStorageJSON(STORAGE_KEYS.USERS, INITIAL_USERS);
    const user = users.find(u => u.email.toLowerCase() === emailClean);
    if (!user) {
      throw new Error('No registered account found with this email.');
    }

    return {
      message: `Password reset verification code sent to ${emailClean}`,
      otp_simulated: '123456',
      email: emailClean
    };
  },

  // 11. RESET PASSWORD (CONFIRM WITH OTP)
  async resetPassword({ email, otp_code, new_password }) {
    const emailClean = (email || '').trim().toLowerCase();
    if (!emailClean || !emailClean.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (!otp_code || otp_code.trim() !== '123456') {
      throw new Error('Invalid 6-digit verification code. Please enter 123456.');
    }
    if (!new_password || new_password.length < 4) {
      throw new Error('New password must be at least 4 characters long.');
    }

    try {
      const res = await fetchWithTimeout('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailClean,
          otp_code: otp_code.trim(),
          new_password: new_password
        })
      }, 3000);

      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.user) {
          setStorageJSON(STORAGE_KEYS.SESSION, data.user);
          localStorage.setItem('originix_user', JSON.stringify(data.user));
          return data;
        }
      } else if (res) {
        const err = await res.json().catch(() => null);
        if (err && err.detail) throw new BackendError(err.detail);
      }
    } catch (e) {
      if (e.isBackendError) throw e;
    }

    // Local fallback update
    const users = getStorageJSON(STORAGE_KEYS.USERS, INITIAL_USERS);
    const userIdx = users.findIndex(u => u.email.toLowerCase() === emailClean);
    if (userIdx === -1) {
      throw new Error('No registered account found with this email.');
    }

    const newHash = await hashPassword(new_password);
    users[userIdx] = {
      ...users[userIdx],
      password_hash: newHash,
      password: new_password
    };
    setStorageJSON(STORAGE_KEYS.USERS, users);

    const safeUser = { ...users[userIdx] };
    delete safeUser.password_hash;
    delete safeUser.password;
    setStorageJSON(STORAGE_KEYS.SESSION, safeUser);
    localStorage.setItem('originix_user', JSON.stringify(safeUser));

    return {
      message: 'Password successfully reset! You can now sign in with your new password.',
      user: safeUser
    };
  },

  // 10. AUTHENTICATION: LOGOUT
  async logout() {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    localStorage.removeItem('originix_user');
    return { success: true };
  },

  // 11. AUTHENTICATION: GET CURRENT USER
  getCurrentUser() {
    return getStorageJSON(STORAGE_KEYS.SESSION, null) || 
           getStorageJSON('originix_user', null);
  },

  // 12. USER PROFILE UPDATE
  async updateProfile(profileData) {
    const emailClean = (profileData.email || '').trim().toLowerCase();

    // Try backend update
    try {
      const res = await fetchWithTimeout('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData)
      }, 2500);

      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.user) {
          setStorageJSON(STORAGE_KEYS.SESSION, data.user);
          localStorage.setItem('originix_user', JSON.stringify(data.user));
          return data;
        }
      }
    } catch (e) {
      // local
    }

    const users = getStorageJSON(STORAGE_KEYS.USERS, INITIAL_USERS);
    const userIdx = users.findIndex(u => u.email.toLowerCase() === emailClean);

    if (userIdx === -1) {
      throw new Error('User not found.');
    }

    users[userIdx] = {
      ...users[userIdx],
      full_name: profileData.full_name || users[userIdx].full_name,
      bio: profileData.bio !== undefined ? profileData.bio : users[userIdx].bio,
      mobile_number: profileData.mobile_number !== undefined ? profileData.mobile_number : users[userIdx].mobile_number,
      department: profileData.department || users[userIdx].department,
      avatar_url: profileData.avatar_url !== undefined ? profileData.avatar_url : users[userIdx].avatar_url
    };

    setStorageJSON(STORAGE_KEYS.USERS, users);

    const safeUser = { ...users[userIdx] };
    delete safeUser.password_hash;
    delete safeUser.password;
    setStorageJSON(STORAGE_KEYS.SESSION, safeUser);
    localStorage.setItem('originix_user', JSON.stringify(safeUser));

    return {
      message: 'Profile updated successfully!',
      user: safeUser
    };
  },

  // 13. SEED / RESET DATA
  async seedData() {
    try {
      await fetchWithTimeout('/api/seed?force=true', { method: 'POST' }, 2000);
    } catch (e) {
      // local
    }

    setStorageJSON(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    setStorageJSON(STORAGE_KEYS.USERS, INITIAL_USERS);
    return { message: "Master past projects & demo accounts successfully synchronized." };
  }
};

export default apiService;
