export const personalInfo = {
  name: "Paras Gupta",
  title: "Full-Stack Web Developer",
  subTitle: "CS Undergraduate & AI Enthusiast",
  bio: "Motivated Computer Science undergraduate and full-stack Web Developer with hands-on internship experience building responsive, scalable web applications using React, Node.js, Express, and Supabase. Passionate about continuous learning, open-source development, and building impactful digital experiences.",
  email: "parasgupta548@gmail.com",
  phone: "+91 8839804171",
  location: "Bhopal, Madhya Pradesh, India",
  relocation: "Open To Relocation",
  github: "https://github.com/Astro-peek",
  linkedin: "https://linkedin.com", // Generic LinkedIn, easily updatable by user
  resumeUrl: "C:/Users/paras/Downloads/paras_gupta_resume_v3.pdf", // User's local PDF resume path
  leetCodeRating: "1400+",
  leetCodeCount: "100+ Solved",
};

export const skillsData = [
  {
    category: "Languages",
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "Python", level: 85 },
      { name: "C++", level: 80 },
      { name: "SQL", level: 85 },
      { name: "HTML5 & CSS3", level: 95 }
    ]
  },
  {
    category: "Frameworks & Core Tools",
    skills: [
      { name: "React", level: 90 },
      { name: "Node.js & Express", level: 85 },
      { name: "Next.js", level: 75 },
      { name: "Supabase", level: 85 },
      { name: "Git & GitHub", level: 90 },
      { name: "Postman", level: 85 }
    ]
  },
  {
    category: "Development & Fundamentals",
    skills: [
      { name: "REST APIs", level: 90 },
      { name: "Database Management", level: 80 },
      { name: "WebSockets", level: 75 },
      { name: "Data Structures & Algorithms", level: 85 },
      { name: "Object-Oriented Programming (OOP)", level: 85 }
    ]
  }
];

export const experienceData = [
  {
    role: "Web Development Intern",
    company: "ApexPlanet Software Pvt. Ltd.",
    location: "Remote (Bihar, India)",
    duration: "Apr 2026 – May 2026",
    bullets: [
      "Developed responsive web applications and interactive UI components for multiple client-facing projects using React and JavaScript.",
      "Implemented responsive design and cross-browser compatibility, improving user experience consistency by 40% across desktop and mobile platforms.",
      "Followed modular and component-driven coding practices to enhance long-term maintainability and scalability of applications.",
      "Collaborated with the team through the end-to-end development lifecycle — from requirement analysis and design to testing and production deployment."
    ]
  }
];

export const projectsData = [
  {
    id: "scheme-match",
    title: "SchemeMatch CivicShield",
    tagline: "AI-Powered Civic-Tech Platform for Welfare Benefits",
    description: "An AI-powered civic-tech platform that solves India's benefits gap by enabling underserved citizens to discover welfare schemes they qualify for using an AI rule-based engine, apply with document tracking, and report corruption anonymously.",
    longDescription: "SchemeMatch CivicShield is designed for India's 90 crore underserved citizens — rural, semi-urban, farmers, daily wage workers, women, and students. By tracking 35+ central government welfare schemes, it bridges the gap caused by lack of awareness, scattered information, and lack of accountability.",
    techStack: ["MERN Stack", "React", "Node.js", "Express.js", "Firebase", "MongoDB"],
    features: [
      "AI Rule-Based Engine: Instantly checks eligibility based on income, location, occupation, and demographics.",
      "In-App Document Tracking: Easy uploads and transparent progress updates across 4 processing stages.",
      "Anonymous Corruption Reporting: Secure pathway to flag bribery with automated escalation structures.",
      "Accessibility Focused: Mobile-first layout with clean translations for semi-urban and rural users."
    ],
    metrics: [
      { label: "Benefits Access Gap", value: "90 Cr+ Citizens" },
      { label: "Unaware of Schemes", value: "78% Eligible" },
      { label: "Annual Leakage Saved", value: "₹3.2L Crore" },
      { label: "Welfare Schemes Tracked", value: "35+ Schemes" }
    ],
    github: "https://github.com/Astro-peek/schemematch-.git",
    live: "https://schemematch.vercel.app/",
    category: "Full-Stack"
  },
  {
    id: "giftara",
    title: "Giftara",
    tagline: "AI-Powered Premium Gift Concierge & Group Gifting",
    description: "Bridges the emotional and financial gaps in traditional commerce through Google Gemini-powered personalized recommendations and automatic split payments.",
    longDescription: "Most platforms focus purely on cataloging products, not understanding gift intent. Giftara uses natural language processing to translate appreciation, love, or celebrations into specific premium gifts, while solving group gifting with integrated split payments.",
    techStack: ["Next.js 14 (App Router)", "Prisma ORM", "Supabase (PostgreSQL)", "Google Gemini 1.5 Pro", "Razorpay API", "Vanilla CSS"],
    features: [
      "AI Gift Concierge: Natural language understanding for hyper-personalized recipient matchmaking.",
      "Automatic Split Payments: Seamless Razorpay links created to split group gifting costs instantly.",
      "Luxury Dark UI: Elegant design tailored to upscale retail and seamless premium catalog views.",
      "Real-Time Smart Notifications: Real-time transactional order updates and SMS reminders via Twilio."
    ],
    metrics: [
      { label: "AI Match Rate", value: "99% Custom" },
      { label: "Group Split Success", value: "Instant UPI" },
      { label: "Database ORM", value: "Prisma & Supabase" }
    ],
    github: "https://github.com/Astro-peek/Gift-Ai-Shop.git",
    live: "https://giftara.vercel.app/",
    category: "Frontend"
  },
  {
    id: "intelliride",
    title: "IntelliRide EV Charging",
    tagline: "AI-Powered EV Charging Companion & Urgent Slot Booker",
    description: "An EV charging companion with a floating AI assistant that tracks user locations, handles urgent slot booking, and integrates Razorpay payments.",
    longDescription: "Navigating working EV stations, slot availability, and transaction interfaces can be complex. IntelliRide unifies EV workflows into a single interface that follows users across the site with a floating AI assistant that can instantly find and book nearby slots.",
    techStack: ["React.js", "Node.js", "Express.js", "Supabase", "Razorpay API", "Google Gemini Pro API", "Google Maps/Leaflet"],
    features: [
      "Urgent Slot Booking: AI detects user coordinates, locates the nearest EV charger, and books it instantly.",
      "Floating Google Gemini Assistant: 24/7 conversational support for navigation, EV queries, and booking.",
      "Interactive Maps: Real-time visual tracking of EV stations on Leaflet/Google Maps.",
      "PWA & APK Support: Designed to be fully installable as a mobile Progressive Web App or downloaded as a native Android APK."
    ],
    metrics: [
      { label: "Urgent Booking Time", value: "< 5 Seconds" },
      { label: "AI Integration", value: "Gemini Pro" },
      { label: "Platform Formats", value: "PWA + APK" }
    ],
    github: "https://github.com/Astro-peek/EV-charge.git",
    live: "https://ev-charge-iota.vercel.app/",
    category: "Full-Stack"
  },
  {
    id: "ipl-buddy",
    title: "IPL Buddy",
    tagline: "Interactive IPL Companion & GDG-Powered Stats Engine",
    description: "A fast, responsive sports companion providing real-time IPL analytics, player matches, and interactive statistics dashboards.",
    longDescription: "A fan-centric companion app built to track real-time Indian Premier League statistics, match analytics, team lineups, and player performance indices, making it highly interactive for tournament enthusiasts.",
    techStack: ["React.js (Vite)", "Tailwind CSS", "Framer Motion", "Sports REST APIs"],
    features: [
      "Interactive Stats Dashboards: Clean visual components presenting player batting/bowling statistics.",
      "Real-Time Match Analytics: Fast scoreboard loading and active team standings comparisons.",
      "GDG Community Integration: Community links and collaborative sports widgets."
    ],
    metrics: [
      { label: "Update Speeds", value: "Real-time APIs" },
      { label: "Lighthouse Performance", value: "98/100" }
    ],
    github: "https://github.com/Astro-peek/ipl-gdg.git",
    live: "https://ipl-buddy.vercel.app/",
    category: "Frontend"
  }
];

export const educationData = {
  institution: "Lakshmi Narain College Of Technology Excellence (LNCTE)",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  gpa: "CGPA: 8.46 | SGPA: 7.3",
  duration: "Sep 2024 – Jul 2028",
  location: "Bhopal, Madhya Pradesh"
};

export const achievementsData = [
  {
    title: "National Hackathon Recognition",
    description: "Secured TOP 10 out of 180+ teams at the Technocrats Innovation Challenge 2K26, a national-level hackathon focused on innovative tech solutions."
  },
  {
    title: "LeetCode 1400+ Rating",
    description: "Solved 100+ DSA problems on LeetCode and CodeChef; achieved a 1400+ rating through consistent participation in contests."
  },
  {
    title: "Continuous Professional Learning",
    description: "Dedicated 2+ hours daily to DSA practice, strengthening algorithmic thinking and complex problem-solving skills."
  }
];

export const certificationsData = [
  { name: "AI Fundamentals (ASCEND)", issuer: "Accenture (FutureSkills Prime)", year: "2026" },
  { name: "Introduction to IoT / Digital Transformation", issuer: "Cisco Networking Academy", year: "2025" },
  { name: "AI for Students: Build Your Own Generative AI Model", issuer: "NxtWave Workshop", year: "2026" }
];
