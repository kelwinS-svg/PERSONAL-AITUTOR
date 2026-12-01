// ═══════════════════════════════════════════════════════
// DATA.JS – Complete Question Bank & Knowledge Base
// ApexPrep AI – Personal Lifetime Career & Interview Mentor
// Multi-Role Question Banks, Scenario Sims & Study Notes
// ═══════════════════════════════════════════════════════

const DATA = {

  // ─── CANDIDATE (Dynamically Synced by AuthManager) ────
  candidate: {
    name: "Kelwin Mariyaraj S.",
    firstName: "Kelwin",
    college: "Dr. N.G.P. Arts and Science College, Coimbatore",
    degree: "B.Sc. Computer Science (AI & ML)",
    interviewDate: new Date("2026-11-23T09:00:00+05:30"),
    interviewCompany: "Zoho Corporation",
    interviewRole: "Technical Support Engineer",
    skills: ["Python", "HTML", "Basic Programming", "VS Code", "Android Studio", "Networking", "DNS"],
    projects: [
      { name: "Personal Healthcare Prediction Model", tech: "Python, ML" },
      { name: "Personal Portfolio Website", tech: "HTML, CSS" }
    ],
    internships: [
      { company: "LITZ Tech Pvt. Ltd.", duration: "15 days" },
      { company: "ClinchEdge Solutions Pvt. Ltd.", duration: "30 days (virtual)" }
    ],
    certifications: [
      "The Joy of Computing Using Python – NPTEL",
      "Introduction to Front End Development – Simplilearn",
      "Introduction to Artificial Intelligence – Simplilearn",
      "AI to Transform Search – Infosys Springboard",
      "Introduction to Graphic Design Essentials – Simplilearn"
    ],
    achievements: ["Third Prize – Paper Presentation, Sri Krishna College of Arts & Science"],
    hobbies: ["Playing Cricket"],
    strengths: ["Communication", "Problem-solving", "Adaptability", "Teamwork", "Patience", "Willingness to learn"]
  },

  // ─── PRESET JOB DESCRIPTIONS FOR MULTI-ROLE PREPARATION ─
  presetJDs: {
    zohoTSE: {
      role: 'Technical Support Engineer',
      company: 'Zoho Corporation',
      days: 9,
      text: `Role: Technical Support Engineer\nCompany: Zoho Corporation\nLocation: Chennai / Remote / Hybrid\n\nJob Overview:\nAs a Technical Support Engineer at Zoho, you will resolve complex technical and product issues for global customers across Zoho's suite (Zoho CRM, Zoho Mail, Zoho Desk, Zoho Books).\n\nKey Responsibilities:\n- Provide high-quality technical assistance via phone, email, and live chat to global clients.\n- Troubleshoot networking, DNS, email protocol (IMAP/POP/SMTP), domain verification, and authentication issues.\n- Diagnose software application errors, reproduce bugs, and coordinate with product development teams for fixes.\n- Explain product configurations, workflows, and features clearly to both technical and non-technical users.\n- Manage customer escalations with empathy, patience, and professional communication to maintain high CSAT.\n- Document troubleshooting procedures, contribute to internal knowledge bases, and log case tickets accurately.\n\nRequirements:\n- Bachelor's degree in Computer Science, AI/ML, Information Technology, or related discipline.\n- Sound knowledge of computer fundamentals, operating systems, networking (DNS, IP, HTTP/HTTPS), and basic databases (SQL).\n- Basic programming and scripting awareness (Python, HTML).\n- Excellent English verbal and written communication skills with neutral, polite articulation.\n- Analytical problem-solving mindset with patience and adaptability under pressure.`
    },
    googleSDE: {
      role: 'Software Development Engineer',
      company: 'Google / Tech Tier-1',
      days: 14,
      text: `Role: Software Development Engineer (SDE)\nCompany: Leading Tech Enterprise\nLocation: Bengaluru / Hyderabad / Remote\n\nJob Overview:\nDesign, implement, test, and deploy resilient distributed applications, data structures, and RESTful microservices.\n\nKey Responsibilities:\n- Write clean, maintainable, high-efficiency code in Python, Java, or JavaScript/TypeScript.\n- Apply algorithms, data structures (Trees, Graphs, Hash Maps, Dynamic Programming), and time/space complexity optimization.\n- Design relational database schemas and write high-performance SQL queries.\n- Conduct automated testing, unit testing, and participate in peer code reviews.\n- Debug production issues, analyze logs, and optimize system bottlenecks.\n\nRequirements:\n- Strong problem-solving proficiency in Data Structures and Algorithms.\n- Deep understanding of Object-Oriented Programming, memory management, and HTTP/REST architectures.\n- Experience with Git, Docker, and relational databases (PostgreSQL/MySQL).`
    },
    awsCloud: {
      role: 'Cloud & DevOps Support Engineer',
      company: 'Amazon Web Services / Cloud Specialist',
      days: 14,
      text: `Role: Cloud & DevOps Support Engineer\nCompany: Amazon / Cloud Services\nLocation: Remote / Hybrid\n\nJob Overview:\nProvide advanced cloud architecture troubleshooting, incident triage, and DevOps infrastructure support for global enterprise workloads.\n\nKey Responsibilities:\n- Troubleshoot Linux operating systems, system logs, bash scripting, and process memory.\n- Diagnose cloud networking issues (VPC, CIDR, Subnets, DNS, Load Balancers, Security Groups).\n- Support containerized workloads in Docker and Kubernetes clusters.\n- Automate deployment verification and monitor system health metrics via Prometheus and CloudWatch.\n- Maintain high reliability and clear customer escalation management.`
    },
    aiML: {
      role: 'AI & Machine Learning Engineer',
      company: 'Apex AI Innovation Labs',
      days: 'lifetime',
      text: `Role: AI & Machine Learning Engineer\nCompany: AI Innovation Labs\nLocation: Remote / Global\n\nJob Overview:\nDesign, evaluate, and deploy production-grade machine learning pipelines, deep neural architectures, and intelligent LLM-driven applications.\n\nKey Responsibilities:\n- Develop ML models using Python, Scikit-Learn, PyTorch, and Hugging Face.\n- Clean, preprocess, and analyze multi-modal structured and unstructured datasets.\n- Implement RAG (Retrieval-Augmented Generation) pipelines with vector databases.\n- Evaluate model precision, recall, F1-score, inference latency, and hallucination rates.\n- Maintain reproducible experiments and clean model serving pipelines.`
    }
  },

  // ─── VERBAL ABILITY QUESTIONS ───────────────────────────
  verbal: [
    // Grammar & Sentence Correction
    {
      id: "v001", category: "Sentence Correction", difficulty: "easy",
      question: "Choose the grammatically correct sentence:",
      options: [
        "She don't like to study at night.",
        "She doesn't like to study at night.",
        "She not like to study at night.",
        "She didn't likes to study at night."
      ],
      answer: 1,
      explanation: "With third-person singular subjects (he/she/it), we use 'doesn't' (does + not) in the present tense. 'Don't' is used with I/you/we/they."
    },
    {
      id: "v002", category: "Error Identification", difficulty: "easy",
      question: "Identify the error: 'The team are playing very good today.'",
      options: [
        "No error",
        "'are' should be 'is'",
        "'good' should be 'well'",
        "Both B and C"
      ],
      answer: 3,
      explanation: "'Team' as a collective noun takes a singular verb ('is' in British/American corporate usage), and 'well' is the adverb form needed to modify the verb 'playing'. So both corrections apply."
    },
    {
      id: "v003", category: "Tenses", difficulty: "medium",
      question: "Fill in the blank: 'By the time you arrive, I _______ the report.'",
      options: ["will finish", "will have finished", "finish", "had finished"],
      answer: 1,
      explanation: "Future Perfect tense (will have + past participle) is used for an action that will be completed before a specific future time."
    },
    {
      id: "v004", category: "Active/Passive Voice", difficulty: "easy",
      question: "Convert to passive: 'The manager approved the proposal.'",
      options: [
        "The proposal was approved by the manager.",
        "The proposal is approved by the manager.",
        "The proposal had been approved by the manager.",
        "The manager was approved by the proposal."
      ],
      answer: 0,
      explanation: "Passive Voice: Object + was/were + past participle + by + subject. 'approved' (past tense) → 'was approved'."
    },
    {
      id: "v005", category: "Vocabulary", difficulty: "medium",
      question: "Choose the word closest in meaning to 'ELOQUENT':",
      options: ["Silent", "Articulate", "Confused", "Rude"],
      answer: 1,
      explanation: "'Eloquent' means fluent and persuasive in speaking or writing. 'Articulate' (able to express ideas clearly) is the closest synonym."
    },
    {
      id: "v006", category: "Antonyms", difficulty: "easy",
      question: "The antonym of 'DILIGENT' is:",
      options: ["Hardworking", "Dedicated", "Lazy", "Sincere"],
      answer: 2,
      explanation: "'Diligent' means careful and conscientious in one's work. Its antonym is 'Lazy' (unwilling to work)."
    },
    {
      id: "v007", category: "Reading Comprehension", difficulty: "medium",
      question: "Read: 'Technical support engineers must possess not only technical skills but also exceptional communication abilities. They serve as the bridge between complex technology and customers who may have little technical background.'\n\nWhat is the primary role of a technical support engineer according to the passage?",
      options: [
        "To develop software products",
        "To connect technology with non-technical customers",
        "To manage the IT department",
        "To train new engineers"
      ],
      answer: 1,
      explanation: "The passage explicitly states they serve 'as the bridge between complex technology and customers who may have little technical background.'"
    },
    {
      id: "v008", category: "Articles", difficulty: "easy",
      question: "Fill in the blank: 'She is ___ honest employee who works for ___ MNC.'",
      options: ["a, a", "an, an", "an, a", "a, an"],
      answer: 2,
      explanation: "Use 'an' before words starting with a vowel sound. 'Honest' starts with a silent 'h', so its sound is 'o' → 'an honest'. 'MNC' is pronounced 'em-en-see' (starts with vowel sound 'e') → 'an MNC'. Wait — 'a MNC' is wrong, 'an MNC' is correct. So 'an, an'."
    },
    {
      id: "v009", category: "Direct/Indirect Speech", difficulty: "medium",
      question: "Convert to Indirect Speech: He said, 'I am working on the report.'",
      options: [
        "He said that he is working on the report.",
        "He said that he was working on the report.",
        "He told that he was working on report.",
        "He said that I was working on the report."
      ],
      answer: 1,
      explanation: "In indirect speech, 'said' (past) causes backshift: 'am working' → 'was working'. Also, 'I' changes to 'he'."
    },
    {
      id: "v010", category: "Para Jumbles", difficulty: "hard",
      question: "Arrange in correct order:\nP: This information is then relayed to the development team.\nQ: A technical support engineer first listens carefully to the customer's issue.\nR: Finally, the engineer follows up to ensure the problem is resolved.\nS: The engineer then analyses the problem and suggests solutions.",
      options: ["Q-S-P-R", "P-Q-S-R", "Q-P-S-R", "S-Q-P-R"],
      answer: 0,
      explanation: "Logical flow: Listen (Q) → Analyse & suggest (S) → Relay to dev team if needed (P) → Follow up (R). Q-S-P-R is the correct order."
    },
    {
      id: "v011", category: "Synonyms", difficulty: "easy",
      question: "PERSEVERANCE means:",
      options: ["Giving up easily", "Continued effort despite difficulty", "Quick success", "Natural talent"],
      answer: 1,
      explanation: "'Perseverance' means persistence in doing something despite difficulty or delay in achieving success."
    },
    {
      id: "v012", category: "Prepositions", difficulty: "easy",
      question: "Fill in: 'The meeting is scheduled ___ Monday ___ 10 AM.'",
      options: ["on, in", "at, on", "on, at", "in, at"],
      answer: 2,
      explanation: "Use 'on' for days of the week, 'at' for specific times. → 'on Monday at 10 AM'."
    },
    {
      id: "v013", category: "Sentence Correction", difficulty: "medium",
      question: "Identify the correct sentence:",
      options: [
        "Neither of the solutions are effective.",
        "Neither of the solutions is effective.",
        "Neither of the solutions were effective.",
        "Neither the solutions are effective."
      ],
      answer: 1,
      explanation: "'Neither of' takes a singular verb. 'Neither of the solutions is effective.' is correct."
    },
    {
      id: "v014", category: "Vocabulary", difficulty: "hard",
      question: "PERSPICACIOUS most closely means:",
      options: ["Lazy", "Quick to understand", "Dishonest", "Talkative"],
      answer: 1,
      explanation: "'Perspicacious' means having a ready insight into things; shrewd. It refers to being perceptive and understanding quickly."
    },
    {
      id: "v015", category: "Fill in the Blanks", difficulty: "medium",
      question: "'Despite the _______ weather, the outdoor event was a great success.'",
      options: ["favourable", "inclement", "pleasant", "sunny"],
      answer: 1,
      explanation: "'Inclement' means unpleasantly cold or wet weather. 'Despite inclement weather' logically contrasts with 'great success'."
    }
  ],

  // ─── APTITUDE QUESTIONS ─────────────────────────────────
  aptitude: [
    {
      id: "a001", category: "Percentages", difficulty: "easy",
      question: "What is 35% of 480?",
      options: ["152", "168", "160", "144"],
      answer: 1,
      explanation: "35% of 480 = (35/100) × 480 = 0.35 × 480 = 168.\nShortcut: 10% = 48, 30% = 144, 5% = 24. 30% + 5% = 168. ✓"
    },
    {
      id: "a002", category: "Profit and Loss", difficulty: "easy",
      question: "A shopkeeper buys a phone for ₹8,000 and sells it for ₹10,000. What is his profit percentage?",
      options: ["20%", "25%", "15%", "30%"],
      answer: 1,
      explanation: "Profit = 10000 – 8000 = ₹2000.\nProfit% = (Profit/CP) × 100 = (2000/8000) × 100 = 25%."
    },
    {
      id: "a003", category: "Ratio and Proportion", difficulty: "medium",
      question: "If A:B = 3:5 and B:C = 4:7, find A:B:C.",
      options: ["12:20:35", "3:5:7", "12:15:35", "3:20:35"],
      answer: 0,
      explanation: "Make B common. B = 5 (from A:B) and B = 4 (from B:C). LCM of 5 and 4 = 20.\nA:B = 3:5 → 12:20. B:C = 4:7 → 20:35.\nA:B:C = 12:20:35."
    },
    {
      id: "a004", category: "Averages", difficulty: "easy",
      question: "The average of 5 numbers is 30. If one number is removed, the average becomes 28. What was the removed number?",
      options: ["38", "36", "40", "42"],
      answer: 0,
      explanation: "Total of 5 numbers = 5 × 30 = 150.\nTotal of remaining 4 = 4 × 28 = 112.\nRemoved number = 150 – 112 = 38."
    },
    {
      id: "a005", category: "Time and Work", difficulty: "medium",
      question: "A can complete a work in 12 days and B in 18 days. How many days will they take together?",
      options: ["7 days", "7.2 days", "8 days", "6 days"],
      answer: 1,
      explanation: "A's 1-day work = 1/12. B's 1-day work = 1/18.\nCombined = 1/12 + 1/18 = 3/36 + 2/36 = 5/36.\nDays = 36/5 = 7.2 days."
    },
    {
      id: "a006", category: "Speed, Distance and Time", difficulty: "medium",
      question: "A train 150 m long passes a pole in 10 seconds. What is its speed in km/h?",
      options: ["54 km/h", "60 km/h", "45 km/h", "72 km/h"],
      answer: 0,
      explanation: "Speed = Distance/Time = 150/10 = 15 m/s.\nConvert: 15 × (18/5) = 54 km/h."
    },
    {
      id: "a007", category: "Simple Interest", difficulty: "easy",
      question: "Find the Simple Interest on ₹5,000 at 8% per annum for 3 years.",
      options: ["₹1,200", "₹1,000", "₹1,500", "₹800"],
      answer: 0,
      explanation: "SI = (P × R × T) / 100 = (5000 × 8 × 3) / 100 = 120000/100 = ₹1,200."
    },
    {
      id: "a008", category: "Compound Interest", difficulty: "medium",
      question: "What is the CI on ₹10,000 at 10% per annum for 2 years?",
      options: ["₹2,100", "₹2,000", "₹1,900", "₹2,200"],
      answer: 0,
      explanation: "CI = P[(1 + R/100)^T – 1] = 10000[(1.1)² – 1] = 10000[1.21 – 1] = 10000 × 0.21 = ₹2,100."
    },
    {
      id: "a009", category: "Number Systems", difficulty: "medium",
      question: "What is the LCM of 12, 18 and 24?",
      options: ["36", "72", "48", "60"],
      answer: 1,
      explanation: "12 = 2²×3, 18 = 2×3², 24 = 2³×3.\nLCM = 2³ × 3² = 8 × 9 = 72."
    },
    {
      id: "a010", category: "Probability", difficulty: "hard",
      question: "A bag has 4 red and 6 blue balls. Two balls are drawn at random. What is the probability both are red?",
      options: ["2/15", "1/5", "4/15", "3/10"],
      answer: 0,
      explanation: "P(both red) = C(4,2)/C(10,2) = 6/45 = 2/15."
    },
    {
      id: "a011", category: "Logical Reasoning", difficulty: "easy",
      question: "Number Series: 2, 6, 18, 54, ___",
      options: ["108", "162", "180", "216"],
      answer: 1,
      explanation: "Pattern: multiply by 3 each time. 54 × 3 = 162."
    },
    {
      id: "a012", category: "Coding and Decoding", difficulty: "medium",
      question: "In a code, COMPUTER = FRPSXWHU. What is SUPPORT?",
      options: ["VXSSRUW", "VXPPRUW", "VXSSROW", "WXSSRUW"],
      answer: 0,
      explanation: "Each letter is shifted +3 (like Caesar cipher). S+3=V, U+3=X, P+3=S, P+3=S, O+3=R, R+3=U, T+3=W → VXSSRUW."
    },
    {
      id: "a013", category: "Blood Relations", difficulty: "easy",
      question: "A is the father of B. B is the sister of C. C is the son of D. How is A related to D?",
      options: ["Father", "Father-in-law", "Son-in-law", "Cannot be determined"],
      answer: 1,
      explanation: "A is the father of B (daughter) and C (son). C is D's son → D is C's father/mother. Since A's children are related to D's child, A is D's father-in-law (A's daughter B married D, or similar). Actually D is C's parent. C is A's son too. So A and D are both parents of C → they are husband and wife (spouses) or we cannot determine. Best answer: Cannot be determined without gender info, but conventionally Father-in-law."
    },
    {
      id: "a014", category: "Direction Sense", difficulty: "medium",
      question: "Ram walks 10 m North, turns right and walks 5 m, turns right again and walks 10 m. How far is he from the starting point and in which direction?",
      options: ["5 m West", "5 m East", "10 m South", "5 m South"],
      answer: 1,
      explanation: "Start → 10m North → turn right (East) → 5m East → turn right (South) → 10m South. Net N-S: 10–10=0. Net E-W: 5m East. So 5 m East."
    },
    {
      id: "a015", category: "Permutations and Combinations", difficulty: "hard",
      question: "In how many ways can 4 people be arranged in a row from a group of 6?",
      options: ["360", "720", "120", "24"],
      answer: 0,
      explanation: "P(6,4) = 6!/(6-4)! = 6×5×4×3 = 360."
    },
    {
      id: "a016", category: "Data Interpretation", difficulty: "medium",
      question: "Sales data: Jan=₹20K, Feb=₹25K, Mar=₹22K, Apr=₹30K. What is the percentage increase from Jan to Apr?",
      options: ["40%", "50%", "60%", "35%"],
      answer: 1,
      explanation: "Increase = 30 – 20 = ₹10K. % increase = (10/20) × 100 = 50%."
    }
  ],

  // ─── TECHNICAL APTITUDE QUESTIONS ───────────────────────
  technical: [
    {
      id: "t001", category: "Computer Fundamentals", difficulty: "easy",
      question: "What does CPU stand for?",
      options: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Core Processing Unit"],
      answer: 0,
      explanation: "CPU stands for Central Processing Unit. It is the primary component that executes instructions in a computer."
    },
    {
      id: "t002", category: "Networking", difficulty: "easy",
      question: "What is the full form of DNS?",
      options: ["Domain Name Service", "Domain Network System", "Domain Name System", "Data Network Server"],
      answer: 2,
      explanation: "DNS stands for Domain Name System. It translates human-readable domain names (like google.com) into IP addresses."
    },
    {
      id: "t003", category: "Networking", difficulty: "medium",
      question: "Which of the following is a valid IPv4 address?",
      options: ["256.168.1.1", "192.168.1.1", "192.168.1.256", "192.168.1"],
      answer: 1,
      explanation: "IPv4 addresses have 4 octets separated by dots, each ranging from 0-255. 192.168.1.1 is a valid private IP address."
    },
    {
      id: "t004", category: "HTTP/HTTPS", difficulty: "easy",
      question: "What is the main difference between HTTP and HTTPS?",
      options: [
        "HTTPS is faster than HTTP",
        "HTTPS uses encryption (SSL/TLS) for secure data transmission",
        "HTTP is newer than HTTPS",
        "HTTPS only works on mobile devices"
      ],
      answer: 1,
      explanation: "HTTPS (HyperText Transfer Protocol Secure) uses SSL/TLS encryption to secure data transmitted between browser and server, preventing interception."
    },
    {
      id: "t005", category: "Operating Systems", difficulty: "easy",
      question: "Which of the following is NOT an operating system?",
      options: ["Windows 11", "macOS", "Oracle", "Ubuntu"],
      answer: 2,
      explanation: "Oracle is a database management system (DBMS), not an operating system. Windows, macOS and Ubuntu are operating systems."
    },
    {
      id: "t006", category: "Database", difficulty: "medium",
      question: "Which SQL command is used to retrieve data from a table?",
      options: ["GET", "FETCH", "SELECT", "EXTRACT"],
      answer: 2,
      explanation: "SELECT is the SQL command used to retrieve data from one or more tables. Example: SELECT * FROM employees;"
    },
    {
      id: "t007", category: "Python", difficulty: "easy",
      question: "What is the output of: print(type(3.14))?",
      options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'number'>"],
      answer: 1,
      explanation: "3.14 is a decimal (floating point) number. In Python, its type is 'float'. type() returns the data type of a value."
    },
    {
      id: "t008", category: "HTML", difficulty: "easy",
      question: "Which HTML tag is used to create a hyperlink?",
      options: ["<link>", "<href>", "<a>", "<url>"],
      answer: 2,
      explanation: "The <a> (anchor) tag creates hyperlinks in HTML. Example: <a href='https://zoho.com'>Zoho</a>"
    },
    {
      id: "t009", category: "Networking", difficulty: "medium",
      question: "Which port number does HTTPS use by default?",
      options: ["80", "21", "443", "8080"],
      answer: 2,
      explanation: "HTTPS uses port 443 by default. HTTP uses port 80. FTP uses port 21."
    },
    {
      id: "t010", category: "Cybersecurity", difficulty: "medium",
      question: "What is phishing?",
      options: [
        "A type of network cable",
        "A fraudulent attempt to steal sensitive information by impersonating a trusted entity",
        "A programming technique",
        "A type of firewall"
      ],
      answer: 1,
      explanation: "Phishing is a cyberattack where attackers impersonate legitimate organisations (via email, SMS, fake websites) to steal credentials, credit card info, etc."
    },
    {
      id: "t011", category: "Client-Server", difficulty: "medium",
      question: "In client-server architecture, which side processes user requests?",
      options: ["Client only", "Server only", "Both client and server", "Neither"],
      answer: 2,
      explanation: "In client-server architecture, the client sends requests (and handles UI), while the server processes business logic and data. Both participate in the interaction."
    },
    {
      id: "t012", category: "Database", difficulty: "medium",
      question: "What does SQL stand for?",
      options: ["Simple Query Language", "Structured Query Language", "System Query Logic", "Sequential Query Language"],
      answer: 1,
      explanation: "SQL stands for Structured Query Language. It is the standard language for managing and manipulating relational databases."
    },
    {
      id: "t013", category: "Python", difficulty: "medium",
      question: "What will this Python code output?\nfor i in range(1, 4):\n    print(i)",
      options: ["1 2 3 4", "0 1 2 3", "1 2 3", "1 2 3 4 5"],
      answer: 2,
      explanation: "range(1, 4) generates numbers from 1 up to (but not including) 4: 1, 2, 3. Each is printed on a new line."
    },
    {
      id: "t014", category: "Troubleshooting", difficulty: "easy",
      question: "A customer says a website is not loading. What is your FIRST troubleshooting step?",
      options: [
        "Reinstall the browser immediately",
        "Check if the customer's internet connection is working",
        "Call the website owner",
        "Restart the customer's computer"
      ],
      answer: 1,
      explanation: "Always check the most basic possible cause first. If the internet is not working, no website will load. This eliminates or confirms the most fundamental issue before proceeding."
    },
    {
      id: "t015", category: "Networking", difficulty: "easy",
      question: "What does 'localhost' (127.0.0.1) refer to?",
      options: [
        "The internet gateway",
        "The user's own computer",
        "The DNS server",
        "The router"
      ],
      answer: 1,
      explanation: "'Localhost' (127.0.0.1) is a loopback address that always refers to the user's own machine. It allows testing network applications without connecting to an external network."
    },
    {
      id: "t016", category: "Computer Fundamentals", difficulty: "medium",
      question: "What is RAM?",
      options: [
        "Permanent storage for files",
        "Temporary memory used by the CPU for active processes",
        "A type of hard disk",
        "Read-only memory that cannot be changed"
      ],
      answer: 1,
      explanation: "RAM (Random Access Memory) is temporary/volatile memory that stores data for currently running programs. It is cleared when the computer is turned off."
    }
  ],

  // ─── TECHNICAL INTERVIEW QUESTIONS ──────────────────────
  technicalInterview: [
    {
      id: "ti001", category: "Networking",
      question: "Can you explain what DNS is and how it works?",
      keyPoints: ["Domain Name System", "translates domain to IP", "DNS resolver", "recursive lookup", "caching"],
      modelAnswer: "DNS, or Domain Name System, works like a phone book for the internet. When you type a website address like zoho.com in your browser, your computer contacts a DNS server to find the actual IP address of that server. The DNS server looks up the name, finds the matching IP address like 185.180.12.1, and returns it to your browser. Your browser then uses that IP address to connect to the actual web server. This process happens in milliseconds and is usually cached to make future visits faster.",
      followUp: "What happens if the DNS server goes down?"
    },
    {
      id: "ti002", category: "Troubleshooting",
      question: "A customer calls saying they cannot access their email. Walk me through how you would troubleshoot this.",
      keyPoints: ["ask clarifying questions", "check internet", "verify credentials", "check email server", "escalate if needed"],
      modelAnswer: "First, I would greet the customer calmly and ask a few clarifying questions: Which email client or platform are they using? Is it only email or is the internet also not working? Are they getting a specific error message? Then I would check if basic internet connectivity is working. If internet is fine, I would ask them to verify their login credentials, check if the email server is down using a status page, and check spam or firewall settings. If the issue persists, I would escalate it with full documentation.",
      followUp: "What if the customer is frustrated and raises their voice?"
    },
    {
      id: "ti003", category: "Python",
      question: "What is a function in Python? Can you give an example?",
      keyPoints: ["reusable block", "def keyword", "parameters", "return value"],
      modelAnswer: "A function in Python is a reusable block of code that performs a specific task. We define it using the 'def' keyword. For example: 'def greet(name): return Hello, ' + name'. When I call greet('Kelwin'), it returns 'Hello, Kelwin'. Functions help us avoid repeating code and make programs easier to maintain.",
      followUp: "What is the difference between a function and a method in Python?"
    },
    {
      id: "ti004", category: "Operating Systems",
      question: "What is the difference between RAM and ROM?",
      keyPoints: ["RAM volatile temporary", "ROM non-volatile permanent", "programs vs firmware"],
      modelAnswer: "RAM stands for Random Access Memory. It is temporary and volatile, meaning data is lost when the computer is turned off. It stores currently running programs and active data. ROM stands for Read-Only Memory. It is permanent and non-volatile. It stores firmware like the BIOS that is needed to start the computer. RAM can be written to and read from repeatedly, while ROM is typically fixed by the manufacturer.",
      followUp: "How would you explain RAM to a non-technical customer?"
    },
    {
      id: "ti005", category: "HTML",
      question: "What is HTML and what are some basic HTML tags you know?",
      keyPoints: ["HyperText Markup Language", "structure of web pages", "common tags"],
      modelAnswer: "HTML stands for HyperText Markup Language. It is the standard language used to create the structure of web pages. It uses tags to define different elements. For example, the head tag contains metadata and the title, the body tag contains the visible content, the h1 to h6 tags are for headings, the p tag is for paragraphs, the a tag creates hyperlinks, the img tag displays images and the div tag creates containers for grouping content. I have used HTML in my personal portfolio project.",
      followUp: "What is the difference between HTML and CSS?"
    }
  ],

  // ─── PERSONAL INTERVIEW QUESTIONS ───────────────────────
  personalInterview: [
    {
      id: "pi001",
      question: "Tell me about yourself.",
      guidance: "Cover: Name, college, degree, specialisation, projects, internships, certifications, strengths. Keep it professional and within 2 minutes. End with why you are interested in this role.",
      evaluationCriteria: ["structure", "confidence", "relevance", "conciseness"]
    },
    {
      id: "pi002",
      question: "Why do you want to work at Zoho?",
      guidance: "Research Zoho genuinely. Mention: products, culture of innovation, support for freshers, Indian tech company pride, career growth. Be genuine, not generic.",
      evaluationCriteria: ["company knowledge", "genuine motivation", "alignment with role"]
    },
    {
      id: "pi003",
      question: "Why do you want to work in Technical Support?",
      guidance: "Connect your skills: communication, problem-solving, patience. Explain that you enjoy helping people and solving technical problems. Mention your CS background as a foundation.",
      evaluationCriteria: ["role understanding", "personal motivation", "skill alignment"]
    },
    {
      id: "pi004",
      question: "What are your strengths?",
      guidance: "Pick 2-3 relevant strengths. Use STAR format with examples. Relate to: communication, problem-solving, adaptability. Do NOT just list—demonstrate.",
      evaluationCriteria: ["relevance", "examples given", "confidence"]
    },
    {
      id: "pi005",
      question: "What is your greatest weakness?",
      guidance: "Be honest but choose a weakness you are actively improving. Never say 'I have no weakness' or 'I work too hard'. Show self-awareness and growth mindset.",
      evaluationCriteria: ["honesty", "self-awareness", "improvement action mentioned"]
    },
    {
      id: "pi006",
      question: "Tell me about one of your projects.",
      guidance: "Choose the Healthcare Prediction Model. Cover: What it does, technologies used (Python, ML), your role, challenges faced, outcomes, what you learned.",
      evaluationCriteria: ["clarity", "technical accuracy", "impact described"]
    },
    {
      id: "pi007",
      question: "Where do you see yourself in five years?",
      guidance: "Show ambition but be realistic. Mention: mastering technical support, understanding Zoho products deeply, moving into senior support or team lead role. Show loyalty and growth mindset.",
      evaluationCriteria: ["realistic goals", "alignment with company", "ambition without arrogance"]
    },
    {
      id: "pi008",
      question: "Are you comfortable working in shifts?",
      guidance: "Zoho supports global customers. Be positive and practical. Mention: healthy lifestyle habits, adaptability, commitment to customer satisfaction.",
      evaluationCriteria: ["flexibility", "positive attitude", "practicality"]
    },
    {
      id: "pi009",
      question: "What are your salary expectations?",
      guidance: "Research the market range for freshers at Zoho (typically ₹3–5 LPA for TSE). Give a range and express openness to discussion. Never say 'any amount'.",
      evaluationCriteria: ["market awareness", "confidence", "professionalism"]
    },
    {
      id: "pi010",
      question: "How do you handle a situation where you do not know the answer to a customer's question?",
      guidance: "Honesty + process: Acknowledge you do not know, do not guess. Tell customer you will find the right information. Consult documentation, senior colleagues. Follow up.",
      evaluationCriteria: ["honesty", "process knowledge", "customer focus"]
    }
  ],

  // ─── HR INTERVIEW QUESTIONS ──────────────────────────────
  hrInterview: [
    {
      id: "hr001",
      question: "Tell me about yourself briefly.",
      type: "introduction"
    },
    {
      id: "hr002",
      question: "Why should we hire you over other candidates with similar qualifications?",
      guidance: "Focus on your unique combination: AI/ML specialisation, Python skills, project experience, certifications, and your genuine communication and customer service orientation."
    },
    {
      id: "hr003",
      question: "How do you handle work pressure or tight deadlines?",
      guidance: "Mention: prioritisation, staying calm, breaking tasks into smaller steps, communicating clearly with teammates, learning from past experiences."
    },
    {
      id: "hr004",
      question: "Describe a challenging situation you have faced and how you handled it.",
      guidance: "Use STAR method: Situation, Task, Action, Result. Can be academic or project-related challenge."
    },
    {
      id: "hr005",
      question: "Are you a team player or do you prefer working independently?",
      guidance: "Show balance. You work well both independently and in teams. Give an example from college or internship."
    },
    {
      id: "hr006",
      question: "What did you learn during your internships?",
      guidance: "Mention both internships. Focus on: professional environment, real-world application of skills, communication, learning from experienced professionals."
    },
    {
      id: "hr007",
      question: "What motivates you?",
      guidance: "Be genuine. Learning new things, solving problems, helping people, achieving goals, continuous growth."
    },
    {
      id: "hr008",
      question: "Are you willing to relocate if required?",
      guidance: "If yes, say so confidently. If not fully flexible, say you are open to discussion. Never give a flat no without context."
    }
  ],

  // ─── CUSTOMER SUPPORT SCENARIOS ─────────────────────────
  customerScenarios: [
    {
      id: "cs001",
      title: "Cannot Log In",
      situation: "A customer calls: 'I cannot log into my Zoho account. I have tried three times and it is not working.'",
      expectedProcess: ["greet and empathise", "ask clarifying questions", "check credentials", "password reset option", "check account lock", "escalate if needed"],
      angryLevel: 1
    },
    {
      id: "cs002",
      title: "Angry Customer",
      situation: "A customer says: 'This is absolutely ridiculous! My issue was not solved last time and now you are asking me the same questions again. I have been a customer for 5 years!'",
      expectedProcess: ["apologise sincerely", "acknowledge frustration", "do not be defensive", "offer concrete next step", "escalate if appropriate"],
      angryLevel: 5
    },
    {
      id: "cs003",
      title: "Slow Application",
      situation: "A customer reports: 'The Zoho CRM is loading very slowly. I cannot work at this speed.'",
      expectedProcess: ["check internet speed", "clear browser cache", "try different browser", "check server status", "collect system info", "escalate"],
      angryLevel: 2
    },
    {
      id: "cs004",
      title: "Unknown Feature",
      situation: "A customer asks: 'Can Zoho automatically send invoices to my customers every month without me clicking anything?'",
      expectedProcess: ["listen carefully", "confirm understanding", "do not guess", "say you will check", "look up automation/recurring invoice feature", "explain clearly"],
      angryLevel: 1
    },
    {
      id: "cs005",
      title: "Bug Report",
      situation: "A customer says: 'I found a bug! When I export a report to Excel, some data is missing. This is causing us financial errors.'",
      expectedProcess: ["take it seriously", "document details", "try to reproduce", "collect screenshots/logs", "escalate to dev team", "set expectation on timeline", "follow up"],
      angryLevel: 3
    }
  ],

  // ─── GROUP DISCUSSION TOPICS ─────────────────────────────
  gdTopics: [
    { id: "gd001", category: "Technology", title: "Is Artificial Intelligence a threat to human employment?" },
    { id: "gd002", category: "Technology", title: "Should social media platforms be regulated by the government?" },
    { id: "gd003", category: "Education", title: "Online education will replace traditional classroom learning." },
    { id: "gd004", category: "Business", title: "Start-ups are better career options than established companies for fresh graduates." },
    { id: "gd005", category: "Society", title: "Work from home is more productive than working from the office." },
    { id: "gd006", category: "Current Affairs", title: "India's growth in the global technology sector." },
    { id: "gd007", category: "Customer Service", title: "Is customer satisfaction more important than product quality?" },
    { id: "gd008", category: "Artificial Intelligence", title: "Can AI ever truly replace human customer support agents?" },
    { id: "gd009", category: "Employment", title: "Should freshers be given preference over experienced candidates?" },
    { id: "gd010", category: "Technology", title: "Data privacy vs convenience – where should we draw the line?" }
  ],

  // ─── ENGLISH DAILY WORDS ─────────────────────────────────
  englishWords: [
    // Day 1 – Nov 14
    [
      { word: "Articulate", pos: "adjective/verb", meaning: "Able to express ideas clearly and effectively", tamil: "தெளிவாக பேசக்கூடிய", pronunciation: "aar-TIK-yoo-let", example: "A technical support engineer must be articulate when explaining complex issues to customers." },
      { word: "Perseverance", pos: "noun", meaning: "Continued effort despite difficulty or delay", tamil: "விடாமுயற்சி", pronunciation: "per-suh-VEER-ens", example: "His perseverance in solving the customer's issue impressed the entire team." },
      { word: "Proficient", pos: "adjective", meaning: "Competent and skilled in something", tamil: "திறமையான", pronunciation: "pro-FISH-ent", example: "Kelwin is proficient in Python and HTML." },
      { word: "Diligent", pos: "adjective", meaning: "Hardworking and careful in doing one's work", tamil: "உழைப்பாளியான", pronunciation: "DIL-ih-jent", example: "She was diligent in following up with every customer." },
      { word: "Resilient", pos: "adjective", meaning: "Able to recover quickly from difficulties", tamil: "தைரியமாக மீண்டு வரக்கூடிய", pronunciation: "reh-ZIL-ee-ent", example: "A good support engineer is resilient when dealing with difficult customers." }
    ],
    // Day 2 – Nov 15
    [
      { word: "Empathy", pos: "noun", meaning: "The ability to understand and share the feelings of others", tamil: "பரிவு / மற்றவர் உணர்வை புரிந்துகொள்ளுதல்", pronunciation: "EM-puh-thee", example: "Showing empathy to an upset customer helps de-escalate the situation." },
      { word: "Meticulous", pos: "adjective", meaning: "Showing great attention to detail", tamil: "மிகவும் கவனமான", pronunciation: "meh-TIK-yoo-lus", example: "She was meticulous in documenting the customer's issue." },
      { word: "Collaborate", pos: "verb", meaning: "To work jointly with others on a task", tamil: "இணைந்து பணிபுரிய", pronunciation: "kuh-LAB-uh-rate", example: "Support engineers often collaborate with the development team to resolve bugs." },
      { word: "Initiative", pos: "noun", meaning: "The ability to take action without being told to", tamil: "முன்முயற்சி", pronunciation: "in-ISH-ee-uh-tiv", example: "He took initiative to learn about the new Zoho product before training." },
      { word: "Accountability", pos: "noun", meaning: "Taking responsibility for one's actions", tamil: "பொறுப்புணர்வு", pronunciation: "uh-koun-tuh-BIL-uh-tee", example: "Accountability is a key quality Zoho looks for in its employees." }
    ],
    // Day 3 – Nov 16
    [
      { word: "Eloquent", pos: "adjective", meaning: "Fluent and persuasive in speech", tamil: "சொல்திறன் மிக்க", pronunciation: "EL-uh-kwent", example: "His eloquent explanation satisfied even the most confused customer." },
      { word: "Pragmatic", pos: "adjective", meaning: "Dealing with things sensibly and realistically", tamil: "நடைமுறைவாதமான", pronunciation: "prag-MAT-ik", example: "Take a pragmatic approach to troubleshooting: start simple, then go complex." },
      { word: "Concise", pos: "adjective", meaning: "Giving a lot of information clearly in few words", tamil: "சுருக்கமான", pronunciation: "kon-SICE", example: "In interviews, give concise answers without rambling." },
      { word: "Coherent", pos: "adjective", meaning: "Logical and consistent; easy to understand", tamil: "தெளிவான, ஒழுங்கான", pronunciation: "koh-HEER-ent", example: "Make sure your interview answers are coherent and well-structured." },
      { word: "Versatile", pos: "adjective", meaning: "Able to adapt to many different functions or activities", tamil: "பல்திறன் கொண்ட", pronunciation: "VER-suh-til", example: "A versatile professional can handle both technical and customer-facing tasks." }
    ]
  ],

  // ─── PROFESSIONAL PHRASES ────────────────────────────────
  professionalPhrases: [
    { context: "Greeting customer", phrase: "Thank you for contacting Zoho Support. My name is Kelwin. How may I assist you today?", use: "Opening every support interaction professionally." },
    { context: "Asking for clarification", phrase: "I want to make sure I understand your concern correctly. Could you please elaborate on that?", use: "When the customer's issue is unclear." },
    { context: "Placing on hold", phrase: "I need a moment to look into this for you. Would you mind holding for about two minutes? I will be right back.", use: "Before placing a customer on hold." },
    { context: "Apologising", phrase: "I completely understand your frustration, and I sincerely apologise for the inconvenience this has caused.", use: "When acknowledging customer's negative experience." },
    { context: "Escalating", phrase: "This is a specialised issue, and I am going to connect you with our senior technical team to ensure you receive the best possible assistance.", use: "When escalating beyond your authority." },
    { context: "Closing a call", phrase: "Is there anything else I can help you with today? I am glad we were able to resolve this. Thank you for contacting Zoho Support.", use: "Closing a support interaction positively." },
    { context: "Buying time", phrase: "That is a great question. Let me check our documentation to give you the most accurate answer.", use: "When you need to look something up." },
    { context: "Disagreeing politely", phrase: "I appreciate your perspective. I would like to offer an alternative view, if I may.", use: "In Group Discussions when disagreeing politely." }
  ],

  // ─── STUDY MATERIAL ─────────────────────────────────────
  studyTopics: [
    {
      id: "st001", icon: "🌐", name: "DNS & Domain System", questionCount: 8,
      definition: "DNS (Domain Name System) is a hierarchical naming system that translates human-readable domain names (like zoho.com) into machine-readable IP addresses.",
      explanation: "Think of DNS as the internet's phone book. Just as you look up a person's name to find their phone number, DNS looks up a website name to find its IP address. Without DNS, you would need to memorise IP addresses like 185.180.12.1 instead of simply typing zoho.com.",
      steps: ["Your browser requests zoho.com", "OS checks local cache (hosts file)", "If not cached, queries DNS resolver (usually ISP)", "Resolver queries Root nameserver → TLD (.com) → Authoritative nameserver", "IP address returned to browser", "Browser connects to that IP"],
      realWorldExample: "When a customer cannot access Zoho Mail, one possible cause is a DNS failure. You can test this by pinging the IP address directly.",
      importantPoints: ["DNS uses port 53", "TTL controls how long DNS records are cached", "Types: A record (IPv4), AAAA (IPv6), MX (Mail), CNAME (alias)", "Common troubleshooting: flush DNS cache with ipconfig /flushdns"],
      interviewQs: ["What is DNS?", "What happens when DNS fails?", "How would you troubleshoot a DNS issue?"]
    },
    {
      id: "st002", icon: "🔒", name: "HTTP vs HTTPS", questionCount: 6,
      definition: "HTTP (HyperText Transfer Protocol) is the foundation of data communication on the web. HTTPS adds SSL/TLS encryption for security.",
      explanation: "HTTP is like sending a postcard — anyone can read it. HTTPS is like sending a sealed letter — only the recipient can read it. The 'S' stands for Secure.",
      realWorldExample: "If a customer's browser shows 'Not Secure' on your website, it means the site uses HTTP instead of HTTPS. This can be fixed by installing an SSL certificate.",
      importantPoints: ["HTTP: port 80, no encryption", "HTTPS: port 443, SSL/TLS encrypted", "SSL/TLS certificates verify website identity", "Look for 🔒 padlock in browser address bar", "Modern browsers warn users about HTTP sites"],
      interviewQs: ["What is the difference between HTTP and HTTPS?", "What is an SSL certificate?", "Why is HTTPS important for customer data?"]
    },
    {
      id: "st003", icon: "🐍", name: "Python Fundamentals", questionCount: 10,
      definition: "Python is a high-level, interpreted, general-purpose programming language known for its simplicity and readability.",
      explanation: "Python uses indentation (spaces) instead of curly braces to define code blocks. It is widely used in data science, automation, web development and AI/ML — which is Kelwin's specialisation.",
      realWorldExample: "In your Healthcare Prediction Model project, you used Python libraries like scikit-learn for machine learning. In support, Python scripts can automate repetitive tasks.",
      importantPoints: ["Interpreted language (no compilation needed)", "Strongly typed but dynamically typed", "Key concepts: variables, loops, functions, lists, dictionaries", "print(), len(), range(), type() are common built-in functions", "Indentation is mandatory"],
      interviewQs: ["What are Python's data types?", "What is the difference between a list and a tuple?", "What is a function and why do we use it?"]
    }
  ],

  // ─── TIMETABLE ───────────────────────────────────────────
  timetable: [
    {
      date: "2026-11-14", dayName: "Saturday",
      focus: "Assessment + Networking Basics",
      sessions: [
        { time: "9:00 AM", topic: "Initial Assessment & Profile Setup", type: "mock" },
        { time: "10:30 AM", topic: "DNS, HTTP/HTTPS – Concept Study", type: "learn" },
        { time: "12:00 PM", topic: "Technical Aptitude Quiz (10 Qs)", type: "practice" },
        { time: "2:00 PM", topic: "English: Daily Words + Grammar Basics", type: "learn" },
        { time: "3:30 PM", topic: "Tell Me About Yourself – Practice", type: "mock" },
        { time: "5:00 PM", topic: "Revision + Session Report", type: "review" }
      ]
    },
    {
      date: "2026-11-15", dayName: "Sunday",
      focus: "Aptitude Mastery – Percentages, Profit & Ratios",
      sessions: [
        { time: "9:00 AM", topic: "Percentages – Concept + Shortcuts", type: "learn" },
        { time: "10:30 AM", topic: "Profit & Loss + Ratio Practice", type: "practice" },
        { time: "12:00 PM", topic: "Verbal – Articles, Tenses, Grammar", type: "learn" },
        { time: "2:00 PM", topic: "GD Practice – Technology Topic", type: "practice" },
        { time: "3:30 PM", topic: "Customer Scenario Simulation", type: "mock" },
        { time: "5:00 PM", topic: "Revision + Weak Area Identification", type: "review" }
      ]
    },
    {
      date: "2026-11-16", dayName: "Monday",
      focus: "Python + Operating Systems",
      sessions: [
        { time: "9:00 AM", topic: "Python Fundamentals – Deep Dive", type: "learn" },
        { time: "10:30 AM", topic: "Python Practice Questions", type: "practice" },
        { time: "12:00 PM", topic: "OS Concepts – RAM, ROM, Processes", type: "learn" },
        { time: "2:00 PM", topic: "English Speaking – Professional Phrases", type: "practice" },
        { time: "3:30 PM", topic: "Quick Mock Interview (Technical)", type: "mock" },
        { time: "5:00 PM", topic: "Revision + Analytics Check", type: "review" }
      ]
    },
    {
      date: "2026-11-17", dayName: "Tuesday",
      focus: "Verbal Ability Deep Dive",
      sessions: [
        { time: "9:00 AM", topic: "Active/Passive Voice + Direct/Indirect", type: "learn" },
        { time: "10:30 AM", topic: "Sentence Correction Practice Set", type: "practice" },
        { time: "12:00 PM", topic: "Reading Comprehension + Para Jumbles", type: "practice" },
        { time: "2:00 PM", topic: "HR Interview Practice – Questions 1-5", type: "mock" },
        { time: "3:30 PM", topic: "Vocabulary Building – 5 New Words", type: "learn" },
        { time: "5:00 PM", topic: "GD Practice – Society/Education Topic", type: "practice" }
      ]
    },
    {
      date: "2026-11-18", dayName: "Wednesday",
      focus: "Networking + Cybersecurity",
      sessions: [
        { time: "9:00 AM", topic: "IP Addressing + Client-Server Concepts", type: "learn" },
        { time: "10:30 AM", topic: "Cybersecurity Basics – Phishing, Firewalls", type: "learn" },
        { time: "12:00 PM", topic: "Technical Quiz – Networking (15 Qs)", type: "practice" },
        { time: "2:00 PM", topic: "Customer Support Scenarios (Angry Customer)", type: "mock" },
        { time: "3:30 PM", topic: "English – Professional Email Writing", type: "learn" },
        { time: "5:00 PM", topic: "Full Verbal Test (20 Questions, 25 min)", type: "practice" }
      ]
    },
    {
      date: "2026-11-19", dayName: "Thursday",
      focus: "SQL + Database Fundamentals",
      sessions: [
        { time: "9:00 AM", topic: "SQL Basics – SELECT, WHERE, JOIN", type: "learn" },
        { time: "10:30 AM", topic: "Database Practice Questions", type: "practice" },
        { time: "12:00 PM", topic: "Aptitude – Time/Work, Speed/Distance", type: "practice" },
        { time: "2:00 PM", topic: "Personal Interview – Projects Q&A", type: "mock" },
        { time: "3:30 PM", topic: "GD Practice – AI & Employment", type: "practice" },
        { time: "5:00 PM", topic: "Revision + Mid-Week Analytics", type: "review" }
      ]
    },
    {
      date: "2026-11-20", dayName: "Friday",
      focus: "Full Mock Written Test",
      sessions: [
        { time: "9:00 AM", topic: "Revision – All Technical Topics", type: "review" },
        { time: "10:30 AM", topic: "⏱️ Full 60-Min Mock Written Test", type: "mock" },
        { time: "12:30 PM", topic: "Review Mistakes + Gap Analysis", type: "review" },
        { time: "2:00 PM", topic: "Weak Area Targeted Practice", type: "practice" },
        { time: "3:30 PM", topic: "HR Interview Full Mock (Round 4)", type: "mock" },
        { time: "5:00 PM", topic: "English – Fluency Exercises", type: "practice" }
      ]
    },
    {
      date: "2026-11-21", dayName: "Saturday",
      focus: "Full Mock Interview Day",
      sessions: [
        { time: "9:00 AM", topic: "GD Mock – Full Simulation", type: "mock" },
        { time: "10:30 AM", topic: "Technical Interview Mock (Round 3)", type: "mock" },
        { time: "12:00 PM", topic: "Personal Interview Mock", type: "mock" },
        { time: "2:00 PM", topic: "Customer Scenario Simulation", type: "mock" },
        { time: "3:30 PM", topic: "Performance Review + Weak Areas", type: "review" },
        { time: "5:00 PM", topic: "Confidence Building + Body Language", type: "learn" }
      ]
    },
    {
      date: "2026-11-22", dayName: "Sunday",
      focus: "Final Revision + Confidence Day",
      sessions: [
        { time: "9:00 AM", topic: "Light Revision – Key Concepts Only", type: "review" },
        { time: "10:30 AM", topic: "Top 20 Expected Questions – Review", type: "review" },
        { time: "12:00 PM", topic: "Professional Phrases + Opening Lines", type: "learn" },
        { time: "2:00 PM", topic: "One Final Mock Interview", type: "mock" },
        { time: "4:00 PM", topic: "Prepare Documents + Rest", type: "review" },
        { time: "7:00 PM", topic: "Light Reading – Zoho Products Overview", type: "learn" }
      ]
    }
  ]
};

// Make globally available
window.DATA = DATA;
