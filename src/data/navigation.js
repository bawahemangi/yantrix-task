import {
  Monitor,
  Building2,
  Video,
  Layers,
  MessageCircleQuestion,
  FileText,
  Mic,
  Users,
  Compass,
  Info,
  Briefcase,
  Phone,
  MapPin,
} from 'lucide-react';
import { courses } from './courses';
import { siteConfig } from './siteConfig';

const s = siteConfig.site;

export const navItems = [
  {
    id: 'programs',
    label: 'Career Programs',
    menu: {
      layout: 'two',
      items: courses.map((c) => ({
        title: c.title,
        desc: `${c.duration} · Online & classroom`,
        icon: c.icon,
        href: c.route,
        external: false,
        badge: c.badge,
      })),
      footer: {
        text: 'Still confused?',
        link: 'Request a callback',
        href: '#contact',
        cta: { label: 'Find my course', href: '#course-finder' },
      },
    },
  },
  { id: 'courses', label: 'Courses', href: '#courses' },
  {
    id: 'learn',
    label: 'Learn',
    menu: {
      layout: 'one',
      items: [
        { title: 'Online batches', desc: 'Live classes you can join from anywhere', icon: Monitor, href: '#methodology' },
        { title: 'Classroom batches', desc: 'Train at our centres in Pune and Delhi', icon: Building2, href: '#centres' },
        { title: 'Free demo class', desc: 'Try a session before you enrol', icon: Video, href: '#contact' },
        { title: 'Learn by doing', desc: 'Build real projects you can show employers', icon: Layers, href: '#learn-by-doing' },
        { title: '1-on-1 doubt solving', desc: 'Direct help from working mentors', icon: MessageCircleQuestion, href: '#why-yantrix' },
      ],
      footer: {
        text: 'Need guidance?',
        link: 'Request a callback',
        href: '#contact',
        cta: { label: 'Book free demo', href: siteConfig.whatsapp, external: true },
      },
    },
  },
  {
    id: 'placement',
    label: 'Placement',
    menu: {
      layout: 'one',
      items: [
        { title: 'Resume & profile building', desc: 'Present your skills clearly', icon: FileText, href: '#placement' },
        { title: 'Interview preparation', desc: 'Practise the questions that matter', icon: Mic, href: '#placement' },
        { title: 'Mock interviews', desc: 'Get feedback before the real one', icon: Users, href: '#placement' },
        { title: 'Job search guidance', desc: 'Find and apply to the right roles', icon: Compass, href: '#placement' },
      ],
    },
  },
  {
    id: 'company',
    label: 'Company',
    menu: {
      layout: 'one',
      items: [
        { title: 'About Yantrix', desc: 'Who we are and how we teach', icon: Info, href: '#about' },
        { title: 'Our mentors', desc: 'Practitioners who teach every day', icon: Users, href: '#mentors' },
        { title: 'Yantrix in Action', desc: 'Workshops & student sessions', icon: Layers, href: '#gallery' },
        { title: 'Academic MoUs', desc: 'Partner institutions in Pune', icon: Building2, href: '#mous' },
        { title: 'Webinars & resources', desc: 'Free sessions and recordings', icon: Video, href: `${s}/webinars`, external: true },
        { title: 'Careers', desc: 'Work with the Yantrix team', icon: Briefcase, href: `${s}/career`, external: true },
        { title: 'Our centres', desc: 'Koregaon Park, Pune and Laxmi Nagar, Delhi', icon: MapPin, href: '#centres' },
        { title: 'Contact us', desc: siteConfig.phoneLabel, icon: Phone, href: '#contact' },
      ],
    },
  },
];
