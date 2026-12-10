import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { GridBackground } from '../components/graphics/Graphics';

export default function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main className="not-found">
        <GridBackground />
        <div className="container not-found__in">
          <span className="not-found__icon"><SearchX size={40} aria-hidden="true" /></span>
          <h1>Page not found</h1>
          <p>The course or page you are looking for does not exist or may have moved.</p>
          <div className="not-found__cta">
            <Link className="btn btn--primary btn--lg" to="/">
              <ArrowLeft size={18} aria-hidden="true" /> Back to Home
            </Link>
            <Link className="btn btn--outline-light btn--lg" to="/courses/data-science-with-ai-ml">
              Explore Data Science with AI
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
