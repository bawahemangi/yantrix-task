// Facts below come from yantrixtechnology.com. Items marked VERIFY WITH YANTRIX need confirmation from the institute.
const phone = '918806003000';

export const siteConfig = {
  name: 'Yantrix Technologies',
  founded: 2024,
  phoneLabel: '+91 88060 03000',
  tel: `tel:+${phone}`,
  email: 'support@yantrixtechnology.com',
  whatsapp: `https://wa.me/${phone}?text=${encodeURIComponent('Hi Yantrix, I would like to book a free demo class.')}`,
  site: 'https://www.yantrixtechnology.com',
  placementDisclaimer: 'Placement assistance is provided; placement is not guaranteed.',

  announcements: [
    'New online & classroom batches starting soon. Limited seats per batch.',
    'Free career counselling and a demo class with every new enquiry.',
    'Small batch sizes for 1-on-1 mentorship and live project feedback.',
  ],

  // Verified MoU partners from yantrixtechnology.com
  mous: [
    "JSPM's Rajarshi Shahu College of Engineering (Polytechnic), Tathawade",
    "PDEA's College of Engineering, Hadapsar",
    "JSPM's Jaywant Institute of Management Studies (JIMS)",
  ],

  // Confirmed facts only (no fabricated student counts or placement percentages)
  stats: [
    { id: 'founded', value: 2024, suffix: '', label: 'Founded', isYear: true },
    { id: 'courses', value: 7, suffix: '', label: 'Career Courses' },
    { id: 'centres', value: 2, suffix: '', label: 'Training Centres' },
    { id: 'mous', value: 3, suffix: '', label: 'Academic MoUs' },
  ],

  centres: [
    {
      id: 'pune',
      city: 'Pune (Headquarters)',
      area: 'Koregaon Park',
      address: 'Office No. B10, Ashiyana Park, behind Voyage Cafe, Liberty Phase 2, Ragvilas Society, Koregaon Park, Pune, Maharashtra 411001',
      hours: 'Tue – Sun: 10:30 AM – 8:30 PM (Closed Mondays)',
      phone: '+91 88060 03000',
      mapUrl: 'https://maps.google.com/?q=Ashiyana+Park+Koregaon+Park+Pune+411001',
    },
    {
      id: 'delhi',
      city: 'Delhi Centre',
      area: 'Laxmi Nagar',
      address: 'Laxmi Nagar Commercial Complex, Swasthya Vihar, Delhi',
      // VERIFY WITH YANTRIX: confirm exact suite/floor number and Delhi centre operating hours
      hours: 'Tue – Sun: 10:30 AM – 8:30 PM (Confirm hours on call)',
      phone: '+91 88060 03000',
      mapUrl: 'https://maps.google.com/?q=Laxmi+Nagar+Commercial+Complex+Swasthya+Vihar+Delhi',
    },
  ],

  resources: [
    {
      id: 'webinars',
      title: 'Live Webinars & Workshops',
      desc: 'Join free technical sessions and career Q&As hosted by Yantrix mentors.',
      cta: 'Explore Webinars',
      href: 'https://www.yantrixtechnology.com/webinars',
    },
    {
      id: 'about',
      title: 'About Yantrix Technologies',
      desc: 'Learn how we bridge classroom fundamentals with real-world engineering workflows.',
      cta: 'Read Our Story',
      href: 'https://www.yantrixtechnology.com/about',
    },
    {
      id: 'careers',
      title: 'Careers at Yantrix',
      desc: 'Interested in mentoring or joining our academic & placement team?',
      cta: 'View Openings',
      href: 'https://www.yantrixtechnology.com/career',
    },
  ],
};
