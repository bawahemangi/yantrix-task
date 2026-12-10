import { useEffect, useState } from 'react';
import AnnouncementBar from '../components/AnnouncementBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import QuickPickCards from '../components/QuickPickCards';
import StatsSection from '../components/StatsSection';
import PartnersStrip from '../components/PartnersStrip';
import TrendingSkills from '../components/TrendingSkills';
import CourseFinder from '../components/CourseFinder';
import FeaturedPrograms from '../components/FeaturedPrograms';
import WhyYantrix from '../components/WhyYantrix';
import LearningMethodology from '../components/LearningMethodology';
import LearnByDoing from '../components/LearnByDoing';
import Mentors from '../components/Mentors';
import PlacementSupport from '../components/PlacementSupport';
import SuccessStories from '../components/SuccessStories';
import StatsBand from '../components/StatsBand';
import AboutCentres from '../components/AboutCentres';
import CorporateAndResources from '../components/CorporateAndResources';
import FaqSection from '../components/FaqSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import FloatingActions from '../components/FloatingActions';
import Reveal from '../components/ui/Reveal';
import Modal from '../components/ui/Modal';
import CourseEnquiryForm from '../components/CourseEnquiryForm';
import WaveDivider from '../components/graphics/WaveDivider';

export default function HomePage() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    document.title = 'Yantrix Technologies | Practical IT Training for Real Careers';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Career programs in Data Science, Data Analytics, Business Analysis, Cybersecurity, Embedded Systems, and Full Stack Development with AI, live projects, and placement assistance.'
      );
    }
  }, []);

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main id="main-content">
        <Hero onBookDemo={() => setDemoOpen(true)} />
        <QuickPickCards />
        <StatsSection />
        <Reveal><PartnersStrip /></Reveal>
        <WaveDivider to="tint" />
        <Reveal><TrendingSkills /></Reveal>
        <CourseFinder />
        <Reveal><FeaturedPrograms /></Reveal>
        <WaveDivider to="white" />
        <Reveal><WhyYantrix /></Reveal>
        <WaveDivider to="soft" />
        <Reveal><LearningMethodology /></Reveal>
        <Reveal><LearnByDoing /></Reveal>
        <Reveal><PlacementSupport /></Reveal>
        <Mentors />
        <Reveal><SuccessStories /></Reveal>
        <Reveal><StatsBand /></Reveal>
        <Reveal><AboutCentres /></Reveal>
        <Reveal><CorporateAndResources /></Reveal>
        <Reveal><FaqSection /></Reveal>
        <Reveal><ContactSection /></Reveal>
      </main>
      <Footer />
      <FloatingActions />

      <Modal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        title="Book a Free Demo Class"
      >
        <CourseEnquiryForm
          courseTitle="Yantrix Career Program"
          submitLabel="Book Free Demo"
        />
      </Modal>
    </>
  );
}
