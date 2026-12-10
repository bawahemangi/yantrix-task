import {
  Video,
  UserCheck,
  MessageSquareCode,
  FolderGit2,
  Compass,
  Award,
  Briefcase,
  PlayCircle,
  BookOpen,
  Code,
  Rocket,
  Target,
  FileCheck2,
  Mic,
  Users,
} from 'lucide-react';

// 1. Course Finder Quiz (maps 3 answers to one of the 7 real Yantrix courses)
export const finderQuestions = [
  {
    id: 'interest',
    question: 'What kind of work excites you most?',
    options: [
      { id: 'coding', label: 'Building web apps & software products' },
      { id: 'data', label: 'Analysing data, dashboards & AI models' },
      { id: 'security', label: 'Protecting networks & ethical hacking' },
      { id: 'hardware', label: 'Circuits, IoT & hardware + AI' },
      { id: 'career', label: 'Improving communication & interview readiness' },
    ],
  },
  {
    id: 'background',
    question: 'What is your current technical background?',
    options: [
      { id: 'beginner', label: 'Complete beginner or non-IT background' },
      { id: 'intermediate', label: 'Know basic coding or Excel/electronics' },
      { id: 'grad', label: 'Final-year student or job-ready graduate' },
    ],
  },
  {
    id: 'goal',
    question: 'Which career outcome fits you best?',
    options: [
      { id: 'builder', label: 'Software / Full Stack or Hardware Engineer' },
      { id: 'analyst', label: 'Data Analyst, Business Analyst or ML Engineer' },
      { id: 'defender', label: 'Cybersecurity Analyst / SOC Specialist' },
      { id: 'interview', label: 'Crack technical & HR interviews faster' },
    ],
  },
];

export function recommendCourseId({ interest, background, goal }) {
  if (interest === 'career' || goal === 'interview') return 'sp';
  if (interest === 'hardware') return 'es';
  if (interest === 'security' || goal === 'defender') return 'cy';
  if (interest === 'coding') return 'fs';
  if (interest === 'data') {
    if (background === 'beginner' && goal === 'analyst') return 'da';
    if (background === 'intermediate' && goal === 'analyst') return 'ba';
    return 'ds';
  }
  return 'fs';
}

// 2. Why Yantrix (8 tiles adapted from SkillEcted value messaging)
export const whyYantrixItems = [
  {
    id: 'live',
    icon: Video,
    title: 'Interactive Live Classes',
    desc: 'Learn in real time with working practitioners in small online or classroom batches.',
  },
  {
    id: 'recorded',
    icon: PlayCircle,
    title: 'Recorded Revision Library',
    desc: 'Revisit any session at your own pace with structured recordings for revision.',
  },
  {
    id: 'mentorship',
    icon: UserCheck,
    title: '1-on-1 Mentorship',
    desc: 'Get personalised feedback, study plans, and regular check-ins tailored to your pace.',
  },
  {
    id: 'doubts',
    icon: MessageSquareCode,
    title: 'Live Doubt Solving',
    desc: 'Never stay stuck on an error or concept—clear doubts directly with mentors.',
  },
  {
    id: 'projects',
    icon: FolderGit2,
    title: 'Practical Live Projects',
    desc: 'Apply every module on real-world datasets, apps, labs, or hardware prototypes.',
  },
  {
    id: 'curriculum',
    icon: Compass,
    title: 'Industry-Aligned Curriculum',
    desc: 'Structured around tools and AI workflows that engineering teams actually use today.',
  },
  {
    id: 'certification',
    icon: Award,
    title: 'Completion Certification',
    desc: 'Earn a verified Yantrix program certificate upon completing modules and projects.',
  },
  {
    id: 'placement',
    icon: Briefcase,
    title: 'Dedicated Placement Support',
    desc: 'Resume reviews, mock interviews, and job search guidance until you are interview-ready.',
  },
];

// 3. How You Learn (4-step methodology timeline)
export const methodologySteps = [
  {
    step: '01',
    id: 'learn',
    icon: BookOpen,
    title: 'Learn',
    subtitle: 'Concepts that click',
    desc: 'Attend live mentor-led classes online or at our Pune & Delhi centres, backed by recorded lectures for revision.',
  },
  {
    step: '02',
    id: 'practise',
    icon: Code,
    title: 'Practise',
    subtitle: 'Guided hands-on labs',
    desc: 'Solve daily exercises, security labs, SQL queries, and hardware circuits with 1-on-1 doubt resolution.',
  },
  {
    step: '03',
    id: 'build',
    icon: Rocket,
    title: 'Build',
    subtitle: 'Portfolio-worthy projects',
    desc: 'Ship end-to-end capstone projects with GitHub documentation and code/architecture reviews from mentors.',
  },
  {
    step: '04',
    id: 'placed',
    icon: Target,
    title: 'Get Placed',
    subtitle: 'Interview & career readiness',
    desc: 'Go through resume tailoring, weekly mock interviews, aptitude drills, and structured placement assistance.',
  },
];

// 4. Learn by Doing (GUVI-style tabbed project showcase)
// VERIFY WITH YANTRIX: confirm exact project titles and deliverables per track
export const projectTracks = [
  {
    id: 'Data & AI',
    label: 'Data & AI',
    projects: [
      {
        title: 'Customer Churn Prediction Pipeline',
        outcome: 'End-to-end Python & Scikit-learn model with feature importance dashboard.',
        tools: ['Python', 'pandas', 'Scikit-learn'],
      },
      {
        title: 'Executive Sales & Revenue BI Suite',
        outcome: 'Interactive Power BI dashboard backed by cleaned SQL warehouse tables.',
        tools: ['SQL', 'Power BI', 'Excel'],
      },
      {
        title: 'Product Requirement & Workflow Blueprint',
        outcome: 'Complete BRD, FRD, BPMN diagrams, and clickable Figma prototype.',
        tools: ['BRD / FRD', 'BPMN', 'Figma'],
      },
    ],
  },
  {
    id: 'Cybersecurity',
    label: 'Cybersecurity',
    projects: [
      {
        title: 'Network Traffic & Packet Audit Lab',
        outcome: 'Capture and inspect anomalous traffic patterns using Wireshark and Nmap.',
        tools: ['Wireshark', 'Nmap', 'TCP/IP'],
      },
      {
        title: 'Web Application Vulnerability Assessment',
        outcome: 'Identify common OWASP flaws and write a remediation report.',
        tools: ['Kali Linux', 'Burp Suite', 'Reporting'],
      },
      {
        title: 'AI-Assisted Alert Triage Workflow',
        outcome: 'Structure SOC alert logs and summarise incident priorities.',
        tools: ['Linux', 'Log Analysis', 'AI Workflows'],
      },
    ],
  },
  {
    id: 'Embedded Systems',
    label: 'Embedded Systems',
    projects: [
      {
        title: 'Smart Sensor Telemetry Node',
        outcome: 'Read multi-sensor data on ESP32 and stream real-time readings.',
        tools: ['ESP32', 'Embedded C', 'I2C / SPI'],
      },
      {
        title: 'Edge AI Anomaly Detector',
        outcome: 'Run lightweight on-device inference on microcontroller hardware.',
        tools: ['Arduino', 'Edge AI', 'Firmware'],
      },
    ],
  },
  {
    id: 'Full Stack',
    label: 'Full Stack',
    projects: [
      {
        title: 'Responsive SaaS Dashboard in React',
        outcome: 'Accessible, component-driven frontend with state management and routing.',
        tools: ['React', 'CSS', 'REST APIs'],
      },
      {
        title: 'AI-Powered Full Stack Web App',
        outcome: 'Node.js backend, database persistence, authentication, and LLM-assisted search.',
        tools: ['Node.js', 'SQL / NoSQL', 'LLM APIs'],
      },
    ],
  },
  {
    id: 'Career Prep',
    label: 'Career Prep',
    projects: [
      {
        title: 'ATS-Ready Resume & GitHub Portfolio',
        outcome: 'Recruiter-reviewed CV, LinkedIn profile, and pinned project repositories.',
        tools: ['Resume', 'LinkedIn', 'GitHub'],
      },
      {
        title: 'Recorded Mock Interview Sprint',
        outcome: 'Technical, aptitude, and HR mock rounds with actionable mentor scorecards.',
        tools: ['Mock Rounds', 'Aptitude', 'Feedback'],
      },
    ],
  },
];

// 5. Trainers & Mentors
// VERIFY WITH YANTRIX: replace placeholder practitioner profiles with verified trainer names, bios & photos from yantrixtechnology.com
export const trainers = [
  {
    id: 'tr-1',
    initials: 'DS',
    name: 'Lead Data Science Mentor',
    role: 'Industry Practitioner · Data & AI',
    specialisation: 'Data & AI',
    experience: 'Practising ML & Analytics Mentor',
    bio: 'Guides learners from Python fundamentals to production-ready machine learning and GenAI workflows.',
  },
  {
    id: 'tr-2',
    initials: 'FS',
    name: 'Senior Full Stack Mentor',
    role: 'Industry Practitioner · Full Stack',
    specialisation: 'Full Stack',
    experience: 'Practising Web & Backend Engineer',
    bio: 'Coaches React, Node.js, database architecture, and clean Git workflows through live code reviews.',
  },
  {
    id: 'tr-3',
    initials: 'CS',
    name: 'Cybersecurity Lab Mentor',
    role: 'Industry Practitioner · Security',
    specialisation: 'Cybersecurity',
    experience: 'Practising Security Analyst',
    bio: 'Leads hands-on Kali Linux, Wireshark, Nmap, and defensive security lab sessions.',
  },
  {
    id: 'tr-4',
    initials: 'ES',
    name: 'Embedded & IoT Mentor',
    role: 'Industry Practitioner · Embedded',
    specialisation: 'Embedded Systems',
    experience: 'Practising Firmware & Edge AI Engineer',
    bio: 'Mentors Embedded C, ESP32, circuit debugging, and on-device AI prototypes.',
  },
  {
    id: 'tr-5',
    initials: 'CP',
    name: 'Career & Placement Coach',
    role: 'Placement & Soft Skills Mentor',
    specialisation: 'Career Prep',
    experience: 'Interview & Communication Specialist',
    bio: 'Runs resume clinics, aptitude drills, and weekly technical & HR mock interviews.',
  },
];

// 6. Placement Support Steps
export const placementSteps = [
  {
    id: 'resume',
    icon: FileCheck2,
    title: 'Resume & Profile Building',
    desc: 'Line-by-line CV, LinkedIn, and GitHub portfolio reviews tailored to your target role.',
  },
  {
    id: 'prep',
    icon: BookOpen,
    title: 'Interview Preparation',
    desc: 'Structured technical question banks, aptitude practice, and domain case studies.',
  },
  {
    id: 'mocks',
    icon: Mic,
    title: 'Mock Interviews',
    desc: 'Recorded technical and HR mock interviews with detailed feedback before real rounds.',
  },
  {
    id: 'search',
    icon: Users,
    title: 'Job Search Guidance',
    desc: 'Application strategy, job alerts, and referral support through our placement cell.',
  },
];

// 7. Student Success Stories & Testimonials
// VERIFY WITH YANTRIX: replace placeholder transition cards & testimonials with verified Yantrix learner stories
export const transitionStories = [
  {
    id: 'st-1',
    initials: 'AK',
    name: 'Learner Story Placeholder',
    track: 'Data Science with AI & ML',
    before: 'Non-IT Graduate',
    after: 'Junior Data Analyst Track',
    summary: 'Built Python & Power BI capstones with 1-on-1 mentor feedback and mock interview practice.',
  },
  {
    id: 'st-2',
    initials: 'RP',
    name: 'Learner Story Placeholder',
    track: 'Full Stack Development with AI',
    before: 'Final-Year Engineering Student',
    after: 'Full Stack Developer Track',
    summary: 'Shipped React & Node.js projects on GitHub and completed weekly technical interview drills.',
  },
  {
    id: 'st-3',
    initials: 'SM',
    name: 'Learner Story Placeholder',
    track: 'Cybersecurity with AI',
    before: 'IT Support Associate',
    after: 'SOC & Security Analyst Track',
    summary: 'Practised Wireshark, Nmap, and vulnerability reporting in guided lab sessions.',
  },
];

// VERIFY WITH YANTRIX: confirm real student quotes and attribution
export const testimonials = [
  {
    id: 't-1',
    initials: 'PG',
    name: 'Pune Classroom Batch Learner',
    course: 'Full Stack Development with AI',
    quote: 'Small batch sizes meant my code was reviewed every week. Having live doubt solving and mock interviews made technical rounds far less intimidating.',
  },
  {
    id: 't-2',
    initials: 'DL',
    name: 'Online Batch Learner',
    course: 'Data Analytics with AI',
    quote: 'Moving from basic Excel to writing SQL queries and building Power BI dashboards felt structured. The recorded sessions helped me revise after work.',
  },
  {
    id: 't-3',
    initials: 'KR',
    name: 'Career Prep Learner',
    course: 'Soft Skills & Placement Preparation',
    quote: 'The resume feedback and recorded mock interviews showed me exactly where I was losing points in HR and technical explanations.',
  },
];

// 8. FAQs (8-12 questions adapted from SkillEcted themes, rewritten for Yantrix)
// VERIFY WITH YANTRIX: confirm fee structure, refund policy wording, and Delhi centre schedule
export const faqs = [
  {
    id: 'faq-1',
    q: 'Do I need prior coding or IT experience to join a career program?',
    a: 'No prior technical background is required for most programs like Data Analytics, Business Analyst, Cybersecurity, Data Science, or Full Stack. We start from the fundamentals and build up to live projects. Embedded Systems with AI is recommended for learners with basic electronics or C familiarity.',
  },
  {
    id: 'faq-2',
    q: 'Are classes available both online and in the classroom?',
    a: 'Yes. Yantrix offers interactive live online batches as well as classroom training at our Koregaon Park (Pune) and Laxmi Nagar (Delhi) centres.',
  },
  {
    id: 'faq-3',
    q: 'What happens if I miss a live class?',
    a: 'Every live session is supported by recorded lectures so you can revise concepts anytime, and you can bring follow-up questions to 1-on-1 doubt-solving sessions.',
  },
  {
    id: 'faq-4',
    q: 'How does 1-on-1 mentorship and doubt solving work?',
    a: 'We keep batch sizes small so mentors know your progress. You get direct doubt resolution during labs, personalised feedback on assignments, and regular guidance on your project portfolio.',
  },
  {
    id: 'faq-5',
    q: 'Will I work on real projects during the course?',
    a: 'Yes. Every career program is project-based—ranging from SQL and Power BI dashboards to full-stack React/Node.js apps, cybersecurity lab audits, and ESP32/Edge AI hardware builds.',
  },
  {
    id: 'faq-6',
    q: 'Do I receive a certificate after completing a program?',
    a: 'Yes. Upon completing the required modules, assessments, and capstone projects, you receive a Yantrix Technologies completion certificate.',
  },
  {
    id: 'faq-7',
    q: 'Does Yantrix guarantee a job placement?',
    a: 'Placement assistance is provided; placement is not guaranteed. Our placement cell supports you with resume and LinkedIn optimisation, aptitude practice, mock interviews, and job search referrals.',
  },
  {
    id: 'faq-8',
    q: 'How can I book a free demo class or speak with a counsellor?',
    a: 'You can submit the enquiry form on this page, call us at +91 88060 03000, or message us on WhatsApp to schedule a free counselling call and demo session.',
  },
  {
    id: 'faq-9',
    q: 'Where is the Pune centre located and what are the timings?',
    a: 'Our Pune centre is at Office No. B10, Ashiyana Park (behind Voyage Cafe), Liberty Phase 2, Koregaon Park, Pune 411001. It is open Tuesday to Sunday from 10:30 AM to 8:30 PM (closed Mondays).',
  },
  {
    id: 'faq-10',
    q: 'What are the course fees and instalment options?',
    a: 'Fees vary by program and batch format. Please contact our admissions team at +91 88060 03000 or support@yantrixtechnology.com for the latest fee schedule and instalment options.',
  },
];
