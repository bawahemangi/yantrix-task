import { Monitor, Building2, Video, Layers, MessageCircleQuestion, FileText, Mic, Users, Compass, Info, Briefcase, Phone, MapPin } from 'lucide-react';
import { courses } from './courses';
import { siteConfig } from './siteConfig';

const s = siteConfig.site;
export const navItems = [
  { id: 'programs', label: 'Career Programs', menu: {
    layout: 'two',
    items: courses.map((c) => ({ title: c.title, desc: `${c.duration}, online and classroom`, icon: c.icon, href: c.url, external: true })),
    footer: { text: 'Still confused?', link: 'Request a callback', href: siteConfig.whatsapp, cta: { label: 'Explore all programs', href: '#courses' } },
  } },
  { id: 'courses', label: 'Courses', href: '#courses' },
  { id: 'learn', label: 'Learn', menu: { layout: 'one', items: [
    { title: 'Online batches', desc: 'Live classes you can join from anywhere', icon: Monitor, href: '#courses' },
    { title: 'Classroom batches', desc: 'Train at our centres in Pune and Delhi', icon: Building2, href: '#courses' },
    { title: 'Free demo class', desc: 'Try a session before you enrol', icon: Video, href: siteConfig.whatsapp, external: true },
    { title: 'Live projects', desc: 'Build work you can show employers', icon: Layers, href: '#courses' },
    { title: 'Doubt solving', desc: 'One-on-one help from mentors', icon: MessageCircleQuestion, href: '#courses' },
  ] } },
  { id: 'placement', label: 'Placement', menu: { layout: 'one', items: [
    { title: 'Resume and profile building', desc: 'Present your skills clearly', icon: FileText, href: '#placement' },
    { title: 'Interview preparation', desc: 'Practise the questions that matter', icon: Mic, href: '#placement' },
    { title: 'Mock interviews', desc: 'Get feedback before the real one', icon: Users, href: '#placement' },
    { title: 'Job search guidance', desc: 'Find and apply to the right roles', icon: Compass, href: '#placement' },
  ] } },
  { id: 'company', label: 'Company', menu: { layout: 'one', items: [
    { title: 'About Yantrix', desc: 'Who we are and how we teach', icon: Info, href: `${s}/about`, external: true },
    { title: 'Webinars', desc: 'Free sessions and recordings', icon: Video, href: `${s}/webinars`, external: true },
    { title: 'Careers', desc: 'Work with the Yantrix team', icon: Briefcase, href: `${s}/career`, external: true },
    { title: 'Our centres', desc: 'Koregaon Park, Pune and Laxmi Nagar, Delhi', icon: MapPin, href: '#centres' },
    { title: 'Contact us', desc: siteConfig.phoneLabel, icon: Phone, href: siteConfig.tel },
  ] } },
];
