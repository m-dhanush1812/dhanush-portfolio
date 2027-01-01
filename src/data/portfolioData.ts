/**
 * Single Source of Truth for DHANUSH M Portfolio
 *
 * EVIDENCE POLICY:
 * - Every fact here is strictly categorized as verified, owner-provided,
 *   or pending verification.
 * - Optional fields (email, resumeUrl, repoUrl, demoUrl) are intentionally
 *   left null until confirmed/provided — never fabricate them.
 * - Environment variables (VITE_CONTACT_EMAIL, VITE_RESUME_URL, VITE_FORMSPREE_ENDPOINT)
 *   can populate contact details cleanly at build time.
 */

export type SkillCategory =
  | 'All'
  | 'Languages'
  | 'Frontend'
  | 'Backend & DB'
  | 'AI / ML & CV'
  | 'Embedded & IoT'
  | 'Tools & Standards';

export type ProficiencyTier =
  | 'Project Experience'
  | 'Working Knowledge'
  | 'Familiar With'
  | 'Currently Learning';

export interface SkillNode {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  tier: ProficiencyTier;
  summary: string;
  relatedProjects: string[];
  evidence: string;
  /** Normalized 3D coordinates inside constellation sphere [-1, 1] */
  coords: [number, number, number];
  /** Connected node IDs for constellation edges */
  connections: string[];
}

export interface ArchitectureLayer {
  id: string;
  label: string;
  subtitle: string;
  details: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  statusTone: 'active' | 'research' | 'archived' | 'verify';
  featured: boolean;
  year: string;
  shortDescription: string;
  problemStatement: string;
  solution: string;
  contribution: string;
  technologies: string[];
  highlights: { label: string; value: string }[];
  architecture: ArchitectureLayer[];
  evidenceNote: string;
  schematicType: 'heatguard' | 'hrms' | 'lunar' | 'java-ai' | 'periodic';
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  domain: string;
  projectTitle: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  verificationNote: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: 'Enrolled Programme' | 'Verification Pending' | 'Examination Preparation';
  statusKey: 'enrolled' | 'pending' | 'preparation';
  description: string;
  credentialUrl: string | null;
  year: string;
}

export interface JourneyMilestone {
  id: string;
  step: string;
  period: string;
  title: string;
  category: string;
  description: string;
  detail: string;
}

export const SITE_CONFIG = {
  fullName: 'DHANUSH M',
  shortMark: 'DM',
  tagline: 'ENGINEERING IDEAS INTO REALITY.',
  positioning: [
    'SOFTWARE ENGINEER',
    'AI/ML ENTHUSIAST',
    'TECHNOLOGY INNOVATOR',
  ],
  location: 'Madurai, Tamil Nadu, India',
  institution: 'Thiagarajar College of Engineering (TCE)',
  degree: 'B.E. Computer Science and Engineering',
  academicStatus: 'Second-Year Undergraduate',
  cgpa: '8.56',
  cgpaNote: 'Owner-provided; confirm before final publication if newer semester results are available.',
  coordinates: '09.8821° N, 78.0816° E',
  linkedinUrl: 'https://www.linkedin.com/in/dhanush-m-cse-tce',
  githubUrl: 'https://github.com/m-dhanush1812',
  githubHandle: 'm-dhanush1812',
  /** Populated only when a verified email is configured via env or updated here */
  email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || null,
  /** Populated only when a genuine resume PDF is provided */
  resumeUrl: (import.meta.env.VITE_RESUME_URL as string | undefined)?.trim() || null,
  /** Optional Formspree endpoint for contact form delivery */
  formspreeEndpoint:
    (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() || null,
};

export const ABOUT_CONTENT = {
  headline: 'Building practical engineering systems with curiosity, discipline, and intent.',
  paragraphs: [
    'I am a second-year B.E. Computer Science and Engineering undergraduate at Thiagarajar College of Engineering (TCE), Madurai. My focus sits at the intersection of software engineering, applied AI/ML, and real-world problem solving — turning complex technical ideas into structured, usable systems.',
    'Rather than staying confined to theory, I enjoy learning by building across layers: from embedded sensing hardware and multi-modal computer vision research to full-stack web architecture with security and compliance standards in mind.',
    'My long-term ambition is to grow into an exceptional software engineer, build technology that solves meaningful problems at scale, and eventually lead a global technology company — grounded in continuous learning, teamwork, and practical execution.',
  ],
  qualities: [
    {
      index: '01',
      title: 'Problem-Solving Mindset',
      description: 'Breaking ambiguous real-world challenges into clear, testable engineering steps.',
    },
    {
      index: '02',
      title: 'Innovative Thinking',
      description: 'Exploring cross-disciplinary ideas across software, AI/ML, and embedded hardware.',
    },
    {
      index: '03',
      title: 'Technical Exploration',
      description: 'Continuously experimenting with new frameworks, algorithms, and system architectures.',
    },
    {
      index: '04',
      title: 'Teamwork & Leadership',
      description: 'Contributing reliably to shared codebases while aligning clearly with teammates.',
    },
    {
      index: '05',
      title: 'Practical Engineering',
      description: 'Prioritizing clarity, security awareness, and maintainability over unnecessary complexity.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Languages',
  'Frontend',
  'Backend & DB',
  'AI / ML & CV',
  'Embedded & IoT',
  'Tools & Standards',
];

export const SKILLS_DATA: SkillNode[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    tier: 'Project Experience',
    summary: 'Core language for computer vision experiments, AI/ML workflows, and algorithmic prototyping.',
    relatedProjects: ['Lunar Vision (Chandrayaan-2)'],
    evidence: 'Owner-referenced across AI/ML & optical image correspondence research.',
    coords: [0.15, 0.55, 0.45],
    connections: ['opencv', 'loftR', 'sift', 'ai-ml'],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    tier: 'Project Experience',
    summary: 'Object-oriented backend development and structured application logic.',
    relatedProjects: ['HRMS SaaS Application', 'Java AI Recommendation System'],
    evidence: 'Used in HRMS SaaS backend (Spring Boot) and Infosys Springboard learning track.',
    coords: [-0.55, 0.25, 0.35],
    connections: ['springboot', 'postgres', 'react'],
  },
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    tier: 'Working Knowledge',
    summary: 'Foundational procedural programming, memory discipline, and embedded-ready thinking.',
    relatedProjects: ['Periodic Table Explorer in C', 'HeatGuard (ESP32-S3)'],
    evidence: 'Referenced in Periodic Table Explorer project and microcontroller exploration.',
    coords: [-0.45, -0.45, 0.55],
    connections: ['esp32', 'sensors'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    tier: 'Working Knowledge',
    summary: 'Interactive frontend behavior, async API integration, and modern web UI architecture.',
    relatedProjects: ['HRMS SaaS Application'],
    evidence: 'Core language powering React interface development.',
    coords: [0.55, 0.2, 0.35],
    connections: ['react', 'springboot', 'git'],
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    tier: 'Project Experience',
    summary: 'Component-driven UI engineering for multi-role SaaS dashboards and interactive experiences.',
    relatedProjects: ['HRMS SaaS Application'],
    evidence: 'Owner-referenced Team Leader module frontend at RGreen Technologies internship.',
    coords: [0.72, -0.1, -0.1],
    connections: ['javascript', 'springboot', 'iso27001'],
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    category: 'Backend & DB',
    tier: 'Project Experience',
    summary: 'Java REST service architecture, role-based access logic, and backend integration.',
    relatedProjects: ['HRMS SaaS Application'],
    evidence: 'Owner-referenced HRMS SaaS backend stack during RGreen Technologies internship.',
    coords: [-0.25, 0.05, -0.62],
    connections: ['java', 'postgres', 'react', 'iso27001'],
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    category: 'Backend & DB',
    tier: 'Working Knowledge',
    summary: 'Relational schema modeling, structured queries, and transactional integrity.',
    relatedProjects: ['HRMS SaaS Application'],
    evidence: 'Owner-referenced database for the HRMS SaaS application stack.',
    coords: [-0.68, -0.15, -0.35],
    connections: ['springboot', 'java', 'gdpr'],
  },
  {
    id: 'ai-ml',
    name: 'AI / ML Fundamentals',
    category: 'AI / ML & CV',
    tier: 'Currently Learning',
    summary: 'Building foundations in machine learning, recommendation logic, and responsible AI systems.',
    relatedProjects: ['Java AI Recommendation System', 'Lunar Vision'],
    evidence: 'Ongoing learning including NPTEL Responsible & Safe AI Systems exam preparation.',
    coords: [0.22, 0.78, -0.15],
    connections: ['python', 'loftR', 'sift'],
  },
  {
    id: 'sift',
    name: 'SIFT / RootSIFT / ORB',
    category: 'AI / ML & CV',
    tier: 'Familiar With',
    summary: 'Classical local feature detection and descriptor matching for multi-scale imagery.',
    relatedProjects: ['Lunar Vision (Chandrayaan-2)'],
    evidence: 'Referenced in Lunar Vision optical image correspondence pipeline research.',
    coords: [0.58, 0.52, -0.35],
    connections: ['python', 'opencv', 'ransac', 'loftR'],
  },
  {
    id: 'loftR',
    name: 'LoFTR',
    category: 'AI / ML & CV',
    tier: 'Currently Learning',
    summary: 'Detector-free transformer feature matching explored for cross-sensor lunar alignment.',
    relatedProjects: ['Lunar Vision (Chandrayaan-2)'],
    evidence: 'Referenced as a research direction in Lunar Vision (OHRC / TMC-2 / IIRS).',
    coords: [0.42, 0.25, -0.68],
    connections: ['python', 'sift', 'ransac', 'ai-ml'],
  },
  {
    id: 'opencv',
    name: 'AKAZE / Image CV',
    category: 'AI / ML & CV',
    tier: 'Familiar With',
    summary: 'Non-linear scale-space feature extraction and optical preprocessing fundamentals.',
    relatedProjects: ['Lunar Vision (Chandrayaan-2)'],
    evidence: 'Referenced alongside SIFT/ORB in Chandrayaan-2 correspondence investigation.',
    coords: [0.8, 0.35, 0.1],
    connections: ['python', 'sift', 'ransac'],
  },
  {
    id: 'ransac',
    name: 'RANSAC / USAC-MAGSAC',
    category: 'AI / ML & CV',
    tier: 'Familiar With',
    summary: 'Robust geometric estimation and outlier rejection for reliable homography fitting.',
    relatedProjects: ['Lunar Vision (Chandrayaan-2)'],
    evidence: 'Referenced in Lunar Vision geometric verification design.',
    coords: [0.68, -0.35, -0.45],
    connections: ['sift', 'loftR', 'opencv'],
  },
  {
    id: 'esp32',
    name: 'ESP32-S3 Mini',
    category: 'Embedded & IoT',
    tier: 'Project Experience',
    summary: 'Compact dual-core microcontroller platform used for wearable sensor fusion prototyping.',
    relatedProjects: ['HeatGuard'],
    evidence: 'Owner-referenced core controller inside the HeatGuard smart helmet design.',
    coords: [-0.2, -0.82, 0.15],
    connections: ['c', 'sensors', 'motion'],
  },
  {
    id: 'sensors',
    name: 'DHT22 & DS18B20',
    category: 'Embedded & IoT',
    tier: 'Project Experience',
    summary: 'Digital ambient temperature/humidity and contact thermal sensing for heat-stress tracking.',
    relatedProjects: ['HeatGuard'],
    evidence: 'Owner-referenced thermal sensing hardware in HeatGuard.',
    coords: [-0.78, -0.52, 0.18],
    connections: ['esp32', 'c', 'motion'],
  },
  {
    id: 'motion',
    name: 'MPU6050 & Haptics',
    category: 'Embedded & IoT',
    tier: 'Project Experience',
    summary: '6-axis IMU motion awareness paired with vibration motor and LED alert feedback.',
    relatedProjects: ['HeatGuard'],
    evidence: 'Owner-referenced motion & wearable alert subsystem in HeatGuard.',
    coords: [0.46, -0.7, 0.42],
    connections: ['esp32', 'sensors'],
  },
  {
    id: 'iso27001',
    name: 'ISO 27001 Awareness',
    category: 'Tools & Standards',
    tier: 'Working Knowledge',
    summary: 'Information security control thinking applied to access boundaries and SaaS roles.',
    relatedProjects: ['HRMS SaaS Application'],
    evidence: 'Focus context of RGreen Technologies internship (June 2026).',
    coords: [0.05, -0.15, -0.78],
    connections: ['gdpr', 'springboot', 'react'],
  },
  {
    id: 'gdpr',
    name: 'GDPR Principles',
    category: 'Tools & Standards',
    tier: 'Working Knowledge',
    summary: 'Data minimization, privacy-aware handling, and role-scoped visibility for employee records.',
    relatedProjects: ['HRMS SaaS Application'],
    evidence: 'Compliance context of RGreen Technologies internship (June 2026).',
    coords: [-0.35, -0.35, -0.68],
    connections: ['iso27001', 'postgres', 'springboot'],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'Tools & Standards',
    tier: 'Working Knowledge',
    summary: 'Version control workflows, collaborative branching, and project repository hygiene.',
    relatedProjects: ['All Projects'],
    evidence: 'Verified GitHub account: github.com/m-dhanush1812 (public repos pending upload).',
    coords: [0.35, -0.25, 0.68],
    connections: ['javascript', 'react', 'python'],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'heatguard',
    index: '01',
    title: 'HEATGUARD',
    subtitle: 'Smart Heat-Stress Detection Helmet',
    category: 'Embedded Systems · Wearable Safety',
    status: 'Owner-Referenced Prototype',
    statusTone: 'active',
    featured: true,
    year: 'Engineering Project',
    shortDescription:
      'A wearable safety helmet concept designed to monitor ambient heat, humidity, body-contact temperature, and motion cues to flag potential heat-stress conditions early.',
    problemStatement:
      'Workers exposed to prolonged high-temperature environments face silent heat-stress risks where fatigue and disorientation can escalate before symptoms are noticed or reported.',
    solution:
      'HeatGuard integrates compact multi-sensor hardware inside a helmet form factor, continuously sampling environmental and physiological thermal proxies to trigger immediate tactile (vibration) and visual (LED) alerts directly on the wearer.',
    contribution:
      'Contributed to the sensor-to-alert engineering design connecting ESP32-S3 Mini with dual temperature/humidity sensors, IMU motion tracking, and non-intrusive haptic/LED alert indicators. Exact firmware code and field-test metrics are pending public repository upload.',
    technologies: [
      'ESP32-S3 Mini',
      'DHT22',
      'DS18B20',
      'MPU6050',
      'Vibration Motor',
      'LED Indicators',
      'Embedded C / Microcontroller Logic',
    ],
    highlights: [
      { label: 'Controller', value: 'ESP32-S3 Mini' },
      { label: 'Thermal Sensing', value: 'DHT22 + DS18B20' },
      { label: 'Motion IMU', value: 'MPU6050 (6-Axis)' },
      { label: 'Alert Output', value: 'Haptic + LED' },
    ],
    architecture: [
      {
        id: 'sensing',
        label: '01 · Multi-Sensor Layer',
        subtitle: 'Environmental, Contact Thermal & Motion Inputs',
        details:
          'DHT22 captures ambient temperature and relative humidity inside/near the helmet shell; DS18B20 tracks localized temperature; MPU6050 observes movement and tilt patterns.',
        tags: ['DHT22', 'DS18B20', 'MPU6050'],
      },
      {
        id: 'compute',
        label: '02 · Edge Processing Unit',
        subtitle: 'ESP32-S3 Mini Microcontroller',
        details:
          'Reads multi-sensor signals locally so alerts can operate independently of continuous cloud connectivity.',
        tags: ['ESP32-S3 Mini', 'Edge Logic'],
      },
      {
        id: 'alert',
        label: '03 · Local Alert Interface',
        subtitle: 'Immediate Wearable Feedback',
        details:
          'Activates a vibration motor and LED status indicators to warn the wearer immediately when elevated heat-stress conditions are flagged.',
        tags: ['Vibration Motor', 'LED Indicators'],
      },
    ],
    evidenceNote:
      'Hardware list is owner-provided. Conceptual architecture schematic shown — no fabricated field readings or test accuracy metrics are displayed. Firmware repository not yet public on GitHub.',
    schematicType: 'heatguard',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'hrms-saas',
    index: '02',
    title: 'HRMS SAAS',
    subtitle: 'ISO 27001 & GDPR Implementation · Team Leader Module',
    category: 'Full-Stack Web · Cybersecurity Context',
    status: 'Internship Project',
    statusTone: 'active',
    featured: true,
    year: 'June 2026',
    shortDescription:
      'A role-based Human Resource Management SaaS application developed during the RGreen Technologies project internship, structured around Admin/HR, Team Leader/Manager, and Employee workflows.',
    problemStatement:
      'Modern HR platforms store sensitive personal and organizational records requiring strict role separation, least-privilege access, and alignment with ISO 27001 security controls and GDPR privacy principles.',
    solution:
      'Built on a three-tier React, Java Spring Boot, and PostgreSQL architecture supporting role-scoped operations across Admin/HR, Team Leader/Manager, and Employee personas.',
    contribution:
      'Contributed specifically to the Team Leader module within the broader internship team project. Scope focused on team-level views and role-appropriate workflows — not ownership of the entire HRMS platform.',
    technologies: [
      'React',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Role-Based Access',
      'ISO 27001 Context',
      'GDPR Context',
    ],
    highlights: [
      { label: 'Internship', value: 'RGreen Technologies' },
      { label: 'Owned Scope', value: 'Team Leader Module' },
      { label: 'Stack', value: 'React · Spring Boot' },
      { label: 'Database', value: 'PostgreSQL' },
    ],
    architecture: [
      {
        id: 'frontend',
        label: '01 · Role-Scoped UI',
        subtitle: 'React Frontend Interface',
        details:
          'Separates Admin/HR, Team Leader/Manager, and Employee experiences so each persona interacts only with authorized workflows.',
        tags: ['React', 'RBAC Views'],
      },
      {
        id: 'backend',
        label: '02 · Service & Policy Layer',
        subtitle: 'Java & Spring Boot Backend',
        details:
          'Handles domain logic and role-aware request boundaries aligned with ISO 27001 access hygiene and GDPR data-minimization awareness.',
        tags: ['Java', 'Spring Boot', 'ISO 27001', 'GDPR'],
      },
      {
        id: 'data',
        label: '03 · Persistence Layer',
        subtitle: 'PostgreSQL Relational Storage',
        details:
          'Stores structured employee, team hierarchy, and operational records with relational constraints supporting controlled access.',
        tags: ['PostgreSQL', 'Relational Schema'],
      },
    ],
    evidenceNote:
      'Scope accurately reflects contribution to the Team Leader module only. Schematic is a conceptual architecture view rather than proprietary company screenshots. Source code is private/not published.',
    schematicType: 'hrms',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'lunar-vision',
    index: '03',
    title: 'LUNAR VISION',
    subtitle: 'Chandrayaan-2 Optical Image Correspondence',
    category: 'Computer Vision · Research Exploration',
    status: 'Research / Hackathon Direction',
    statusTone: 'research',
    featured: true,
    year: 'Research Track',
    shortDescription:
      'Investigating cross-sensor optical image correspondence across Chandrayaan-2 orbiter payloads — bridging OHRC (~0.25–0.32 m), TMC-2 (5 m), and IIRS (~80 m) imagery.',
    problemStatement:
      'Aligning Chandrayaan-2 optical and hyperspectral payloads involves extreme resolution disparity, distinct spectral bands, viewpoint geometry, and shifting lunar solar shadows where naive matchers fail.',
    solution:
      'Evaluated a multi-strategy feature correspondence pipeline comparing classical local descriptors (SIFT/RootSIFT, ORB, AKAZE) and detector-free deep matching (LoFTR), paired with robust outlier rejection (RANSAC / USAC-MAGSAC).',
    contribution:
      'Participated in researching multi-modal payload characteristics and designing comparative matching & geometric verification workflows. No benchmark RMSE figures or publication claims are reported prior to verified documentation.',
    technologies: [
      'OHRC (~0.3m)',
      'TMC-2 (5m)',
      'IIRS (~80m)',
      'SIFT / RootSIFT',
      'LoFTR',
      'ORB',
      'AKAZE',
      'RANSAC / USAC-MAGSAC',
      'Python',
    ],
    highlights: [
      { label: 'OHRC Scale', value: '~0.25–0.32 m/px' },
      { label: 'TMC-2 Scale', value: '5 m/px Stereo' },
      { label: 'IIRS Scale', value: '~80 m/px IR' },
      { label: 'Verification', value: 'USAC-MAGSAC' },
    ],
    architecture: [
      {
        id: 'payloads',
        label: '01 · Multi-Sensor Inputs',
        subtitle: 'ISRO Chandrayaan-2 Payloads (ISSDC Specs)',
        details:
          'Panchromatic high-res OHRC (~0.25–0.32 m at 100 km), stereo panchromatic TMC-2 (5 m, 20 km swath), and hyperspectral infrared IIRS (~80 m, 0.8–5.0 µm).',
        tags: ['OHRC', 'TMC-2', 'IIRS'],
      },
      {
        id: 'matching',
        label: '02 · Correspondence Engines',
        subtitle: 'Classical vs. Learned Feature Matchers',
        details:
          'Comparative exploration across SIFT/RootSIFT, ORB, and AKAZE descriptors alongside detector-free transformer matching via LoFTR.',
        tags: ['SIFT / RootSIFT', 'LoFTR', 'ORB', 'AKAZE'],
      },
      {
        id: 'geometry',
        label: '03 · Geometric Verification',
        subtitle: 'Outlier Rejection & Alignment',
        details:
          'Applies RANSAC / USAC-MAGSAC robust estimation to reject false correspondences caused by repetitive crater texture and illumination shifts.',
        tags: ['RANSAC', 'USAC-MAGSAC'],
      },
    ],
    evidenceNote:
      'Payload specifications are sourced from public ISRO/ISSDC documentation. Hackathon submission status, final metrics, and source repository are pending confirmation — no fabricated accuracy claims are shown.',
    schematicType: 'lunar',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'java-ai-rec',
    index: '04',
    title: 'JAVA AI RECOMMENDATION SYSTEM',
    subtitle: 'Owner-Referenced Development Project',
    category: 'Java · Algorithmic Exploration',
    status: 'Pending Repo Verification',
    statusTone: 'verify',
    featured: false,
    year: 'Archive',
    shortDescription:
      'A recommendation system exploration built in Java, applying structured ranking logic and software engineering fundamentals.',
    problemStatement:
      'Understanding how recommendation logic translates user inputs and item attributes into ranked suggestions inside a structured Java application.',
    solution:
      'Owner-referenced Java implementation. Detailed architecture, dataset, and source code will be linked once the repository is published or shared.',
    contribution: 'Repository verification and feature breakdown pending owner confirmation.',
    technologies: ['Java', 'Recommendation Logic', 'OOP'],
    highlights: [
      { label: 'Language', value: 'Java' },
      { label: 'Repository', value: 'Pending Public Link' },
    ],
    architecture: [
      {
        id: 'pending-java',
        label: '01 · Verification Pending',
        subtitle: 'Awaiting Public Repository Inspection',
        details:
          'To uphold factual accuracy, internal module diagrams and metrics will be added after the source code is accessible on GitHub.',
        tags: ['Java', 'Verification Pending'],
      },
    ],
    evidenceNote:
      'Referenced in project brief; not yet visible on github.com/m-dhanush1812 (0 public repos). No unverified features are claimed.',
    schematicType: 'java-ai',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'periodic-table-c',
    index: '05',
    title: 'PERIODIC TABLE EXPLORER',
    subtitle: 'C Programming Learning & Utility Project',
    category: 'C · Systems Fundamentals',
    status: 'Pending Repo Verification',
    statusTone: 'archived',
    featured: false,
    year: 'Foundations',
    shortDescription:
      'A foundational C application exploring structured data lookup and interactive presentation of chemical element properties.',
    problemStatement:
      'Building fluency in C data structures, modular functions, and deterministic input/output handling through a practical reference utility.',
    solution:
      'Owner-referenced C implementation. Exact feature scope and source link will be added once published publicly.',
    contribution: 'Foundational programming project — detailed module list pending repo upload.',
    technologies: ['C', 'Structured Data', 'CLI Concepts'],
    highlights: [
      { label: 'Language', value: 'C' },
      { label: 'Repository', value: 'Pending Public Link' },
    ],
    architecture: [
      {
        id: 'pending-c',
        label: '01 · Verification Pending',
        subtitle: 'Awaiting Public Repository Inspection',
        details:
          'Will be expanded with exact source architecture and screenshots once uploaded to GitHub.',
        tags: ['C', 'Verification Pending'],
      },
    ],
    evidenceNote:
      'Referenced in project brief; not yet visible on github.com/m-dhanush1812 (0 public repos).',
    schematicType: 'periodic',
    githubUrl: null,
    liveDemoUrl: null,
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'rgreen-intern',
    role: 'Project Intern',
    organization: 'RGreen Technologies',
    period: 'June 2026',
    domain: 'Cybersecurity — ISO 27001 & GDPR Implementation',
    projectTitle: 'HRMS SaaS Application',
    summary:
      'Worked on a team-developed Human Resource Management SaaS application framed around ISO 27001 security controls and GDPR privacy awareness, with core technology spanning React, Java Spring Boot, and PostgreSQL.',
    contributions: [
      'Contributed specifically to the Team Leader / Manager module within the three-role platform (Admin/HR, Team Leader/Manager, Employee).',
      'Collaborated across frontend (React), backend (Java & Spring Boot), and relational persistence (PostgreSQL) boundaries.',
      'Applied practical awareness of role-scoped access hygiene aligned with ISO 27001 and GDPR context.',
    ],
    technologies: ['React', 'Java', 'Spring Boot', 'PostgreSQL', 'ISO 27001', 'GDPR'],
    verificationNote:
      'Exact internship start/end dates, supervisor reference, and detailed deliverables pending confirmation from LinkedIn / offer documentation.',
  },
];

export const ACHIEVEMENTS_DATA = [
  {
    id: 'sih-lunar',
    type: 'Hackathon / Research Exploration',
    title: 'Lunar Vision — Chandrayaan-2 Optical Correspondence',
    detail:
      'Explored multi-modal optical correspondence across OHRC, TMC-2, and IIRS payloads. Listed strictly as hackathon/research participation pending official outcome verification.',
    status: 'Participation / Status Pending Confirmation',
    tone: 'research' as const,
  },
  {
    id: 'aspire',
    type: 'Leadership Programme',
    title: 'Aspire Leaders Program 2026',
    detail:
      'Enrolled in the 2026 cohort to strengthen leadership perspective, global collaboration, and communication alongside engineering studies.',
    status: 'Enrolled Cohort',
    tone: 'enrolled' as const,
  },
  {
    id: 'linkedin-pending',
    type: 'Profile Verification Notice',
    title: 'Additional Honors, Awards & Volunteering',
    detail:
      'Because LinkedIn could not be scanned directly without authentication, no unverified awards, rankings, or wins are displayed here. Confirmed entries will be added once verified.',
    status: 'Pending Owner Verification',
    tone: 'verify' as const,
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'aspire-2026',
    title: 'Aspire Leaders Program 2026',
    issuer: 'Aspire Institute',
    status: 'Enrolled Programme',
    statusKey: 'enrolled',
    description:
      'Global leadership and personal development cohort for university students. Kept separate from technical certifications until completion is confirmed.',
    credentialUrl: null,
    year: '2026',
  },
  {
    id: 'infosys-java',
    title: 'Java Essentials',
    issuer: 'Infosys Springboard',
    status: 'Verification Pending',
    statusKey: 'pending',
    description:
      'Owner-referenced learning course covering core Java programming essentials. Official certificate link and completion date pending confirmation.',
    credentialUrl: null,
    year: 'Verify Date',
  },
  {
    id: 'hp-life',
    title: 'HP LIFE Learning Course',
    issuer: 'HP Foundation (HP LIFE)',
    status: 'Verification Pending',
    statusKey: 'pending',
    description:
      'Owner-referenced HP LIFE learning track. Exact course title, completion status, and credential link pending confirmation.',
    credentialUrl: null,
    year: 'Verify Date',
  },
  {
    id: 'nptel-ai',
    title: 'Responsible & Safe AI Systems',
    issuer: 'NPTEL',
    status: 'Examination Preparation',
    statusKey: 'preparation',
    description:
      'Currently preparing for this course/exam — explicitly NOT listed as a completed certification.',
    credentialUrl: null,
    year: 'In Preparation',
  },
];

export const JOURNEY_DATA: JourneyMilestone[] = [
  {
    id: 'j-tce',
    step: '01',
    period: 'Undergraduate Foundation',
    title: 'Entering B.E. CSE at TCE Madurai',
    category: 'Education',
    description: 'Began undergraduate engineering studies in Computer Science at Thiagarajar College of Engineering.',
    detail:
      'Focused on building strong fundamentals in programming (C, Java, Python), data structures, and collaborative engineering habits while maintaining a reported 8.56 CGPA (pending latest semester confirmation).',
  },
  {
    id: 'j-foundations',
    step: '02',
    period: 'Early Projects & Practice',
    title: 'Hands-On Programming Exploration',
    category: 'Building',
    description: 'Translated classroom fundamentals into structured utilities and early projects.',
    detail:
      'Explored C (Periodic Table Explorer), Java (Java AI Recommendation System & Infosys Springboard learning), and hardware-software integration concepts.',
  },
  {
    id: 'j-heatguard',
    step: '03',
    period: 'Applied Engineering',
    title: 'HeatGuard — Smart Safety Hardware',
    category: 'Embedded / IoT',
    description: 'Designed a wearable heat-stress detection concept around ESP32-S3 Mini and multi-sensor alerts.',
    detail:
      'Combined DHT22, DS18B20, MPU6050, vibration motor, and LED feedback to connect embedded sensing with a practical human-safety problem.',
  },
  {
    id: 'j-lunar',
    step: '04',
    period: 'AI/ML & Research',
    title: 'Lunar Vision — Chandrayaan-2 Research',
    category: 'Computer Vision',
    description: 'Investigated cross-sensor image correspondence across OHRC, TMC-2, and IIRS payloads.',
    detail:
      'Studied classical descriptors (SIFT/RootSIFT, ORB, AKAZE), deep matchers (LoFTR), and geometric verification (RANSAC / USAC-MAGSAC).',
  },
  {
    id: 'j-intern',
    step: '05',
    period: 'June 2026',
    title: 'Project Intern at RGreen Technologies',
    category: 'Experience',
    description: 'Contributed to the Team Leader module of an HRMS SaaS application with security/privacy context.',
    detail:
      'Worked within a React, Java Spring Boot, and PostgreSQL stack structured around ISO 27001 and GDPR principles.',
  },
  {
    id: 'j-now',
    step: '06',
    period: 'Present & Forward',
    title: 'Aspire Leaders 2026 & Responsible AI Prep',
    category: 'Growth',
    description: 'Deepening AI/ML foundations, leadership skills, and preparing for NPTEL Responsible & Safe AI Systems.',
    detail:
      'Continuing to learn, collaborate, and build real-world software toward becoming an impactful engineer and future technology leader.',
  },
];

export const BEYOND_CODE_ITEMS = [
  {
    label: 'INNOVATION',
    text: 'Looking past obvious implementations to ask whether a simpler, smarter engineering approach exists.',
  },
  {
    label: 'PROBLEM-SOLVING',
    text: 'Decomposing intimidating hardware, software, or research questions into manageable experiments.',
  },
  {
    label: 'TEAMWORK',
    text: 'Shipping modules cleanly inside a shared architecture — crediting the team accurately every time.',
  },
  {
    label: 'LEARNING',
    text: 'Treating every project, course, and hackathon exploration as deliberate compounding practice.',
  },
  {
    label: 'EXPLORATION',
    text: 'Staying curious across AI/ML, full-stack systems, cybersecurity awareness, and embedded technology.',
  },
  {
    label: 'UTILITY',
    text: 'Measuring technology by whether it actually helps people solve a concrete real-world problem.',
  },
];
