import {
  ShieldCheck,
  BrainCircuit,
  BarChart3,
  Briefcase,
  Cpu,
  Code2,
  MessagesSquare,
} from 'lucide-react';

// Factual baseline from yantrixtechnology.com/courses/* and user-supplied overrides.
// Items adapted from SkillEcted themes or awaiting confirmation from Yantrix are marked VERIFY WITH YANTRIX.

const sharedPlacementSupport = [
  {
    title: 'Mock Interviews',
    desc: 'Practise technical, aptitude, and HR interview rounds with structured mentor feedback.',
  },
  {
    title: 'Resume Building',
    desc: 'Line-by-line resume, LinkedIn, and GitHub portfolio audits tailored to target roles.',
  },
  {
    title: 'Interview Preparation',
    desc: 'Curated domain question banks, case discussions, and problem-solving drills.',
  },
  {
    title: 'Job Search Guidance',
    desc: 'Application strategy, job alerts, and referral guidance through the placement cell.',
  },
];

const sharedWhoShouldAttend = [
  {
    audience: 'Freshers & Students',
    bullets: [
      'Build strong engineering fundamentals from scratch with guided labs.',
      'Graduate with portfolio-ready projects instead of only theory.',
    ],
  },
  {
    audience: 'Working Professionals',
    bullets: [
      'Upgrade your current role with modern AI-assisted workflows and tools.',
      'Learn in flexible weekday or weekend batches with recorded revision.',
    ],
  },
  {
    audience: 'Career Switchers',
    bullets: [
      'Follow a structured step-by-step path with 1-on-1 doubt solving.',
      'Prepare for technical and HR rounds through weekly mock interviews.',
    ],
  },
];

const sharedWhatWeOffer = [
  {
    title: 'Live Interactive Classes',
    desc: 'Practitioner-led online and classroom sessions with real-time Q&A.',
  },
  {
    title: 'Recorded Lecture Access',
    desc: 'Revisit every class recording anytime to reinforce core concepts.',
  },
  {
    title: '1-on-1 Doubt Solving',
    desc: 'Small batch sizes (~15 learners) so you never stay stuck on a lab or concept.',
  },
  {
    title: 'Dedicated Placement Assistance',
    desc: 'Resume reviews, mock interviews, and structured job-search guidance.',
  },
];

export const courseDetails = {
  'data-science-with-ai-ml': {
    slug: 'data-science-with-ai-ml',
    title: 'Data Science with AI & Machine Learning',
    category: 'Data & AI',
    icon: BrainCircuit,
    tagline: 'Go from Python fundamentals to deploying machine learning and GenAI applications.',
    summary:
      'Master Python, SQL, statistics, machine learning, deep learning, and Generative AI workflows through hands-on labs and live API deployment.',
    externalUrl: 'https://www.yantrixtechnology.com/courses/data-science-with-ai-ml',
    facts: {
      duration: '6–8 Months',
      level: 'Beginner to Advanced',
      mode: 'Online & Classroom',
      languages: 'Hindi · English · Marathi',
      location: 'Koregaon Park, Pune & Delhi',
      labsOrProjects: '8 Modules · 40 Sessions + Capstone',
      batchSize: '~15 Learners / Batch',
    },
    highlights: ['Python & EDA', 'Machine Learning', 'Deep Learning & NLP', 'LLMs & RAG APIs'],
    whatWeOffer: sharedWhatWeOffer,
    whoShouldAttend: sharedWhoShouldAttend,
    outcomes: [
      'Write clean Python pipelines for data cleaning, EDA, and statistical testing.',
      'Train, tune, and evaluate supervised & unsupervised ML models with Scikit-learn.',
      'Build NLP and LLM/RAG workflows and deploy models as live APIs.',
    ],
    // VERIFY WITH YANTRIX: confirm exact module titles, month mapping & session breakdown
    modules: [
      {
        n: 1,
        title: 'Python Programming & Data Wrangling',
        sessions: '5 Sessions',
        month: 'Month 1',
        topics: [
          'Python syntax, control flow, functions, and OOP basics',
          'Working with Jupyter Notebook and virtual environments',
          'Vectorized operations with NumPy arrays',
          'Data cleaning, filtering, and aggregation in pandas',
          'Handling missing values, merges, and multi-format datasets',
        ],
      },
      {
        n: 2,
        title: 'SQL & Data Management',
        sessions: '5 Sessions',
        month: 'Month 2',
        topics: [
          'Relational database design, keys, and schemas',
          'Analytical SQL queries with SELECT, JOIN, and GROUP BY',
          'Subqueries, CTEs, and window functions for analytics',
          'Connecting Python pipelines directly to SQL databases',
          'Data extraction and transformation for ML readiness',
        ],
      },
      {
        n: 3,
        title: 'Applied Statistics & Exploratory Data Analysis',
        sessions: '5 Sessions',
        month: 'Month 3',
        topics: [
          'Descriptive statistics, distributions, and variance',
          'Probability fundamentals and Bayes reasoning',
          'Hypothesis testing, p-values, and A/B test evaluation',
          'Visual storytelling with Matplotlib and Seaborn',
          'Detecting outliers, skewness, and feature correlations',
        ],
      },
      {
        n: 4,
        title: 'Supervised Machine Learning',
        sessions: '5 Sessions',
        month: 'Month 4',
        topics: [
          'Linear and logistic regression from intuition to implementation',
          'Decision trees, random forests, and gradient boosting',
          'Feature engineering, encoding, and scaling pipelines',
          'Cross-validation, ROC-AUC, precision/recall trade-offs',
          'Hyperparameter tuning with Scikit-learn',
        ],
      },
      {
        n: 5,
        title: 'Unsupervised Learning & Time Series',
        sessions: '5 Sessions',
        month: 'Month 5',
        topics: [
          'K-Means, hierarchical clustering, and customer segmentation',
          'Dimensionality reduction with PCA',
          'Anomaly detection for fraud and operational monitoring',
          'Time-series decomposition and forecasting basics',
          'Evaluating clustering quality and business interpretability',
        ],
      },
      {
        n: 6,
        title: 'Deep Learning & Neural Networks',
        sessions: '5 Sessions',
        month: 'Month 6',
        topics: [
          'Perceptrons, activation functions, and backpropagation',
          'Building neural networks with TensorFlow / PyTorch',
          'Convolutional Neural Networks (CNNs) for image tasks',
          'Regularization, dropout, and transfer learning basics',
          'Model checkpointing and experiment tracking',
        ],
      },
      {
        n: 7,
        title: 'NLP, Generative AI & RAG Workflows',
        sessions: '5 Sessions',
        month: 'Month 7',
        topics: [
          'Text preprocessing, TF-IDF, and word embeddings',
          'Transformer architecture and prompt engineering patterns',
          'Building Retrieval-Augmented Generation (RAG) pipelines',
          'Integrating LLM APIs into Python applications',
          'Evaluating AI outputs for accuracy and safety',
        ],
      },
      {
        n: 8,
        title: 'Model Deployment & Capstone Project',
        sessions: '5 Sessions',
        month: 'Month 8',
        topics: [
          'Packaging models as REST APIs with FastAPI / Flask',
          'Building interactive ML demos with Streamlit',
          'Version control and portfolio documentation on GitHub',
          'End-to-end capstone review with industry mentors',
          'Mock technical walkthroughs for interviews',
        ],
      },
    ],
    tools: [
      'Python',
      'Jupyter Notebook',
      'NumPy',
      'pandas',
      'SQL',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
      'TensorFlow',
      'FastAPI',
      'Streamlit',
      'Git & GitHub',
    ],
    included: [
      '40 live mentor-led sessions + recorded revision access',
      'Guided coding labs & real dataset assignments',
      'End-to-end capstone project with mentor code review',
      'Resume, GitHub portfolio & mock interview support',
      'Yantrix Technologies completion certificate',
    ],
    // VERIFY WITH YANTRIX: confirm exact project list
    projects: {
      capstone: [
        {
          title: 'Customer Churn & Retention Predictor',
          desc: 'Build a classification pipeline with feature importance analysis and deploy it via a FastAPI + Streamlit interface.',
          theme: 'neural',
        },
        {
          title: 'Document Q&A Assistant with RAG',
          desc: 'Create an AI-powered retrieval assistant that answers questions over domain documents using embeddings and LLMs.',
          theme: 'logs',
        },
      ],
      mini: [
        {
          title: 'E-Commerce Customer Segmentation',
          desc: 'Apply RFM analysis and K-Means clustering to group buyers for targeted marketing campaigns.',
          theme: 'dashboard',
        },
        {
          title: 'Credit Risk & Anomaly Scorer',
          desc: 'Handle imbalanced financial datasets and compare ensemble models using ROC-AUC metrics.',
          theme: 'radar',
        },
      ],
    },
    aiTrack: {
      eyebrow: 'AI INTEGRATION',
      title: 'Learn Data Science for the AI Era',
      cards: [
        {
          title: 'AI & LLM Tools Built In',
          desc: 'Combine Python, SQL, and Scikit-learn with modern prompt engineering and LLM APIs to ship faster.',
        },
        {
          title: 'Project-Based Learning',
          desc: 'Build end-to-end ML, NLP, and RAG applications you can demo live during technical interviews.',
        },
        {
          title: 'Modern Deployment Stack',
          desc: 'Go beyond notebooks—package models into REST APIs and interactive apps with FastAPI and Streamlit.',
        },
      ],
    },
    certification: {
      title: 'Yantrix Technology Certificate of Completion',
      points: [
        'Awarded upon completing all 8 modules, assignments, assessments, and the capstone project.',
        'Validates practical skills in Python, Machine Learning, Deep Learning, and applied AI.',
        'Shareable on LinkedIn and resumes alongside your GitHub project portfolio.',
      ],
    },
    placementSupport: sharedPlacementSupport,
    batches: [
      { name: 'Weekday Batch', mode: 'Online & Pune Classroom', schedule: 'Mon – Fri (Flexible slots)', starts: 'Rolling monthly intake', seats: '~15 seats' },
      { name: 'Weekend Batch', mode: 'Online & Pune Classroom', schedule: 'Sat – Sun (Working-friendly)', starts: 'Rolling monthly intake', seats: '~15 seats' },
    ],
    mentors: {
      title: 'Yantrix Technology Mentors',
      subtitle: 'Learn directly from working Data Science and ML practitioners.',
      cards: [
        { initials: 'DS', name: 'Yantrix Data & AI Mentors', role: 'Practising ML & Analytics Specialists' },
        { initials: 'CP', name: 'Yantrix Placement Mentors', role: 'Resume, Portfolio & Interview Coaches' },
      ],
    },
    // VERIFY WITH YANTRIX: confirm real student reviews for Data Science
    reviews: null,
    faqs: [
      { category: 'General', q: 'Do I need prior coding experience for Data Science with AI & ML?', a: 'No prior coding background is required. Module 1 starts from Python fundamentals and builds up gradually to ML and AI deployment.' },
      { category: 'General', q: 'What if I miss a live session?', a: 'Recorded lectures are available for revision, and you can resolve doubts directly in 1-on-1 mentor sessions.' },
      { category: 'Mentors', q: 'How large are the batches and how does doubt solving work?', a: 'Batches are kept small (~15 learners) so mentors can review your notebooks, code, and projects individually.' },
      { category: 'Fees', q: 'What are the program fees and instalment options?', a: 'Please enquire with our admissions team at +91 88060 03000 for the current fee structure and instalment plans.' },
      { category: 'Placement', q: 'Does Yantrix provide placement assistance?', a: 'Yes. Placement assistance includes resume building, portfolio audits, mock interviews, and job-search guidance. Yantrix Technology provides assistance and does not guarantee a job.' },
    ],
    fee: {
      amount: null,
      note: 'Fee depends on batch and mode; instalment options are available. Enquire for the current fee schedule.',
    },
    related: ['data-analytics-with-ai', 'business-analyst-with-ai', 'full-stack-development-with-ai'],
  },

  'data-analytics-with-ai': {
    slug: 'data-analytics-with-ai',
    title: 'Data Analytics with AI',
    category: 'Data & AI',
    icon: BarChart3,
    tagline: 'Move from Excel to SQL and Power BI, ending with executive-ready dashboards.',
    summary:
      'Master business metrics, spreadsheet automation, SQL querying, Power BI data modelling, and AI-assisted analytics reporting.',
    externalUrl: 'https://www.yantrixtechnology.com/courses/data-analytics-with-ai',
    facts: {
      duration: '8–10 Months',
      level: 'Beginner to Intermediate',
      mode: 'Online & Classroom',
      languages: 'Hindi · English · Marathi',
      location: 'Koregaon Park, Pune & Delhi',
      labsOrProjects: '8 Modules · 40 Sessions + Capstone',
      batchSize: '~15 Learners / Batch',
    },
    highlights: ['Advanced Excel', 'SQL Querying', 'Power BI & DAX', 'AI Reporting'],
    whatWeOffer: sharedWhatWeOffer,
    whoShouldAttend: sharedWhoShouldAttend,
    outcomes: [
      'Clean, model, and summarise messy business datasets in Excel and SQL.',
      'Design interactive Power BI dashboards with DAX measures and KPI tracking.',
      'Use AI tools to speed up exploratory analysis and executive insight writing.',
    ],
    // VERIFY WITH YANTRIX: confirm exact module breakdown
    modules: [
      { n: 1, title: 'Data Literacy & Advanced Excel', sessions: '5 Sessions', month: 'Month 1', topics: ['Lookups, XLOOKUP, index-match, and dynamic arrays', 'Pivot tables, slicers, and KPI scorecards', 'Power Query for automated data cleaning', 'Conditional formatting and business reporting'] },
      { n: 2, title: 'Business Statistics & Metrics', sessions: '5 Sessions', month: 'Month 2', topics: ['Averages, variance, percentiles, and cohort metrics', 'Funnel, churn, and revenue KPI frameworks', 'Hypothesis testing for business decisions', 'Avoiding common data bias and reporting traps'] },
      { n: 3, title: 'SQL Fundamentals & Joins', sessions: '5 Sessions', month: 'Month 3', topics: ['Relational tables, primary/foreign keys', 'SELECT, WHERE, ORDER BY, and aggregations', 'INNER, LEFT, RIGHT, and self joins', 'Data filtering and cleaning inside SQL'] },
      { n: 4, title: 'Advanced SQL for Analysts', sessions: '5 Sessions', month: 'Month 4', topics: ['Subqueries and Common Table Expressions (CTEs)', 'Window functions (RANK, DENSE_RANK, LAG, LEAD)', 'Case statements and cohort retention queries', 'Query optimization for large tables'] },
      { n: 5, title: 'Power BI Data Modelling', sessions: '5 Sessions', month: 'Month 5', topics: ['Connecting SQL, Excel, and CSV sources', 'Star schema modelling and relationships', 'Power Query M transformations', 'Row-level security and workspace publishing'] },
      { n: 6, title: 'DAX & Interactive Dashboards', sessions: '5 Sessions', month: 'Month 6', topics: ['Calculated columns vs DAX measures', 'Time-intelligence functions (YTD, MoM, YoY)', 'Designing executive-grade visual hierarchies', 'Drill-throughs, bookmarks, and tooltips'] },
      { n: 7, title: 'Python & AI-Assisted Analytics', sessions: '5 Sessions', month: 'Month 7', topics: ['Python & pandas basics for repetitive reporting', 'Using AI tools to generate SQL/DAX drafts safely', 'Automated insight summaries and anomaly checks', 'Prompting workflows for analyst productivity'] },
      { n: 8, title: 'Capstone Case Study & Portfolio', sessions: '5 Sessions', month: 'Month 8–10', topics: ['End-to-end sales/operations BI project', 'Presenting insights to mock stakeholders', 'GitHub & portfolio dashboard hosting', 'Mock analyst interviews & SQL assessments'] },
    ],
    tools: ['Excel', 'Power Query', 'SQL', 'Power BI', 'DAX', 'Python (pandas)', 'AI Reporting Tools', 'Git & GitHub'],
    included: [
      '40 live sessions + recorded lectures for revision',
      'SQL & Power BI hands-on case studies',
      'End-to-end BI dashboard capstone project',
      'Resume, portfolio & mock interview support',
      'Yantrix Technologies completion certificate',
    ],
    projects: {
      capstone: [
        { title: 'Executive Revenue & Margin BI Suite', desc: 'Connect cleaned SQL tables to a multi-page Power BI dashboard tracking regional sales, churn, and YoY growth.', theme: 'dashboard' },
      ],
      mini: [
        { title: 'Supply Chain & Inventory Tracker', desc: 'Automate weekly stock-out alerts and vendor lead-time reports using Excel Power Query.', theme: 'flowchart' },
        { title: 'SQL Retention Cohort Audit', desc: 'Write window-function queries to measure monthly user retention and revenue cohorts.', theme: 'logs' },
      ],
    },
    aiTrack: {
      eyebrow: 'AI INTEGRATION',
      title: 'Analytics Powered by Modern AI Workflows',
      cards: [
        { title: 'AI-Assisted Querying', desc: 'Use AI assistants to accelerate SQL/DAX debugging while verifying logic yourself.' },
        { title: 'Real Business Case Studies', desc: 'Work on realistic sales, finance, and operations datasets rather than toy examples.' },
        { title: 'Decision-Ready Storytelling', desc: 'Turn raw tables into clear executive narratives and interactive Power BI views.' },
      ],
    },
    certification: {
      title: 'Yantrix Technology Certificate of Completion',
      points: [
        'Awarded upon completing all 8 modules, SQL/BI assignments, and the capstone dashboard.',
        'Demonstrates job-ready proficiency in Excel, SQL, Power BI, and AI-assisted reporting.',
      ],
    },
    placementSupport: sharedPlacementSupport,
    batches: [
      { name: 'Weekday & Weekend Batches', mode: 'Online & Classroom', schedule: 'Flexible timings', starts: 'Rolling monthly intake', seats: '~15 seats' },
    ],
    mentors: {
      title: 'Yantrix Technology Mentors',
      subtitle: 'Guided by working Data Analysts and BI practitioners.',
      cards: [
        { initials: 'DA', name: 'Yantrix Analytics Mentors', role: 'Practising SQL & BI Specialists' },
        { initials: 'CP', name: 'Yantrix Placement Mentors', role: 'Mock Interview & Resume Coaches' },
      ],
    },
    reviews: null,
    faqs: [
      { category: 'General', q: 'Is Data Analytics suitable for non-IT graduates?', a: 'Yes. It starts with Excel and structured SQL before moving into Power BI and AI-assisted reporting.' },
      { category: 'Fees', q: 'How can I check the fee and batch schedule?', a: 'Call +91 88060 03000 or submit the enquiry form on this page for current batch fees and instalment options.' },
      { category: 'Mentors', q: 'Do I get feedback on my Power BI dashboards?', a: 'Yes, mentors review your data models, DAX measures, and dashboard layout during live project sessions.' },
      { category: 'Placement', q: 'What placement support is included?', a: 'Resume reviews, SQL mock tests, mock interviews, and job search guidance. Placement assistance is provided; placement is not guaranteed.' },
    ],
    fee: { amount: null, note: 'Fee depends on batch and mode; instalment options are available. Enquire for details.' },
    related: ['business-analyst-with-ai', 'data-science-with-ai-ml', 'soft-skills-placement-preparation'],
  },

  'business-analyst-with-ai': {
    slug: 'business-analyst-with-ai',
    title: 'Business Analyst with AI',
    category: 'Data & AI',
    icon: Briefcase,
    tagline: 'Turn stakeholder conversations into BRDs, prototypes and clear requirements.',
    summary:
      'Learn the complete business analysis lifecycle—from requirement elicitation, BRDs/FRDs, UML/BPMN modelling, and Figma wireframes to SQL validation and UAT.',
    externalUrl: 'https://www.yantrixtechnology.com/courses/business-analyst-with-ai',
    facts: {
      duration: '8–10 Months',
      level: 'Beginner to Intermediate',
      mode: 'Online & Classroom',
      languages: 'Hindi · English · Marathi',
      location: 'Koregaon Park, Pune & Delhi',
      labsOrProjects: '9 Modules · 45 Sessions + Capstone',
      batchSize: '~15 Learners / Batch',
    },
    highlights: ['BRD / FRD', 'UML & BPMN', 'Figma Prototyping', 'SQL & UAT'],
    whatWeOffer: sharedWhatWeOffer,
    whoShouldAttend: sharedWhoShouldAttend,
    outcomes: [
      'Conduct structured stakeholder interviews and write clear BRDs, FRDs, and user stories.',
      'Model business workflows with UML and BPMN and prototype screens in Figma.',
      'Validate data with SQL, coordinate UAT, and use AI tools to accelerate documentation.',
    ],
    // VERIFY WITH YANTRIX: confirm exact 9-module breakdown
    modules: [
      { n: 1, title: 'Business Analysis Foundations & SDLC', sessions: '5 Sessions', month: 'Month 1', topics: ['Role of a Business Analyst across product & IT teams', 'Waterfall vs Agile & Scrum frameworks', 'Product lifecycle and stakeholder mapping'] },
      { n: 2, title: 'Requirement Elicitation Techniques', sessions: '5 Sessions', month: 'Month 2', topics: ['Structured interviews, workshops, and surveys', 'Document analysis and observation', 'Handling conflicting stakeholder priorities'] },
      { n: 3, title: 'BRD, FRD & User Stories', sessions: '5 Sessions', month: 'Month 3', topics: ['Writing Business Requirement Documents (BRD)', 'Functional Requirement Documents (FRD) & SRS', 'Writing epics, user stories, and acceptance criteria'] },
      { n: 4, title: 'Process Modelling with UML & BPMN', sessions: '5 Sessions', month: 'Month 4', topics: ['Use case, activity, and sequence diagrams (UML)', 'As-Is vs To-Be process mapping with BPMN', 'Identifying bottlenecks and automation gaps'] },
      { n: 5, title: 'Wireframing & Prototyping in Figma', sessions: '5 Sessions', month: 'Month 5', topics: ['Low-fidelity wireframes for stakeholder sign-off', 'Clickable screen flows in Figma', 'Translating requirements into UI specs'] },
      { n: 6, title: 'SQL & Data Validation for BAs', sessions: '5 Sessions', month: 'Month 6', topics: ['Writing SELECT, JOIN, and GROUP BY queries', 'Validating reports against source tables', 'Data dictionaries and KPI definitions'] },
      { n: 7, title: 'User Acceptance Testing (UAT) & Jira', sessions: '5 Sessions', month: 'Month 7', topics: ['Writing UAT test scenarios and sign-off criteria', 'Backlog grooming and sprint tracking in Jira', 'Defect triage and release readiness'] },
      { n: 8, title: 'AI Workflows for Business Analysts', sessions: '5 Sessions', month: 'Month 8', topics: ['Using AI tools to draft user stories and meeting summaries', 'Validating AI-generated specs against business rules', 'Rapid competitive and market synthesis'] },
      { n: 9, title: 'Capstone BA Portfolio & Mock Interviews', sessions: '5 Sessions', month: 'Month 9–10', topics: ['End-to-end BRD + BPMN + Figma capstone', 'Mock BA case-study interviews', 'Resume and LinkedIn positioning'] },
    ],
    tools: ['BRD / FRD', 'UML & BPMN', 'Figma', 'SQL', 'Jira', 'Excel', 'AI Documentation Tools'],
    included: [
      '45 live mentor-led sessions + recorded revision',
      'Real BRD, BPMN & Figma prototype assignments',
      'Capstone portfolio project with mentor review',
      'Mock BA interviews & placement assistance',
      'Yantrix Technologies completion certificate',
    ],
    projects: {
      capstone: [
        { title: 'End-to-End FinTech / SaaS Requirement Suite', desc: 'Deliver a complete BRD, FRD, BPMN workflow, and clickable Figma prototype for a new product module.', theme: 'flowchart' },
      ],
      mini: [
        { title: 'SQL Order & Billing Reconciliation', desc: 'Write validation queries to spot discrepancies between billing and order tables.', theme: 'dashboard' },
      ],
    },
    aiTrack: {
      eyebrow: 'AI INTEGRATION',
      title: 'Accelerate Analysis & Documentation with AI',
      cards: [
        { title: 'AI-Assisted Specs', desc: 'Speed up user story drafting, meeting synthesis, and edge-case discovery.' },
        { title: 'Real Deliverable Portfolio', desc: 'Graduate with tangible BRDs, process maps, and Figma prototypes to show recruiters.' },
        { title: 'Cross-Functional Fluency', desc: 'Bridge business stakeholders, designers, and engineers with SQL and Jira skills.' },
      ],
    },
    certification: {
      title: 'Yantrix Technology Certificate of Completion',
      points: [
        'Awarded upon completing all 9 modules, documentation labs, and the capstone project.',
        'Validates practical BA skills across requirements, modelling, prototyping, and SQL.',
      ],
    },
    placementSupport: sharedPlacementSupport,
    batches: [
      { name: 'Weekday & Weekend Batches', mode: 'Online & Classroom', schedule: 'Flexible timings', starts: 'Rolling monthly intake', seats: '~15 seats' },
    ],
    mentors: {
      title: 'Yantrix Technology Mentors',
      subtitle: 'Learn from practising Business Analysts and Product leads.',
      cards: [
        { initials: 'BA', name: 'Yantrix BA Mentors', role: 'Practising Business & Product Analysts' },
        { initials: 'CP', name: 'Yantrix Placement Mentors', role: 'Interview & Portfolio Coaches' },
      ],
    },
    reviews: null,
    faqs: [
      { category: 'General', q: 'Do I need to know heavy programming for Business Analyst with AI?', a: 'No heavy coding is required. You will learn practical SQL for data validation, alongside documentation, BPMN, and Figma.' },
      { category: 'Fees', q: 'What is the fee for the Business Analyst program?', a: 'Please call +91 88060 03000 or submit the enquiry form for current batch fees and instalment options.' },
      { category: 'Placement', q: 'What roles can I target after this program?', a: 'Junior Business Analyst, Business Systems Analyst, Product Analyst, or Functional Consultant roles. Placement assistance is provided; placement is not guaranteed.' },
    ],
    fee: { amount: null, note: 'Fee depends on batch and mode; instalment options are available. Enquire for details.' },
    related: ['data-analytics-with-ai', 'data-science-with-ai-ml', 'soft-skills-placement-preparation'],
  },

  'cybersecurity-with-ai': {
    slug: 'cybersecurity-with-ai',
    title: 'Cybersecurity with AI',
    category: 'Cybersecurity',
    icon: ShieldCheck,
    tagline: 'Go from networking and Linux fundamentals to ethical hacking and AI-assisted SOC workflows.',
    summary:
      'Hands-on cybersecurity training covering networking, Linux, web application security, cloud security, incident response, DevSecOps, and AI-assisted alert triage.',
    externalUrl: 'https://www.yantrixtechnology.com/courses/cybersecurity-with-ai',
    facts: {
      duration: '10–12 Months',
      level: 'Beginner to Advanced',
      mode: 'Online & Classroom',
      languages: 'Hindi · English · Marathi',
      location: 'Koregaon Park, Pune & Delhi',
      labsOrProjects: '50+ Hands-On Labs + Capstone',
      batchSize: '~15 Learners / Batch',
    },
    highlights: ['50+ Hands-On Labs', 'Kali Linux & Wireshark', 'Web & Cloud Security', 'AI SOC Workflows'],
    whatWeOffer: sharedWhatWeOffer,
    whoShouldAttend: sharedWhoShouldAttend,
    outcomes: [
      'Analyse network traffic, harden Linux systems, and run vulnerability assessments.',
      'Perform web application security testing and document remediation clearly.',
      'Apply AI-assisted workflows for SOC alert triage, log analysis, and incident summaries.',
    ],
    // VERIFY WITH YANTRIX: confirm exact 10-module sequence on yantrixtechnology.com/courses/cybersecurity-with-ai
    modules: [
      { n: 1, title: 'Networking & TCP/IP Foundations', sessions: '5 Sessions', month: 'Month 1', topics: ['OSI & TCP/IP models, ports, and protocols', 'Subnetting, DNS, HTTP/HTTPS, and TLS basics', 'Packet capture and inspection with Wireshark', 'Identifying anomalous network traffic'] },
      { n: 2, title: 'Linux Administration & Bash Scripting', sessions: '5 Sessions', month: 'Month 2', topics: ['Linux filesystem, permissions, and process control', 'Log locations, systemd, and service hardening', 'Bash scripting for security automation', 'SSH hardening and firewall rules'] },
      { n: 3, title: 'Reconnaissance & Vulnerability Scanning', sessions: '5 Sessions', month: 'Month 3', topics: ['Active and passive reconnaissance techniques', 'Port scanning and service enumeration with Nmap', 'Vulnerability assessment workflows and CVSS scoring', 'Writing clear findings reports'] },
      { n: 4, title: 'Web Application Security (OWASP)', sessions: '5 Sessions', month: 'Month 4', topics: ['HTTP request/response tampering in Burp Suite', 'SQL injection, XSS, CSRF, and broken access control', 'Authentication and session management flaws', 'Remediation patterns for developers'] },
      { n: 5, title: 'Ethical Hacking & Kali Linux Labs', sessions: '5 Sessions', month: 'Month 5', topics: ['Lab setup and safe penetration testing methodology', 'Exploitation fundamentals and privilege escalation', 'Password auditing and post-exploitation checks', 'Documenting reproduction steps responsibly'] },
      { n: 6, title: 'SOC Operations & SIEM Log Analysis', sessions: '5 Sessions', month: 'Month 6', topics: ['SOC tier workflows and alert lifecycle', 'Correlating firewall, endpoint, and auth logs', 'Detecting brute-force, lateral movement, and phishing', 'Escalation playbooks'] },
      { n: 7, title: 'Incident Response & Threat Hunting', sessions: '5 Sessions', month: 'Month 7', topics: ['Preparation, containment, eradication, and recovery', 'Triaging compromised hosts and indicators of compromise', 'Writing executive incident timelines'] },
      { n: 8, title: 'Cloud Security & DevSecOps Basics', sessions: '5 Sessions', month: 'Month 8', topics: ['IAM least-privilege principles in cloud environments', 'Securing containers, CI/CD pipelines, and secrets', 'SAST/DAST integration overview'] },
      { n: 9, title: 'Governance, Risk & Compliance (GRC)', sessions: '5 Sessions', month: 'Month 9', topics: ['ISO 27001, NIST, and GDPR/DPDP overview', 'Risk registers and security policy basics', 'Audit readiness and control mapping'] },
      { n: 10, title: 'AI-Assisted Security & Capstone Project', sessions: '5 Sessions', month: 'Month 10–12', topics: ['Building AI-assisted alert triage and log summarizers', 'Prompting safely without leaking sensitive telemetry', 'End-to-end security assessment & SOC capstone', 'Certification roadmap guidance (Security+, CEH, OSCP)'] },
    ],
    tools: ['Kali Linux', 'Wireshark', 'Nmap', 'Burp Suite', 'Bash', 'SIEM Concepts', 'AI Security Triage', 'OWASP'],
    included: [
      '10 modules, 50+ hands-on security labs',
      'Online & classroom training (Pune & Delhi)',
      'Hindi, English & Marathi instruction support',
      'End-to-end security capstone & mock interviews',
      'Yantrix Technologies completion certificate',
    ],
    projects: {
      capstone: [
        { title: 'Full-Scope Web & Network Audit Report', desc: 'Enumerate a lab environment, validate OWASP vulnerabilities, and deliver a prioritized remediation report.', theme: 'radar' },
        { title: 'AI-Assisted SOC Alert Triage Pipeline', desc: 'Parse security logs and generate structured incident summaries to speed up analyst triage.', theme: 'logs' },
      ],
      mini: [
        { title: 'Wireshark Packet Anomaly Investigation', desc: 'Inspect PCAP captures to isolate suspicious DNS requests, scans, and cleartext leaks.', theme: 'radar' },
      ],
    },
    aiTrack: {
      eyebrow: 'AI IN CYBERSECURITY',
      title: 'Defend Faster with AI-Assisted Security Workflows',
      cards: [
        { title: 'AI Alert Triage', desc: 'Summarise noisy SIEM logs and prioritise real threats faster.' },
        { title: '50+ Hands-On Labs', desc: 'Practise in controlled lab environments using Kali Linux, Nmap, and Wireshark.' },
        { title: 'Certification Roadmap Guidance', desc: 'Get structured guidance on preparing for Security+, CEH, and OSCP paths.' },
      ],
    },
    certification: {
      title: 'Yantrix Technology Certificate of Completion',
      points: [
        'Awarded after completing all modules, 50+ hands-on labs, assessments, and the capstone.',
        'Includes mentorship guidance on external certification roadmaps such as CompTIA Security+, CEH, and OSCP (not issued by Yantrix).',
      ],
    },
    placementSupport: sharedPlacementSupport,
    batches: [
      { name: 'Weekday Batch', mode: 'Online & Pune Classroom', schedule: 'Mon – Fri', starts: 'Monthly cohorts', seats: '~15 seats' },
      { name: 'Weekend Batch', mode: 'Online & Pune Classroom', schedule: 'Sat – Sun', starts: 'Monthly cohorts', seats: '~15 seats' },
    ],
    mentors: {
      title: 'Yantrix Technology Mentors',
      subtitle: 'Trained by working security practitioners and SOC analysts.',
      cards: [
        { initials: 'CS', name: 'Yantrix Cybersecurity Mentors', role: 'Practising Security & SOC Specialists' },
        { initials: 'CP', name: 'Yantrix Placement Mentors', role: 'Interview & Resume Coaches' },
      ],
    },
    reviews: null,
    faqs: [
      { category: 'General', q: 'Can beginners join Cybersecurity with AI?', a: 'Yes. The program starts with networking and Linux fundamentals before progressing to ethical hacking, SOC operations, and AI-assisted security.' },
      { category: 'Fees', q: 'What is the fee for Cybersecurity with AI?', a: 'The stated program fee is ₹1,20,000/-. Fee depends on batch and mode, and instalment options are available. Call +91 88060 03000 to confirm.' },
      { category: 'Mentors', q: 'Are external certifications like CEH or Security+ included?', a: 'Yantrix awards a Certificate of Completion upon finishing the program and provides roadmap guidance for Security+, CEH, and OSCP exams.' },
      { category: 'Placement', q: 'Does Yantrix guarantee a cybersecurity job?', a: 'Placement assistance includes resume, portfolio, mock interviews and job-search guidance. Yantrix Technology provides assistance and does not guarantee a job.' },
    ],
    fee: {
      amount: '₹1,20,000/-',
      note: 'Fee depends on batch and mode; instalment options are available. Contact admissions to confirm.',
    },
    related: ['full-stack-development-with-ai', 'embedded-systems-with-ai', 'data-science-with-ai-ml'],
  },

  'embedded-systems-with-ai': {
    slug: 'embedded-systems-with-ai',
    title: 'Embedded Systems with AI',
    category: 'Embedded Systems',
    icon: Cpu,
    tagline: 'Build circuits, firmware and IoT projects with AI running on the device.',
    summary:
      'Master Embedded C, microcontrollers (Arduino, ESP32), communication protocols, RTOS fundamentals, sensor interfacing, and TinyML / Edge AI deployment.',
    externalUrl: 'https://www.yantrixtechnology.com/courses/embedded-systems-with-ai',
    facts: {
      duration: '8–10 Months',
      level: 'Intermediate',
      mode: 'Online & Classroom',
      languages: 'Hindi · English · Marathi',
      location: 'Koregaon Park, Pune & Delhi',
      labsOrProjects: '9 Modules · 45 Sessions + Hardware Capstone',
      batchSize: '~15 Learners / Batch',
    },
    highlights: ['Embedded C', 'ESP32 & Arduino', 'RTOS & IoT', 'TinyML / Edge AI'],
    whatWeOffer: sharedWhatWeOffer,
    whoShouldAttend: sharedWhoShouldAttend,
    outcomes: [
      'Write reliable bare-metal Embedded C firmware for timers, interrupts, and peripherals.',
      'Interface sensors and wireless modules on Arduino and ESP32.',
      'Deploy lightweight TinyML / Edge AI models directly on microcontroller hardware.',
    ],
    // VERIFY WITH YANTRIX: confirm exact 9-module breakdown
    modules: [
      { n: 1, title: 'Digital Electronics & Embedded C Foundations', sessions: '5 Sessions', month: 'Month 1', topics: ['Pointers, bitwise operations, and memory layout in C', 'Voltages, pull-ups, schematics, and multimeter debugging', 'MCU architecture overview'] },
      { n: 2, title: 'GPIO, Timers & Interrupts', sessions: '5 Sessions', month: 'Month 2', topics: ['Digital I/O, PWM, and ADC/DAC conversion', 'Hardware timers and interrupt service routines', 'Debouncing and deterministic timing'] },
      { n: 3, title: 'Serial Communication Protocols', sessions: '5 Sessions', month: 'Month 3', topics: ['UART, I2C, and SPI protocol timing', 'Interfacing displays, IMUs, and environmental sensors', 'Logic-level debugging'] },
      { n: 4, title: 'Arduino & ESP32 Architecture', sessions: '5 Sessions', month: 'Month 4', topics: ['Dual-core ESP32 peripherals and power modes', 'Wi-Fi and BLE connectivity basics', 'Structured firmware project organization'] },
      { n: 5, title: 'IoT Telemetry & Cloud Integration', sessions: '5 Sessions', month: 'Month 5', topics: ['MQTT and HTTP telemetry from edge nodes', 'JSON payloads and local buffering', 'Building live sensor dashboards'] },
      { n: 6, title: 'RTOS Fundamentals', sessions: '5 Sessions', month: 'Month 6', topics: ['Tasks, scheduling, queues, and semaphores in FreeRTOS', 'Avoiding race conditions and deadlocks', 'Real-time multi-sensor pipelines'] },
      { n: 7, title: 'Hardware Debugging & PCB Basics', sessions: '5 Sessions', month: 'Month 7', topics: ['Troubleshooting noise, power drops, and bus locks', 'Reading component datasheets', 'Introductory PCB layout considerations'] },
      { n: 8, title: 'TinyML & Edge AI on Microcontrollers', sessions: '5 Sessions', month: 'Month 8', topics: ['Collecting and labelling sensor datasets', 'Quantizing models for constrained RAM/flash', 'Running on-device anomaly/gesture inference'] },
      { n: 9, title: 'Hardware Capstone & Interview Prep', sessions: '5 Sessions', month: 'Month 9–10', topics: ['End-to-end smart hardware prototype', 'Firmware code review and documentation', 'Embedded technical mock interviews'] },
    ],
    tools: ['Embedded C', 'Arduino', 'ESP32', 'FreeRTOS', 'UART / I2C / SPI', 'MQTT', 'TinyML', 'Git'],
    included: [
      '45 live sessions + practical bench guidance',
      'Firmware, IoT & Edge AI lab exercises',
      'Working hardware capstone project',
      'Resume & technical mock interview support',
      'Yantrix Technologies completion certificate',
    ],
    projects: {
      capstone: [
        { title: 'Edge AI Predictive Sensor Node', desc: 'Sample vibration/temperature data on ESP32 and run on-device TinyML anomaly detection.', theme: 'circuit' },
      ],
      mini: [
        { title: 'Multi-Sensor MQTT Telemetry Hub', desc: 'Stream calibrated environmental readings over Wi-Fi with local fail-safe logging.', theme: 'dashboard' },
      ],
    },
    aiTrack: {
      eyebrow: 'EDGE AI INTEGRATION',
      title: 'Bring Intelligence Directly to Embedded Hardware',
      cards: [
        { title: 'TinyML on Microcontrollers', desc: 'Optimize and run lightweight inference directly on ESP32-class boards.' },
        { title: 'Practical Bench Labs', desc: 'Debug real sensors, buses, and firmware rather than only reading theory.' },
        { title: 'Industry Firmware Stack', desc: 'Combine Embedded C, FreeRTOS, and IoT protocols demanded by hardware teams.' },
      ],
    },
    certification: {
      title: 'Yantrix Technology Certificate of Completion',
      points: [
        'Awarded upon completing all 9 modules, firmware labs, and the hardware capstone.',
        'Demonstrates hands-on capability in Embedded C, ESP32, RTOS, and Edge AI.',
      ],
    },
    placementSupport: sharedPlacementSupport,
    batches: [
      { name: 'Weekday & Weekend Batches', mode: 'Online & Classroom', schedule: 'Flexible timings', starts: 'Rolling monthly intake', seats: '~15 seats' },
    ],
    mentors: {
      title: 'Yantrix Technology Mentors',
      subtitle: 'Mentored by practising firmware and embedded systems engineers.',
      cards: [
        { initials: 'ES', name: 'Yantrix Embedded Mentors', role: 'Firmware & Edge AI Engineers' },
        { initials: 'CP', name: 'Yantrix Placement Mentors', role: 'Interview & Resume Coaches' },
      ],
    },
    reviews: null,
    faqs: [
      { category: 'General', q: 'What background is recommended for Embedded Systems with AI?', a: 'Basic familiarity with C programming or electronics is helpful, as this is an intermediate-level hardware and firmware program.' },
      { category: 'Fees', q: 'What is the program fee?', a: 'Please contact +91 88060 03000 or submit the enquiry form for current batch fees and hardware kit details.' },
      { category: 'Placement', q: 'What placement support is provided?', a: 'Resume reviews, firmware mock interviews, and job search guidance. Placement assistance is provided; placement is not guaranteed.' },
    ],
    fee: { amount: null, note: 'Fee depends on batch and mode; instalment options are available. Enquire for details.' },
    related: ['cybersecurity-with-ai', 'full-stack-development-with-ai', 'data-science-with-ai-ml'],
  },

  'full-stack-development-with-ai': {
    slug: 'full-stack-development-with-ai',
    title: 'Full Stack Development with AI',
    category: 'Full Stack',
    icon: Code2,
    tagline: 'Build and deploy React and Node.js applications with LLM-powered features.',
    summary:
      'Learn modern HTML/CSS, JavaScript, React, Node.js, relational & NoSQL databases, cloud deployment, and LLM/RAG integration through real-world projects.',
    externalUrl: 'https://www.yantrixtechnology.com/courses/full-stack-development-with-ai',
    facts: {
      duration: '8–10 Months',
      level: 'Beginner to Advanced',
      mode: 'Online & Classroom',
      languages: 'Hindi · English · Marathi',
      location: 'Koregaon Park, Pune & Delhi',
      labsOrProjects: '8 Modules · 40 Sessions + Capstone',
      batchSize: '~15 Learners / Batch',
    },
    highlights: ['React & Modern JS', 'Node.js & REST APIs', 'SQL & MongoDB', 'LLM / RAG Features'],
    whatWeOffer: sharedWhatWeOffer,
    whoShouldAttend: sharedWhoShouldAttend,
    outcomes: [
      'Build responsive, accessible web interfaces using modern JavaScript and React.',
      'Design and secure RESTful backend APIs with Node.js, SQL, and MongoDB.',
      'Integrate LLM/RAG capabilities and deploy full-stack applications to production.',
    ],
    // VERIFY WITH YANTRIX: confirm exact 8-module breakdown
    modules: [
      { n: 1, title: 'Web Foundations: HTML5, CSS3 & Git', sessions: '5 Sessions', month: 'Month 1', topics: ['Semantic HTML and accessible page structure', 'Flexbox, CSS Grid, and responsive design systems', 'Git branching, pull requests, and GitHub workflows'] },
      { n: 2, title: 'Modern JavaScript (ES6+) & DOM', sessions: '5 Sessions', month: 'Month 2', topics: ['Closures, promises, async/await, and fetch APIs', 'Array/object patterns and modular JS', 'Interactive DOM state and browser storage'] },
      { n: 3, title: 'Frontend Engineering with React', sessions: '5 Sessions', month: 'Month 3', topics: ['Component composition, props, and state', 'React Hooks (useState, useEffect, custom hooks)', 'Client-side routing and form validation'] },
      { n: 4, title: 'Advanced React & UI Architecture', sessions: '5 Sessions', month: 'Month 4', topics: ['Context & scalable state patterns', 'Performance optimization and error boundaries', 'Consuming paginated and authenticated APIs'] },
      { n: 5, title: 'Backend APIs with Node.js & Express', sessions: '5 Sessions', month: 'Month 5', topics: ['REST API design, routing, and middleware', 'JWT authentication and password hashing', 'Input validation and structured error handling'] },
      { n: 6, title: 'Databases: SQL & MongoDB', sessions: '5 Sessions', month: 'Month 6', topics: ['Schema design, relations, and indexing', 'CRUD operations and aggregation pipelines', 'Connecting ORMs/drivers safely to Node.js'] },
      { n: 7, title: 'LLM & RAG Integration for Web Apps', sessions: '5 Sessions', month: 'Month 7', topics: ['Calling LLM APIs from Node.js backends', 'Building semantic search and RAG chat features', 'Streaming responses and rate-limiting'] },
      { n: 8, title: 'Testing, Deployment & Capstone', sessions: '5 Sessions', month: 'Month 8–10', topics: ['Environment configs, builds, and cloud hosting', 'End-to-end full-stack capstone with AI feature', 'Live code reviews and DSA/system mock interviews'] },
    ],
    tools: ['HTML5 & CSS3', 'JavaScript', 'React', 'Node.js', 'Express', 'SQL', 'MongoDB', 'Git & GitHub', 'LLM APIs'],
    included: [
      '40 live coding sessions + recorded revision',
      'Weekly code reviews and 1-on-1 doubt solving',
      'Deployed full-stack + AI capstone project',
      'GitHub portfolio, resume & mock interviews',
      'Yantrix Technologies completion certificate',
    ],
    projects: {
      capstone: [
        { title: 'AI-Enhanced SaaS Workspace App', desc: 'Full-stack React + Node.js application with authentication, database persistence, and an LLM-powered assistant.', theme: 'code' },
      ],
      mini: [
        { title: 'Responsive Analytics Portal in React', desc: 'Multi-view frontend with client-side filtering, accessible tabs, and REST API integration.', theme: 'dashboard' },
      ],
    },
    aiTrack: {
      eyebrow: 'AI INTEGRATION',
      title: 'Build Modern Web Apps Powered by LLMs',
      cards: [
        { title: 'LLM & RAG Features', desc: 'Learn how to wire AI search, summaries, and assistants cleanly into Node.js & React.' },
        { title: 'Production Git Workflows', desc: 'Ship clean commits, pull requests, and deployed live URLs recruiters can test.' },
        { title: 'End-to-End Ownership', desc: 'Own the database schema, REST API, frontend UI, and cloud deployment.' },
      ],
    },
    certification: {
      title: 'Yantrix Technology Certificate of Completion',
      points: [
        'Awarded upon completing all 8 modules, coding assignments, and the deployed capstone.',
        'Validates full-stack engineering skills across React, Node.js, databases, and AI integration.',
      ],
    },
    placementSupport: sharedPlacementSupport,
    batches: [
      { name: 'Weekday & Weekend Batches', mode: 'Online & Classroom', schedule: 'Flexible timings', starts: 'Rolling monthly intake', seats: '~15 seats' },
    ],
    mentors: {
      title: 'Yantrix Technology Mentors',
      subtitle: 'Learn from working Full Stack engineers who review your code.',
      cards: [
        { initials: 'FS', name: 'Yantrix Full Stack Mentors', role: 'Practising React & Node.js Engineers' },
        { initials: 'CP', name: 'Yantrix Placement Mentors', role: 'Mock Interview & Resume Coaches' },
      ],
    },
    reviews: null,
    faqs: [
      { category: 'General', q: 'Do I need prior web development experience?', a: 'No. We start from HTML, CSS, and JavaScript fundamentals before moving into React, Node.js, databases, and AI features.' },
      { category: 'Fees', q: 'What are the fees for Full Stack Development with AI?', a: 'Please call +91 88060 03000 or submit the enquiry form for current batch fees and instalment options.' },
      { category: 'Placement', q: 'Will I build a GitHub portfolio?', a: 'Yes, all assignments and your deployed capstone are structured on GitHub for recruiters to review. Placement assistance is provided; placement is not guaranteed.' },
    ],
    fee: { amount: null, note: 'Fee depends on batch and mode; instalment options are available. Enquire for details.' },
    related: ['data-science-with-ai-ml', 'cybersecurity-with-ai', 'soft-skills-placement-preparation'],
  },

  'soft-skills-placement-preparation': {
    slug: 'soft-skills-placement-preparation',
    title: 'Soft Skills & Placement Preparation',
    category: 'Career Prep',
    icon: MessagesSquare,
    tagline: 'Sharpen your communication, resume, aptitude, and interview performance in 3 months.',
    summary:
      'A focused 3-month career acceleration program built for freshers and job seekers to turn technical knowledge into confident interview performance.',
    externalUrl: 'https://www.yantrixtechnology.com/courses/soft-skills-placement-preparation',
    facts: {
      duration: '3 Months',
      level: 'All Levels',
      mode: 'Online & Classroom',
      languages: 'Hindi · English · Marathi',
      location: 'Koregaon Park, Pune & Delhi',
      labsOrProjects: '9 Modules · 45 Sessions',
      batchSize: '~15 Learners / Batch',
    },
    highlights: ['Resume & LinkedIn', 'Mock Interviews', 'Aptitude Drills', 'Communication'],
    whatWeOffer: sharedWhatWeOffer,
    whoShouldAttend: sharedWhoShouldAttend,
    outcomes: [
      'Speak clearly and structuredly in technical, HR, and group discussion rounds.',
      'Build an ATS-friendly resume, LinkedIn profile, and project pitch.',
      'Practise aptitude tests and recorded mock interviews with actionable feedback.',
    ],
    // VERIFY WITH YANTRIX: confirm exact 9-module breakdown
    modules: [
      { n: 1, title: 'Workplace Communication & Confidence', sessions: '5 Sessions', month: 'Month 1', topics: ['Structured speaking and active listening', 'Overcoming interview hesitation', 'Professional email and meeting etiquette'] },
      { n: 2, title: 'Group Discussions & Presentation Skills', sessions: '5 Sessions', month: 'Month 1', topics: ['Structuring arguments in group discussions', 'Presenting technical projects clearly', 'Body language and vocal clarity'] },
      { n: 3, title: 'ATS Resume & Cover Letter Workshop', sessions: '5 Sessions', month: 'Month 1', topics: ['Line-by-line resume rewriting', 'Highlighting projects and measurable outcomes', 'Tailoring resumes to job descriptions'] },
      { n: 4, title: 'LinkedIn & Portfolio Positioning', sessions: '5 Sessions', month: 'Month 2', topics: ['Optimizing LinkedIn headlines, about, and projects', 'Structuring GitHub / portfolio READMEs', 'Networking and outreach etiquette'] },
      { n: 5, title: 'Quantitative & Logical Aptitude', sessions: '5 Sessions', month: 'Month 2', topics: ['Speed math, percentages, ratios, and probability', 'Logical reasoning and data interpretation', 'Timed screening-test strategies'] },
      { n: 6, title: 'Technical Story & Project Pitching', sessions: '5 Sessions', month: 'Month 2', topics: ['Explaining architecture and trade-offs simply', 'Handling "walk me through your project" questions', 'Debugging thought process out loud'] },
      { n: 7, title: 'HR & Behavioural Interview Mastery', sessions: '5 Sessions', month: 'Month 3', topics: ['STAR method for behavioural questions', 'Handling career gaps, switches, and strengths/weaknesses', 'Salary negotiation basics'] },
      { n: 8, title: 'Recorded Mock Interview Sprints', sessions: '5 Sessions', month: 'Month 3', topics: ['1-on-1 recorded HR & technical mocks', 'Detailed scorecard review and re-takes', 'Eliminating filler words and vague answers'] },
      { n: 9, title: 'Job Search Execution & Assessment', sessions: '5 Sessions', month: 'Month 3', topics: ['Weekly application tracking and referral prep', 'Final readiness evaluation', 'Ongoing placement cell check-ins'] },
    ],
    tools: ['ATS Resume Tools', 'LinkedIn', 'Aptitude Question Banks', 'Recorded Mock Interviews', 'STAR Framework'],
    included: [
      '45 live interactive coaching sessions',
      'Line-by-line resume & LinkedIn review',
      'Weekly recorded mock interviews',
      'Aptitude & GD practice drills',
      'Yantrix Technologies completion certificate',
    ],
    projects: {
      capstone: [
        { title: 'Complete Job-Readiness Portfolio & Final Mock Panel', desc: 'Deliver an audited resume, LinkedIn profile, project pitch deck, and pass a final panel mock interview.', theme: 'flowchart' },
      ],
      mini: [
        { title: 'Timed Aptitude & GD Sprint', desc: 'Complete simulated screening tests and moderated group discussions with mentor scorecards.', theme: 'dashboard' },
      ],
    },
    aiTrack: null,
    certification: {
      title: 'Yantrix Technology Certificate of Completion',
      points: [
        'Awarded upon completing all 9 modules, mock interview sprints, and final readiness review.',
      ],
    },
    placementSupport: sharedPlacementSupport,
    batches: [
      { name: 'Monthly Cohorts', mode: 'Online & Pune Classroom', schedule: 'Weekday & Weekend options', starts: 'New cohort every month', seats: '~15 seats' },
    ],
    mentors: {
      title: 'Yantrix Technology Mentors',
      subtitle: 'Coached by dedicated communication and interview preparation specialists.',
      cards: [
        { initials: 'CP', name: 'Yantrix Placement & Soft Skills Coaches', role: 'Communication, Aptitude & Interview Mentors' },
      ],
    },
    reviews: null,
    faqs: [
      { category: 'General', q: 'Who is this 3-month program designed for?', a: 'Freshers, final-year students, and job seekers who have technical knowledge but want structured help with communication, resumes, aptitude, and interviews.' },
      { category: 'Fees', q: 'What is the fee for Soft Skills & Placement Preparation?', a: 'The stated fee is ₹40,000/- (3 months, online and offline in Pune). Call +91 88060 03000 to confirm current batch timings.' },
      { category: 'Placement', q: 'Does completing this program guarantee a job?', a: 'Placement assistance includes resume, portfolio, mock interviews and job-search guidance. Yantrix Technology provides assistance and does not guarantee a job.' },
    ],
    fee: {
      amount: '₹40,000/-',
      note: '3 months duration, online & offline in Pune. Monthly cohorts with weekend options available.',
    },
    related: ['data-analytics-with-ai', 'business-analyst-with-ai', 'full-stack-development-with-ai'],
  },
};

export const courseList = Object.values(courseDetails);
