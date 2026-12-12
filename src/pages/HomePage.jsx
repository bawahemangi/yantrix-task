import { useEffect, useState } from 'react';
import AnnouncementBar from '../components/AnnouncementBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PlacedMarquee from '../components/PlacedMarquee';
import StatsSection from '../components/StatsSection';
import TrendingSkills from '../components/TrendingSkills';
import CourseFinder from '../components/CourseFinder';
import FeaturedPrograms from '../components/FeaturedPrograms';
import WhyYantrix from '../components/WhyYantrix';
import LearningEnvironment from '../components/LearningEnvironment';
import LearningMethodology from '../components/LearningMethodology';
import LearnByDoing from '../components/LearnByDoing';
import Mentors from '../components/Mentors';
import ActionGallery from '../components/ActionGallery';
import MouSection from '../components/MouSection';
import PlacementSupport from '../components/PlacementSupport';
import SuccessStories from '../components/SuccessStories';
import AboutCentres from '../components/AboutCentres';
import CorporateAndResources from '../components/CorporateAndResources';
import FaqSection from '../components/FaqSection';
import ContactSection from '../components/ContactSection';
import FinalCtaBand from '../components/FinalCtaBand';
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
        <PlacedMarquee />
        <WaveDivider to="tint" />
        <Reveal><TrendingSkills /></Reveal>
        <CourseFinder />
        <Reveal><FeaturedPrograms /></Reveal>
        <WaveDivider to="white" />
        <StatsSection />
        <Reveal><WhyYantrix /></Reveal>
        <WaveDivider to="soft" />
        <Reveal><LearningEnvironment /></Reveal>
        <Reveal><LearningMethodology /></Reveal>
        <Reveal><LearnByDoing /></Reveal>
        <Reveal><PlacementSupport /></Reveal>
        <Mentors />
        <ActionGallery />
        <MouSection />
        <Reveal><SuccessStories /></Reveal>
        <Reveal><AboutCentres /></Reveal>
        <Reveal><CorporateAndResources /></Reveal>
        <Reveal><FaqSection /></Reveal>
        <Reveal><ContactSection /></Reveal>
        <FinalCtaBand />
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
