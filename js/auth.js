// ═══════════════════════════════════════════════════════
// AUTH.JS – Multi-User Authentication & JD Adaptive Engine
// ApexPrep AI – Personal Lifetime Career & Interview Mentor
// Manages profiles, multi-role JD presets, and Lifetime Mode
// ═══════════════════════════════════════════════════════

class AuthManager {
  constructor() {
    this.usersKey = 'apex_users_db';
    this.sessionKey = 'apex_active_user_id';
    this.users = this.loadUsers();
    this.currentUser = null;

    this.init();
  }

  init() {
    // Seed default demo profiles if DB empty or update demo accounts to Kelwin Mariyaraj S.
    if (this.users.length === 0 || this.users.some(u => u.name === 'Priya Sharma' || u.name === 'Arjun Varma' || !this.users.find(u => u.id === 'user_kelwin_sde'))) {
      this.users = [];
      this.seedDefaultProfiles();
    }

    // Check active session (persistent login)
    const activeId = localStorage.getItem(this.sessionKey);
    this.currentUser = this.users.find(u => u.id === activeId) || null;
  }

  isLoggedIn() {
    return !!this.currentUser;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem(this.sessionKey);
    if (window.analytics) {
      window.analytics.switchUser('guest');
    }
    if (window.app) {
      window.app.showAuthPage('login');
    }
  }

  loadUsers() {
    try {
      const data = localStorage.getItem(this.usersKey);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  saveUsers() {
    try {
      localStorage.setItem(this.usersKey, JSON.stringify(this.users));
    } catch (e) {
      console.warn('Failed to save users database:', e);
    }
  }

  seedDefaultProfiles() {
    // 1. Kelwin Mariyaraj S. (Technical Support Engineer - Zoho)
    const kelwinJD = `Role: Technical Support Engineer
Company: Zoho Corporation
Location: Chennai / Remote / Hybrid

Job Overview:
As a Technical Support Engineer at Zoho, you will resolve complex technical and product issues for global customers across Zoho's suite (Zoho CRM, Zoho Mail, Zoho Desk, Zoho Books).

Key Responsibilities:
- Provide high-quality technical assistance via phone, email, and live chat to global clients.
- Troubleshoot networking, DNS, email protocol (IMAP/POP/SMTP), domain verification, and authentication issues.
- Diagnose software application errors, reproduce bugs, and coordinate with product development teams for fixes.
- Explain product configurations, workflows, and features clearly to both technical and non-technical users.
- Manage customer escalations with empathy, patience, and professional communication to maintain high CSAT.
- Document troubleshooting procedures, contribute to internal knowledge bases, and log case tickets accurately.

Requirements:
- Bachelor's degree in Computer Science, AI/ML, Information Technology, or related discipline.
- Sound knowledge of computer fundamentals, operating systems, networking (DNS, IP, HTTP/HTTPS), and basic databases (SQL).
- Basic programming and scripting awareness (Python, HTML).
- Excellent English verbal and written communication skills with neutral, polite articulation.
- Analytical problem-solving mindset with patience and adaptability under pressure.`;

    const kelwin = {
      id: 'user_kelwin_default',
      name: 'Kelwin Mariyaraj S.',
      email: 'kelwin.mariyaraj@gmail.com',
      password: 'password123',
      college: 'Dr. N.G.P. Arts and Science College, Coimbatore',
      degree: 'B.Sc. Computer Science (AI & ML)',
      targetCompany: 'Zoho Corporation',
      targetRole: 'Technical Support Engineer',
      trainingDays: 9,
      interviewDate: '2026-11-23',
      jobDescription: kelwinJD,
      skills: 'Python, HTML, Basic Programming, VS Code, Android Studio, Networking, DNS, Customer Support',
      projects: 'Personal Healthcare Prediction Model (Python, ML); Personal Portfolio Website (HTML, CSS)',
      certifications: 'NPTEL Python, Simplilearn Front-End, Simplilearn AI, Infosys Springboard AI Search',
      strengths: 'Communication, Problem-solving, Adaptability, Teamwork, Patience, Willingness to learn',
      createdAt: new Date().toISOString()
    };
    kelwin.parsedCompetencies = this.parseJobDescription(kelwinJD, kelwin.targetRole);
    kelwin.timetable = this.generateDynamicTimetable(kelwin.trainingDays, kelwin.targetRole, kelwin.parsedCompetencies);

    // 2. Priya Sharma (Software Development Engineer - Google / Tech)
    const sdeJD = `Role: Software Development Engineer (SDE)
Company: Google / Tier-1 Tech
Location: Bengaluru / Hyderabad

Job Overview:
Design, build, and maintain large-scale distributed software applications and scalable REST APIs.

Key Responsibilities:
- Write clean, robust, and maintainable code in Python, JavaScript/TypeScript, or Java.
- Implement efficient algorithms, data structures (Arrays, Hash Maps, Trees, Graphs), and system components.
- Design database schemas and write optimized SQL queries.
- Participate in code reviews, automated unit testing, and continuous integration pipelines.
- Collaborate with product designers and engineering teams to ship high-impact features.

Requirements:
- Strong problem-solving skills in Data Structures and Algorithms.
- Proficient in Python, JavaScript, Git, and relational databases.
- Strong understanding of OS concepts, memory management, and RESTful web architectures.`;

    const kelwinSDE = {
      id: 'user_kelwin_sde',
      name: 'Kelwin Mariyaraj S.',
      email: 'kelwin.sde@gmail.com',
      password: 'password123',
      college: 'Dr. N.G.P. Arts and Science College, Coimbatore',
      degree: 'B.Sc. Computer Science (AI & ML)',
      targetCompany: 'Google / Tech Enterprise',
      targetRole: 'Software Development Engineer',
      trainingDays: 14,
      interviewDate: this.calculateInterviewDate(14),
      jobDescription: sdeJD,
      skills: 'Python, Data Structures, Algorithms, JavaScript, SQL, REST APIs, Git, Docker',
      projects: 'Personal Healthcare Prediction Model (Python, ML); Personal Portfolio Website (HTML, CSS)',
      certifications: 'AWS Certified Developer, NPTEL Python, Simplilearn Front-End',
      strengths: 'Algorithmic Thinking, System Design, Debugging, Fast Learner',
      createdAt: new Date().toISOString()
    };
    kelwinSDE.parsedCompetencies = this.parseJobDescription(sdeJD, kelwinSDE.targetRole);
    kelwinSDE.timetable = this.generateDynamicTimetable(kelwinSDE.trainingDays, kelwinSDE.targetRole, kelwinSDE.parsedCompetencies);

    // 3. Kelwin Mariyaraj S. (Lifetime Career Preparation Mode - AI & ML)
    const aiJD = `Role: AI & Machine Learning Engineer
Company: Premier Tech & AI Innovation Labs
Location: Remote / Global

Job Overview:
Develop, evaluate, and deploy intelligent machine learning and deep learning models into production workflows.

Key Responsibilities:
- Build machine learning pipelines using Python, Scikit-Learn, PyTorch, and Hugging Face.
- Preprocess structured and unstructured datasets, engineer features, and perform exploratory data analysis.
- Fine-tune large language models (LLMs) and build retrieval-augmented generation (RAG) applications.
- Evaluate model accuracy, precision, recall, latency, and drift in live production environments.
- Communicate findings and AI metrics effectively to executive stakeholders.`;

    const kelwinAI = {
      id: 'user_kelwin_lifetime',
      name: 'Kelwin Mariyaraj S.',
      email: 'kelwin.ai@gmail.com',
      password: 'password123',
      college: 'Dr. N.G.P. Arts and Science College, Coimbatore',
      degree: 'B.Sc. Computer Science (AI & ML)',
      targetCompany: 'Premier AI Innovation Labs',
      targetRole: 'AI & Machine Learning Specialist',
      trainingDays: 'lifetime',
      interviewDate: 'Lifetime Career Mode',
      jobDescription: aiJD,
      skills: 'Python, PyTorch, Scikit-Learn, LLMs, NLP, Vector DBs, SQL, Cloud Deployment',
      projects: 'Personal Healthcare Prediction Model (Python, ML); Personal Portfolio Website (HTML, CSS)',
      certifications: 'NPTEL Python, Infosys Springboard AI Search, Simplilearn AI',
      strengths: 'Analytical Rigor, Curiosity, Deep Research, Communication',
      createdAt: new Date().toISOString()
    };
    kelwinAI.parsedCompetencies = this.parseJobDescription(aiJD, kelwinAI.targetRole);
    kelwinAI.timetable = this.generateDynamicTimetable('lifetime', kelwinAI.targetRole, kelwinAI.parsedCompetencies);

    this.users.push(kelwin, kelwinSDE, kelwinAI);
    this.saveUsers();
    this.currentUser = null;
  }

  register(userData) {
    const email = userData.email.trim().toLowerCase();
    const existing = this.users.find(u => u.email.toLowerCase() === email);
    if (existing) {
      throw new Error('An account with this email already exists. Please log in.');
    }

    const trainingDays = userData.trainingDays === 'lifetime' || userData.trainingDays === 0 ? 'lifetime' : (parseInt(userData.trainingDays, 10) || 7);
    const targetRole = userData.targetRole?.trim() || 'Software Engineer';
    const targetCompany = userData.targetCompany?.trim() || 'Leading Tech Company';
    const jd = userData.jobDescription?.trim() || this.getDefaultJDForRole(targetRole);

    const newUser = {
      id: 'user_' + Date.now(),
      name: userData.name.trim(),
      email: email,
      password: userData.password || 'password123',
      college: userData.college?.trim() || 'University / College',
      degree: userData.degree?.trim() || 'Engineering / Science',
      targetCompany: targetCompany,
      targetRole: targetRole,
      trainingDays: trainingDays,
      interviewDate: trainingDays === 'lifetime' ? 'Lifetime Career Mode' : (userData.interviewDate || this.calculateInterviewDate(trainingDays)),
      jobDescription: jd,
      skills: userData.skills?.trim() || 'Computer Fundamentals, Communication, Problem Solving',
      projects: userData.projects?.trim() || '',
      certifications: userData.certifications?.trim() || '',
      strengths: userData.strengths?.trim() || 'Problem Solving, Communication, Adaptability',
      createdAt: new Date().toISOString()
    };

    // Analyze JD & generate custom timetable
    newUser.parsedCompetencies = this.parseJobDescription(jd, newUser.targetRole);
    newUser.timetable = this.generateDynamicTimetable(trainingDays, newUser.targetRole, newUser.parsedCompetencies);

    this.users.push(newUser);
    this.saveUsers();
    this.setCurrentUser(newUser.id);
    return newUser;
  }

  login(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const user = this.users.find(u => u.email.toLowerCase() === cleanEmail);
    if (!user) {
      throw new Error('No candidate account found with this email. Please register.');
    }
    if (user.password && user.password !== password) {
      throw new Error('Incorrect password. Please try again.');
    }

    this.setCurrentUser(user.id);
    return user;
  }

  setCurrentUser(userId) {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      this.currentUser = user;
      localStorage.setItem(this.sessionKey, user.id);
      
      // Switch user-isolated analytics
      if (window.analytics) {
        window.analytics.switchUser(user.id);
      }

      // Update global DATA.candidate
      this.syncWithGlobalData();
      
      // Refresh UI if app is running
      if (window.app) {
        window.app.applyUserProfile(this.currentUser);
      }
    }
  }

  syncWithGlobalData() {
    if (!this.currentUser || !window.DATA) return;

    const u = this.currentUser;
    DATA.candidate.name = u.name;
    DATA.candidate.firstName = u.name.split(/\s+/)[0] || u.name;
    DATA.candidate.college = u.college;
    DATA.candidate.degree = u.degree;
    DATA.candidate.interviewCompany = u.targetCompany;
    DATA.candidate.interviewRole = u.targetRole;
    DATA.candidate.interviewDate = u.trainingDays === 'lifetime' 
      ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) 
      : new Date(u.interviewDate + 'T09:00:00+05:30');

    // Sync timetable
    if (u.timetable && u.timetable.length) {
      DATA.timetable = u.timetable;
    }
  }

  parseJobDescription(jdText, roleTitle) {
    const lower = (jdText + ' ' + roleTitle).toLowerCase();

    const competencies = {
      isSupport: false,
      isDevelopment: false,
      isDatabase: false,
      isNetworking: false,
      isCloudSecurity: false,
      isCustomerFacing: false,
      isAI: false,
      keySkills: []
    };

    // Check networking / protocols
    if (/dns|ip address|tcp|udp|http|https|smtp|imap|pop|routing|domain|ssl|tls/i.test(lower)) {
      competencies.isNetworking = true;
      competencies.keySkills.push('Networking (DNS, IP, HTTP, Email Protocols)');
    }

    // Check customer support / service
    if (/support|customer|client|troubleshoot|crm|ticket|helpdesk|chat|voice support|csat/i.test(lower)) {
      competencies.isSupport = true;
      competencies.isCustomerFacing = true;
      competencies.keySkills.push('Customer Support & Escalation Troubleshooting');
    }

    // Check software development
    if (/python|javascript|typescript|java|c\+\+|coding|developer|software engineer|sde|api|git|data structure/i.test(lower)) {
      competencies.isDevelopment = true;
      competencies.keySkills.push('Programming, Algorithms & Software Architecture');
    }

    // Check databases
    if (/sql|database|mysql|postgresql|mongodb|queries|schema|join/i.test(lower)) {
      competencies.isDatabase = true;
      competencies.keySkills.push('Database Systems & SQL Optimization');
    }

    // Check AI / ML
    if (/ai|machine learning|deep learning|nlp|llm|pytorch|tensorflow|model|data science/i.test(lower)) {
      competencies.isAI = true;
      competencies.keySkills.push('Artificial Intelligence & Machine Learning');
    }

    // Check cloud & security
    if (/cloud|aws|azure|gcp|linux|docker|kubernetes|devops|bash|security/i.test(lower)) {
      competencies.isCloudSecurity = true;
      competencies.keySkills.push('Cloud Architecture & Operating Systems');
    }

    if (competencies.keySkills.length === 0) {
      competencies.keySkills.push('Core Problem Solving & Professional Communication');
    }

    return competencies;
  }

  generateDynamicTimetable(totalDays, roleTitle, competencies) {
    const timetable = [];
    const today = new Date();

    const dayThemes = [];

    // Day 1 / Stage 1: Diagnostic & Orientation
    dayThemes.push({
      focus: `Diagnostic Baseline & ${roleTitle} Career Mastery`,
      topics: [
        { time: '9:00 AM', topic: `Role Blueprint: Industry Expectations for ${roleTitle}`, type: 'learn' },
        { time: '11:00 AM', topic: 'Initial Skill Diagnostic Assessment (Aptitude & Technical)', type: 'practice' },
        { time: '2:00 PM', topic: 'English Communication: Professional Self-Introduction', type: 'learn' },
        { time: '4:30 PM', topic: 'Spoken Introduction Voice Recording & AI Fluency Check', type: 'practice' }
      ]
    });

    // Technical modules
    if (competencies.isNetworking || competencies.isSupport) {
      dayThemes.push({
        focus: 'Networking, DNS & Web Protocol Deep Dive',
        topics: [
          { time: '9:00 AM', topic: 'DNS Resolution Cycle, IP Addressing, Subnetting & Port Fundamentals', type: 'learn' },
          { time: '11:00 AM', topic: 'HTTP/HTTPS Status Codes, SSL Handshakes & Browser Debugging', type: 'practice' },
          { time: '2:00 PM', topic: 'Live Customer Support Scenario: Network Latency / Domain Downtime', type: 'mock' },
          { time: '4:30 PM', topic: 'Technical Quiz: Networking & Protocol Architectures (15 Qs)', type: 'practice' }
        ]
      });
    }

    if (competencies.isCustomerFacing || competencies.isSupport) {
      dayThemes.push({
        focus: 'Customer Excellence, De-escalation & Communication',
        topics: [
          { time: '9:00 AM', topic: 'The 8-Step Problem Diagnosis & Root Cause Framework', type: 'learn' },
          { time: '11:00 AM', topic: 'De-escalating Angry Customers with Empathetic Phrasing', type: 'learn' },
          { time: '2:00 PM', topic: 'Live Customer Call Simulation (Voice-to-Voice AI Mode)', type: 'mock' },
          { time: '4:30 PM', topic: 'Executive Email Drafting & Knowledge Base Documentation Drill', type: 'practice' }
        ]
      });
    }

    if (competencies.isDevelopment || competencies.isAI) {
      dayThemes.push({
        focus: 'Coding Mastery, Data Structures & System Logic',
        topics: [
          { time: '9:00 AM', topic: 'Python / Algorithm Drills: Arrays, Dictionaries, Recursion & Complexity', type: 'learn' },
          { time: '11:00 AM', topic: 'Clean Code Practices, Error Handling & API Integration', type: 'practice' },
          { time: '2:00 PM', topic: 'Technical Coding Interview: Live Problem Solving & Explanation', type: 'mock' },
          { time: '4:30 PM', topic: 'Technical Assessment Quiz: Coding, Logic & Debugging', type: 'practice' }
        ]
      });
    }

    dayThemes.push({
      focus: 'Aptitude, Logical Reasoning & Speed Math',
      topics: [
        { time: '9:00 AM', topic: 'Speed Math Shortcuts: Percentages, Ratios & Profit/Loss', type: 'learn' },
        { time: '11:00 AM', topic: 'Time & Work, Speed & Distance High-Frequency Practice Set', type: 'practice' },
        { time: '2:00 PM', topic: 'Logical Reasoning: Series, Coding-Decoding, Blood Relations', type: 'practice' },
        { time: '4:30 PM', topic: 'Timed Aptitude Mini-Test (20 Questions Under 20 Mins)', type: 'practice' }
      ]
    });

    dayThemes.push({
      focus: 'Verbal Ability & Group Discussion (Round 2)',
      topics: [
        { time: '9:00 AM', topic: 'Grammar Precision: Sentence Correction, Tenses & Prepositions', type: 'learn' },
        { time: '11:00 AM', topic: 'Active/Passive Voice & Error Spotting Rapid-Fire Drill', type: 'practice' },
        { time: '2:00 PM', topic: 'Group Discussion Simulation: Tech, AI & Industry Debates', type: 'mock' },
        { time: '4:30 PM', topic: 'Vocabulary Building: 5 Power Words + Tamil Equivalents', type: 'learn' }
      ]
    });

    dayThemes.push({
      focus: 'Full Mock Written Exam (Round 1 Simulation)',
      topics: [
        { time: '9:00 AM', topic: 'Comprehensive Revision of Aptitude, Verbal & Tech Topics', type: 'review' },
        { time: '10:30 AM', topic: '⏱️ Full 60-Minute Mock Written Examination Simulator', type: 'mock' },
        { time: '1:00 PM', topic: 'Detailed Mistake Analysis & Gap Review', type: 'review' },
        { time: '3:30 PM', topic: 'Targeted Practice on Lowest Scoring Sections', type: 'practice' }
      ]
    });

    dayThemes.push({
      focus: 'Full Mock Interview Day (Technical & HR)',
      topics: [
        { time: '9:00 AM', topic: 'Round 3: Deep Technical & Scenario Voice Interview', type: 'mock' },
        { time: '11:30 AM', topic: 'Round 4: Behavioral STAR Method & Culture Fit Interview', type: 'mock' },
        { time: '2:00 PM', topic: 'Stress Interview Mode: Tough Follow-up Questions', type: 'mock' },
        { time: '4:30 PM', topic: 'Performance Radar Chart Review & Weak Area Polishing', type: 'review' }
      ]
    });

    dayThemes.push({
      focus: 'Final Polish, Corporate Insights & Peak Confidence',
      topics: [
        { time: '9:00 AM', topic: 'Target Company Product Architecture & Leadership Principles', type: 'learn' },
        { time: '11:00 AM', topic: 'Top 15 Most Expected Questions – Quick Fire Voice Drill', type: 'review' },
        { time: '2:00 PM', topic: 'Final Dress Rehearsal Mock Interview (Full Voice Loop)', type: 'mock' },
        { time: '4:30 PM', topic: 'Mindset Calibration, Confidence Rituals & Readiness Check', type: 'review' }
      ]
    });

    // Handle LIFETIME MODE (Generates 7-day cyclical roadmap that renews continuously)
    if (totalDays === 'lifetime' || totalDays === 0) {
      for (let i = 0; i < 7; i++) {
        const scheduleDate = new Date(today);
        scheduleDate.setDate(today.getDate() + i);
        const dayName = scheduleDate.toLocaleDateString('en-IN', { weekday: 'long' });
        const dateStr = scheduleDate.toISOString().split('T')[0];
        const theme = dayThemes[i % dayThemes.length];

        timetable.push({
          date: dateStr,
          dayName: dayName,
          dayNumber: i + 1,
          focus: `Weekly Cycle · Day ${i + 1}: ${theme.focus}`,
          isLifetime: true,
          sessions: theme.topics
        });
      }
      return timetable;
    }

    // Fixed N-day plan
    const daysCount = parseInt(totalDays, 10) || 7;
    for (let i = 0; i < daysCount; i++) {
      const scheduleDate = new Date(today);
      scheduleDate.setDate(today.getDate() + i);
      const dateStr = scheduleDate.toISOString().split('T')[0];
      const dayName = scheduleDate.toLocaleDateString('en-IN', { weekday: 'long' });

      let theme;
      if (i === daysCount - 1) {
        theme = dayThemes[dayThemes.length - 1]; // Final polish on last day
      } else if (i === daysCount - 2 && daysCount >= 3) {
        theme = dayThemes[dayThemes.length - 2]; // Full mock day on penultimate day
      } else {
        theme = dayThemes[i % (dayThemes.length - 2)];
      }

      timetable.push({
        date: dateStr,
        dayName: dayName,
        dayNumber: i + 1,
        focus: `Day ${i + 1}: ${theme.focus}`,
        sessions: theme.topics
      });
    }

    return timetable;
  }

  calculateInterviewDate(trainingDays) {
    if (trainingDays === 'lifetime' || trainingDays === 0) return 'Lifetime Career Mode';
    const d = new Date();
    d.setDate(d.getDate() + (parseInt(trainingDays, 10) || 7));
    return d.toISOString().split('T')[0];
  }

  getDefaultJDForRole(role) {
    const roleLower = (role || '').toLowerCase();
    if (roleLower.includes('software') || roleLower.includes('sde') || roleLower.includes('developer')) {
      return `Role: Software Development Engineer\nCompany: Technology Leader\n\nKey Responsibilities:\n- Design, code, and test scalable software systems and RESTful APIs.\n- Apply algorithms, data structures, and object-oriented design patterns.\n- Optimize database queries and system performance.\n- Collaborate across Agile teams with git workflows and code reviews.`;
    }
    if (roleLower.includes('ai') || roleLower.includes('machine learning') || roleLower.includes('data')) {
      return `Role: AI & Machine Learning Engineer\nCompany: AI Technology Firm\n\nKey Responsibilities:\n- Build, evaluate, and deploy machine learning models in Python.\n- Engineer features from complex data and evaluate precision/recall.\n- Work with neural networks, NLP, and modern AI libraries.\n- Present data insights clearly to product teams.`;
    }
    return `Role: ${role || 'Technical Specialist'}\nCompany: Global Organization\n\nKey Responsibilities:\n- Diagnose, troubleshoot and resolve technical inquiries for clients.\n- Communicate clearly and professionally across phone, email and chat.\n- Escalate unresolved defects with comprehensive documentation.\n- Collaborate with development and QA teams to improve user experience.\n- Maintain adaptability, active listening and calm problem solving.`;
  }
}

window.authManager = new AuthManager();
