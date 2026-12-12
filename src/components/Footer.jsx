import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { courses } from '../data/courses';
import { siteConfig } from '../data/siteConfig';
import logoDark from '../assets/logo-dark.png';
import { GridBackground } from './graphics/Graphics';

export default function Footer() {
  return (
    <footer className="footer">
      <GridBackground />
      <div className="container footer__in">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img src={logoDark} alt="Yantrix Technologies" height="42" />
            </Link>
            <p className="footer__tagline">
              Practical IT training in Data, Cybersecurity, Embedded Systems, and Full Stack Development—built around live projects and 1-on-1 mentorship.
            </p>
            <div className="footer__social" aria-label="Social links">
              {/* VERIFY WITH YANTRIX: confirm official social profile URLs */}
              <a href={siteConfig.site} target="_blank" rel="noreferrer noopener" aria-label="Yantrix Website">Web</a>
              <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer noopener" aria-label="Yantrix WhatsApp">WA</a>
              <a href={`mailto:${siteConfig.email}`} aria-label="Email Yantrix">Mail</a>
            </div>
          </div>

          <div>
            <h3>Career Programs</h3>
            <ul>
              {courses.map((c) => (
                <li key={c.id}>
                  <Link to={c.route}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Learn &amp; Placement</h3>
            <ul>
              <li><Link to="/#course-finder">Course Finder Quiz</Link></li>
              <li><Link to="/#featured-programs">Featured Programs</Link></li>
              <li><Link to="/#methodology">Learning Methodology</Link></li>
              <li><Link to="/#learn-by-doing">Learn by Doing</Link></li>
              <li><Link to="/#placement">Placement Assistance</Link></li>
              <li><Link to="/#success-stories">Learner Stories</Link></li>
            </ul>
          </div>

          <div>
            <h3>Company &amp; Support</h3>
            <ul>
              <li><Link to="/#about">About Yantrix</Link></li>
              <li><Link to="/#mentors">Our mentors</Link></li>
              <li><Link to="/#gallery">Yantrix in Action</Link></li>
              <li><Link to="/#mous">Academic MoUs</Link></li>
              <li><Link to="/#centres">Pune &amp; Delhi Centres</Link></li>
              <li><a href={`${siteConfig.site}/webinars`} target="_blank" rel="noreferrer noopener">Webinars</a></li>
              <li><a href={`${siteConfig.site}/career`} target="_blank" rel="noreferrer noopener">Careers</a></li>
              <li><Link to="/#faq">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h3>Contact</h3>
            <ul className="footer__contact">
              <li>
                <Phone size={15} aria-hidden="true" />
                <a href={siteConfig.tel}>{siteConfig.phoneLabel}</a>
              </li>
              <li>
                <Mail size={15} aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>Koregaon Park, Pune &amp; Laxmi Nagar, Delhi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="footer__disclaimer">{siteConfig.placementDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
