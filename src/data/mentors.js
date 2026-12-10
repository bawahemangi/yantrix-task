// VERIFY WITH YANTRIX: All mentor facts come from yantrixtechnology.com and supplied screenshots.
// Mentors with an empty `name` are hidden from the UI until confirmed on the live site.
// Photos should be placed at src/assets/mentors/<slug>.jpg; until supplied, initials avatars are rendered.

export const specialisations = [
  'All mentors',
  'Soft Skills',
  'Cyber Security',
  'Data Science',
  'Full Stack',
  'Embedded Systems',
];

export const mentors = [
  {
    slug: 'mohit-pathak',
    name: 'Mohit Pathak',
    role: 'Soft Skills Trainer',
    spec: 'Soft Skills',
    years: '4+',
    blurb: 'Builds communication and interview confidence for technical rounds.',
    skills: ['Communication', 'Interview preparation', 'Group discussion', 'Presentation skills'],
    industry: ['EdTech', 'Training'],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: name hidden in screenshot; confirm name, skills & industry from live site
    slug: 'cyber-security-trainer',
    name: '',
    role: 'Cyber Security Trainer',
    spec: 'Cyber Security',
    years: '3+',
    blurb: '',
    skills: [],
    industry: [],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: name hidden in screenshot; confirm name, skills & industry from live site
    slug: 'data-science-trainer-lead',
    name: '',
    role: 'Data Science Trainer',
    spec: 'Data Science',
    years: '3+',
    blurb: '',
    skills: [],
    industry: [],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: confirm full name, skills & industry tags
    slug: 'mohit-urkunde',
    name: 'Mohit Urkunde',
    role: 'Full Stack Trainer',
    spec: 'Full Stack',
    years: '2.5+',
    blurb: 'Full-stack projects and DSA side by side, ready for interviews.',
    skills: [],
    industry: [],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: confirm skills & industry tags
    slug: 'sachin-jha',
    name: 'Sachin Jha',
    role: 'Embedded System Trainer',
    spec: 'Embedded Systems',
    years: '2.5+',
    blurb: 'Embedded C and microcontrollers, with bench sessions on real boards.',
    skills: [],
    industry: [],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: confirm skills & industry tags
    slug: 'mahendra-rajendra-jadhav',
    name: 'Mahendra Rajendra Jadhav',
    role: 'Data Science Trainer',
    spec: 'Data Science',
    years: '2+',
    blurb: 'SQL, dashboards and explaining findings in plain language.',
    skills: [],
    industry: [],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: confirm skills & industry tags
    slug: 'hariom-soni',
    name: 'Hariom Soni',
    role: 'Data Science Trainer',
    spec: 'Data Science',
    years: '2.5+',
    blurb: 'Guides beginners to their first models, with weekly code reviews.',
    skills: [],
    industry: [],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: confirm skills & industry tags
    slug: 'trishita-paul',
    name: 'Trishita Paul',
    role: 'Data Science Trainer',
    spec: 'Data Science',
    years: '2+',
    blurb: 'From cleaning messy data to presenting results a business can act on.',
    skills: [],
    industry: [],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: live site role line shows company name ("Fourecia Emission Control Technologies"); normalized to "Full Stack Trainer"
    slug: 'dharmendra-mandal',
    name: 'Dharmendra Mandal',
    role: 'Full Stack Trainer',
    spec: 'Full Stack',
    years: '2.5+',
    blurb: 'Brings code review, version control and shipping habits into class.',
    skills: [],
    industry: [],
    photo: null,
  },
  {
    // VERIFY WITH YANTRIX: confirm skills & industry tags
    slug: 'mohd-tarique-ishtiyaque-ansari',
    name: 'Mohd Tarique Ishtiyaque Ansari',
    role: 'Data Science Trainer',
    spec: 'Data Science',
    years: '2+',
    blurb: 'Every session ends with a small task, reviewed the next day.',
    skills: [],
    industry: [],
    photo: null,
  },
];

const courseToSpecMap = {
  cy: 'Cyber Security',
  'cybersecurity-with-ai': 'Cyber Security',
  ds: 'Data Science',
  'data-science-with-ai-ml': 'Data Science',
  da: 'Data Science',
  'data-analytics-with-ai': 'Data Science',
  ba: 'Data Science',
  'business-analyst-with-ai': 'Data Science',
  fs: 'Full Stack',
  'full-stack-development-with-ai': 'Full Stack',
  es: 'Embedded Systems',
  'embedded-systems-with-ai': 'Embedded Systems',
  sp: 'Soft Skills',
  'soft-skills-placement-preparation': 'Soft Skills',
};

export function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export function mentorsFor(courseId) {
  const spec = courseToSpecMap[courseId];
  const named = mentors.filter((m) => Boolean(m.name && m.name.trim()));
  if (!spec) return named;
  return named.filter((m) => m.spec === spec);
}
