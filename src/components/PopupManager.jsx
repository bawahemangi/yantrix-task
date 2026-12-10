import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Briefcase, GraduationCap, MessageCircle, Users, Zap } from 'lucide-react';
import { popupConfig } from '../data/popupConfig';
import { courseDetails } from '../data/courseDetails';
import { siteConfig } from '../data/siteConfig';
import mark from '../assets/logo-mark.png';
import Modal from './ui/Modal';
import CourseEnquiryForm from './CourseEnquiryForm';

function readSession(key) {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeSession(key, val) {
  try {
    window.sessionStorage.setItem(key, String(val));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function removeSession(key) {
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

function isAnotherOverlayOpen() {
  return Boolean(
    document.querySelector('[role="dialog"][aria-modal="true"], .mega, .drawer')
  );
}

export default function PopupManager() {
  const { pathname } = useLocation();
  const [activePopup, setActivePopup] = useState(null); // null | { type: 'home' } | { type: 'course', course }
  const visitShownRef = useRef(false);

  // Dev-only reset helper
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    window.__resetPopups = () => {
      Object.values(popupConfig.storageKeys).forEach(removeSession);
      visitShownRef.current = false;
    };
    return () => {
      delete window.__resetPopups;
    };
  }, []);

  useEffect(() => {
    visitShownRef.current = false;
    setActivePopup(null);

    if (popupConfig.ignoredPrefixes.some((p) => pathname.startsWith(p))) return;
    if (readSession(popupConfig.storageKeys.submitted) === '1') return;

    const isHome = pathname === '/';
    const courseSlug = pathname.startsWith('/courses/')
      ? pathname.replace('/courses/', '').split('/')[0]
      : null;
    const course = courseSlug ? courseDetails[courseSlug] : null;

    if (!isHome && !course) return;

    const lastAt = Number(readSession(popupConfig.storageKeys.lastShownAt) || 0);
    if (Date.now() - lastAt < popupConfig.cooldownMs) return;

    let cancelled = false;
    let timerId = 0;

    const trigger = () => {
      if (cancelled || visitShownRef.current) return;
      if (readSession(popupConfig.storageKeys.submitted) === '1') return;
      if (isAnotherOverlayOpen()) return;

      const now = Date.now();
      const prevAt = Number(readSession(popupConfig.storageKeys.lastShownAt) || 0);
      if (now - prevAt < popupConfig.cooldownMs) return;

      visitShownRef.current = true;
      writeSession(popupConfig.storageKeys.lastShownAt, now);

      const countKey = isHome
        ? popupConfig.storageKeys.homeCount
        : popupConfig.storageKeys.courseCount;
      const prevCount = Number(readSession(countKey) || 0);
      writeSession(countKey, prevCount + 1);

      setActivePopup(isHome ? { type: 'home' } : { type: 'course', course });
    };

    if (isHome) {
      timerId = window.setTimeout(trigger, popupConfig.homeDelayMs);
    } else {
      timerId = window.setTimeout(trigger, popupConfig.courseDelayMs);
      const onScroll = () => {
        const doc = document.documentElement;
        const maxScroll = doc.scrollHeight - window.innerHeight;
        if (maxScroll > 0 && window.scrollY / maxScroll >= popupConfig.courseScrollRatio) {
          window.removeEventListener('scroll', onScroll);
          trigger();
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        cancelled = true;
        window.clearTimeout(timerId);
        window.removeEventListener('scroll', onScroll);
      };
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [pathname]);

  const handleClose = () => setActivePopup(null);

  const handleFormSuccess = () => {
    writeSession(popupConfig.storageKeys.submitted, '1');
  };

  if (!activePopup) return null;

  if (activePopup.type === 'home') {
    return (
      <Modal
        isOpen
        onClose={handleClose}
        title="Welcome to Yantrix Technologies"
      >
        <div className="welcome-pop">
          <div className="welcome-pop__head">
            <span className="welcome-pop__mark" aria-hidden="true">
              <img src={mark} alt="" width="34" height="34" />
            </span>
            <p>
              Yantrix Technologies helps students and working professionals build practical IT skills through live mentor-led cohorts, real projects, and placement assistance.
            </p>
          </div>

          <ul className="welcome-pop__list">
            <li>
              <Zap size={18} aria-hidden="true" />
              <div>
                <strong>Career-Focused Programs</strong>
                <span>Online &amp; classroom batches across 7 IT tracks</span>
              </div>
            </li>
            <li>
              <Users size={18} aria-hidden="true" />
              <div>
                <strong>1-on-1 Mentorship</strong>
                <span>Small batches with direct doubt solving</span>
              </div>
            </li>
            <li>
              <GraduationCap size={18} aria-hidden="true" />
              <div>
                <strong>Placement Assistance</strong>
                <span>Resume reviews, mock interviews &amp; job guidance</span>
              </div>
            </li>
          </ul>

          <div className="welcome-pop__cta">
            <a
              className="btn btn--primary btn--lg"
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              onClick={handleClose}
            >
              <MessageCircle size={17} aria-hidden="true" /> Talk to Us on WhatsApp
            </a>
            <a
              className="btn btn--ghost"
              href="#courses"
              onClick={handleClose}
            >
              <Briefcase size={16} aria-hidden="true" /> Explore Courses
            </a>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen
      onClose={handleClose}
      title={`Interested in ${activePopup.course.title}? Talk to our experts.`}
    >
      <CourseEnquiryForm
        courseTitle={activePopup.course.title}
        submitLabel="Schedule a Demo Call"
        onSuccess={handleFormSuccess}
      />
    </Modal>
  );
}
