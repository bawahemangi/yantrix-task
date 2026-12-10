import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PartnersStrip from './components/PartnersStrip';
import TrendingSkills from './components/TrendingSkills';

export default function App() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <PartnersStrip />
        <TrendingSkills />
      </main>
    </>
  );
}
