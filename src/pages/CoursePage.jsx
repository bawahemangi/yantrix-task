import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Layers,
  Mic,
  Phone,
  Play,
  Sparkles,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { courseDetails, courseList } from '../data/courseDetails';
import { siteConfig } from '../data/siteConfig';
import StickyNav from '../components/ui/StickyNav';
import Accordion from '../components/ui/Accordion';
import Carousel from '../components/ui/Carousel';
import Modal from '../components/ui/Modal';
import Reveal from '../components/ui/Reveal';
import CourseEnquiryForm from '../components/CourseEnquiryForm';
import CourseHeroVisual from '../components/graphics/CourseHeroVisual';
import ProjectIllustration from '../components/graphics/ProjectIllustration';
import { Eyebrow, GlassCard, GlossTile, GridBackground, MeshBackground } from '../components/graphics/Graphics';
import Footer from '../components/Footer';
import NotFoundPage from './NotFoundPage';

const navLinks = [
  { id: 'curriculum', label: 'CURRICULUM' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certificate', label: 'CERTIFICATE' },
  { id: 'fees', label: 'FEES' },
  { id: 'reviews', label: 'REVIEWS' },
  { id: 'faqs', label: 'FAQS' },
];

const placementIcons = [Mic, FileCheck2, Briefcase, Users];
const audienceIcons = [GraduationCap, Briefcase, UserCheck];

export default function CoursePage() {
  const { slug } = useParams();
  const course = courseDetails[slug];

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('Download Syllabus & Enquire');
  const [showAllModules, setShowAllModules] = useState(false);
  const [faqTab, setFaqTab] = useState('All');

  useEffect(() => {
    if (!course) return;
    document.title = `${course.title} | Yantrix Technologies`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', course.summary);
    setShowAllModules(false);
    setFaqTab('All');
  }, [course]);

  const faqCategories = useMemo(() => {
    if (!course) return [];
    const cats = Array.from(new Set(course.faqs.map((f) => f.category)));
    return ['All', ...cats];
  }, [course]);

  if (!course) return <NotFoundPage />;

  const openModal = (title) => {
    setModalTitle(title);
    setModalOpen(true);
  };

  const scrollToApply = () => {
    const el = document.getElementById('apply');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const visibleModules = showAllModules ? course.modules : course.modules.slice(0, 6);
  const moduleItems = visibleModules.map((m) => ({
    id: `mod-${m.n}`,
    title: `Module ${m.n} · ${m.title} · ${m.month} (${m.sessions})`,
    content: (
      <ul className="cp-mod-topics">
        {m.topics.map((t) => <li key={t}>{t}</li>)}
      </ul>
    ),
  }));

  const allProjects = [
    ...course.projects.capstone.map((p) => ({ ...p, kind: 'Capstone Project' })),
    ...course.projects.mini.map((p) => ({ ...p, kind: 'Hands-On Project' })),
  ];

  const filteredFaqs = (faqTab === 'All' ? course.faqs : course.faqs.filter((f) => f.category === faqTab)).map(
    (f, i) => ({ id: `cfaq-${i}`, title: f.q, content: <p>{f.a}</p> })
  );

  const relatedCourses = course.related.map((rSlug) => courseDetails[rSlug]).filter(Boolean);

  return (
    <div className="cp-page">
      <StickyNav
        links={navLinks}
        onDownloadSyllabus={() => openModal(`Download ${course.title} Syllabus`)}
        onEnroll={scrollToApply}
      />

      <main>
        {/* 2. Dark Hero */}
        <section className="cp-hero">
          <GridBackground />
          <div className="container cp-hero__in">
            <div className="cp-hero__copy">
              <Eyebrow light>CAREER PROGRAM · {course.category}</Eyebrow>
              <h1 className="cp-hero__title">{course.title}</h1>
              <p className="cp-hero__sub">{course.tagline}</p>

              <div className="cp-hero__cta">
                <button type="button" className="btn btn--white btn--lg" onClick={scrollToApply}>
                  Enroll Now <ArrowRight size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn--outline-light btn--lg"
                  onClick={() => openModal(`Download ${course.title} Syllabus`)}
                >
                  <Download size={17} aria-hidden="true" /> Download Syllabus
                </button>
                <a className="cp-hero__link" href="#fees">Enquire about fees</a>
              </div>

              <div className="cp-facts">
                <div>
                  <strong>{course.facts.duration}</strong>
                  <span>{course.facts.level}</span>
                </div>
                <div>
                  <strong>{course.facts.mode}</strong>
                  <span>{course.facts.location}</span>
                </div>
                <div>
                  <strong>3 Languages</strong>
                  <span>{course.facts.languages}</span>
                </div>
              </div>

              <a
                className="cp-ext-link"
                href={course.externalUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                View on yantrixtechnology.com <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <CourseHeroVisual slug={course.slug} icon={course.icon} chips={course.highlights} />
          </div>
        </section>

        {/* 3. Why This Course + Split Enquiry Form */}
        <section className="cp-dark-sec" id="apply" aria-labelledby="why-course-h">
          <GridBackground />
          <div className="container">
            <div className="cp-head">
              <Eyebrow light>PROGRAM OVERVIEW</Eyebrow>
              <h2 id="why-course-h">Why {course.title}?</h2>
              <p>{course.summary}</p>
            </div>

            <div className="cp-split">
              <GlassCard dark className="cp-split__left">
                <h3>What makes this program practical</h3>
                <ul className="cp-benefits">
                  {course.whatWeOffer.map((b) => (
                    <li key={b.title}>
                      <CheckCircle2 size={20} aria-hidden="true" />
                      <div>
                        <strong>{b.title}</strong>
                        <p>{b.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="cp-outcomes">
                  <span>Key Learning Outcomes</span>
                  <ul>
                    {course.outcomes.map((o) => <li key={o}>{o}</li>)}
                  </ul>
                </div>
              </GlassCard>

              <div className="cp-split__right">
                <h3>Start your career today</h3>
                <p className="cp-split__note">Fill in your details for syllabus access, batch dates, and counselling.</p>
                <CourseEnquiryForm courseTitle={course.title} />
              </div>
            </div>

            {/* 4. Stats Strip */}
            <div className="cp-stats">
              <div>
                <strong>{course.facts.duration}</strong>
                <span>Weekday &amp; Weekend</span>
              </div>
              <div>
                <strong>{course.facts.labsOrProjects}</strong>
                <span>Structured Curriculum</span>
              </div>
              <div>
                <strong>{course.facts.batchSize}</strong>
                <span>1-on-1 Doubt Solving</span>
              </div>
              <div>
                <strong>Placement Support</strong>
                <span>Mocks &amp; Resume Prep</span>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Who is this program for? (Light) */}
        <section className="cp-light-sec" aria-labelledby="who-h">
          <MeshBackground />
          <div className="container">
            <div className="cp-head cp-head--light">
              <Eyebrow>PROGRAM ELIGIBILITY</Eyebrow>
              <h2 id="who-h">Who is this program for?</h2>
            </div>

            <div className="cp-who-grid">
              {course.whoShouldAttend.map((w, idx) => {
                const Icon = audienceIcons[idx % audienceIcons.length];
                return (
                  <Reveal key={w.audience} delay={idx * 60}>
                    <article className="cp-who-card">
                      <GlossTile icon={Icon} size="sm" tilt={false} />
                      <h3>{w.audience}</h3>
                      <ul>
                        {w.bullets.map((b) => (
                          <li key={b}>
                            <CheckCircle2 size={16} aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. What's Included + Curriculum Accordion (Light) */}
        <section className="cp-light-sec cp-light-sec--tint" id="curriculum" aria-labelledby="curr-h">
          <div className="container cp-curr-wrap">
            <div className="cp-head cp-head--light">
              <Eyebrow>CURRICULUM</Eyebrow>
              <h2 id="curr-h">What&rsquo;s inside our program?</h2>
            </div>

            <ul className="cp-included-strip" aria-label="Program inclusions">
              {course.included.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Accordion items={moduleItems} defaultOpenIndex={0} className="cp-curr-acc" />

            <div className="cp-curr-actions">
              {course.modules.length > 6 && (
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setShowAllModules((s) => !s)}
                >
                  {showAllModules ? 'Show fewer modules' : `View all ${course.modules.length} modules`}
                </button>
              )}
              <button
                type="button"
                className="btn btn--dark btn--lg"
                onClick={() => openModal(`Download ${course.title} Syllabus`)}
              >
                <Download size={17} aria-hidden="true" /> Download Syllabus
              </button>
            </div>
          </div>
        </section>

        {/* 9 & 10. Projects Carousel + Tools Grid (Dark) */}
        <section className="cp-dark-sec" id="projects" aria-labelledby="proj-h">
          <GridBackground />
          <div className="container">
            <div className="cp-head">
              <Eyebrow light>HANDS-ON PORTFOLIO</Eyebrow>
              <h2 id="proj-h">Industry-ready projects</h2>
              <p>Apply every module on practical builds you can demonstrate in technical interviews.</p>
            </div>

            <Carousel
              items={allProjects.map((p, idx) => ({ ...p, id: `proj-${idx}` }))}
              ariaLabel="Course projects"
              renderItem={(p) => (
                <article className="cp-proj-card">
                  <span className="cp-proj-card__kind">{p.kind}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="cp-proj-card__art">
                    <ProjectIllustration theme={p.theme} />
                  </div>
                </article>
              )}
            />

            <div className="cp-tools-block">
              <div className="cp-head">
                <Eyebrow light>YOUR TECH STACK</Eyebrow>
                <h2>Tools you&rsquo;ll master</h2>
              </div>
              <ul className="cp-tools-grid" aria-label="Tools covered">
                {course.tools.map((tool) => (
                  <li key={tool} className="cp-tool-tile">
                    <span className="cp-tool-tile__badge" aria-hidden="true">
                      <Wrench size={18} />
                    </span>
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 11. Book a Free Demo Class (replaces fake video preview) */}
            <div className="cp-demo-card">
              <div className="cp-demo-card__copy">
                <Eyebrow light>LIVE SESSION PREVIEW</Eyebrow>
                <h3>Experience a live mentor-led session before you enrol</h3>
                <p>Join an upcoming demo class online or at our Koregaon Park (Pune) &amp; Laxmi Nagar (Delhi) centres.</p>
              </div>
              <a
                className="btn btn--white btn--lg"
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Play size={17} aria-hidden="true" /> Book a Free Demo Class
              </a>
            </div>

            {/* 12. Mentors */}
            <div className="cp-mentors-block">
              <div className="cp-head">
                <Eyebrow light>MENTORS</Eyebrow>
                <h2>{course.mentors.title}</h2>
                <p>{course.mentors.subtitle}</p>
              </div>
              <div className="cp-mentors-grid">
                {course.mentors.cards.map((m) => (
                  <GlassCard key={m.name} dark className="cp-mentor-card">
                    <div className="avatar" aria-hidden="true">{m.initials}</div>
                    <div>
                      <h3>{m.name}</h3>
                      <p>{m.role}</p>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 13. AI in This Course (Light, only when aiTrack exists) */}
        {course.aiTrack && (
          <section className="cp-light-sec" aria-labelledby="ai-track-h">
            <MeshBackground />
            <div className="container">
              <div className="cp-head cp-head--light">
                <Eyebrow>{course.aiTrack.eyebrow}</Eyebrow>
                <h2 id="ai-track-h">{course.aiTrack.title}</h2>
              </div>
              <div className="cp-ai-grid">
                {course.aiTrack.cards.map((c, idx) => (
                  <article key={c.title} className="cp-ai-card">
                    <span className="cp-ai-card__icon"><Sparkles size={20} aria-hidden="true" /></span>
                    <h3>{c.title}</h3>
                    <p>{c.desc}</p>
                    <span className="cp-ai-card__num">0{idx + 1}</span>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Certificate + 14. Placement Support (Light) */}
        <section className="cp-light-sec cp-light-sec--tint" id="certificate" aria-labelledby="cert-h">
          <div className="container">
            <div className="cp-cert-card">
              <div className="cp-cert-card__copy">
                <Eyebrow>COMPLETION CERTIFICATE</Eyebrow>
                <h2 id="cert-h">{course.certification.title}</h2>
                <ul>
                  {course.certification.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="cp-cert-card__badge" aria-hidden="true">
                <GlossTile icon={Award} size="lg" tilt />
              </div>
            </div>

            <div className="cp-place-block" id="placement">
              <div className="cp-head cp-head--light">
                <Eyebrow>PLACEMENT ASSISTANCE</Eyebrow>
                <h2>Dedicated placement support</h2>
              </div>
              <div className="cp-place-grid">
                {course.placementSupport.map((p, idx) => {
                  const Icon = placementIcons[idx % placementIcons.length];
                  return (
                    <article key={p.title} className="cp-place-card">
                      <span className="why-card__icon"><Icon size={20} aria-hidden="true" /></span>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </article>
                  );
                })}
              </div>
              <p className="cp-place-disclaimer">
                Placement assistance includes resume, portfolio, mock interviews and job-search guidance. Yantrix Technology provides assistance and does not guarantee a job.
              </p>
            </div>
          </div>
        </section>

        {/* 15. Fees, Batches & Counsellor (Light) */}
        <section className="cp-light-sec" id="fees" aria-labelledby="fees-h">
          <div className="container">
            <div className="cp-head cp-head--light">
              <Eyebrow>FEES &amp; BATCHES</Eyebrow>
              <h2 id="fees-h">Batches &amp; enrolment</h2>
            </div>

            <div className="cp-fees-grid">
              <div className="cp-fee-card">
                <span className="cp-fee-card__label">Program Fee</span>
                <h3>{course.fee.amount || 'Enquire about fees'}</h3>
                <p>{course.fee.note}</p>
                <div className="cp-fee-card__cta">
                  <button type="button" className="btn btn--dark btn--lg" onClick={scrollToApply}>
                    Enroll Now
                  </button>
                  <a className="cp-counsellor-pill" href={siteConfig.tel}>
                    <Phone size={16} aria-hidden="true" />
                    <span>Talk to a program counsellor: <strong>{siteConfig.phoneLabel}</strong></span>
                  </a>
                </div>
              </div>

              <div className="cp-batches-col">
                {course.batches.map((b) => (
                  <article key={b.name} className="cp-batch-card">
                    <div className="cp-batch-card__head">
                      <h3>{b.name}</h3>
                      <span className="tag">{b.seats}</span>
                    </div>
                    <ul>
                      <li><Layers size={15} aria-hidden="true" /> {b.mode}</li>
                      <li><Clock size={15} aria-hidden="true" /> {b.schedule} · {b.starts}</li>
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Reviews (rendered only if verified reviews exist for this course) */}
        {course.reviews && course.reviews.length > 0 && (
          <section className="cp-light-sec cp-light-sec--tint" id="reviews" aria-labelledby="rev-h">
            <div className="container">
              <div className="cp-head cp-head--light">
                <Eyebrow>LEARNER REVIEWS</Eyebrow>
                <h2 id="rev-h">What learners say</h2>
              </div>
              <div className="cp-reviews-grid">
                {course.reviews.map((r) => (
                  <blockquote key={r.name} className="cp-review-card">
                    <p>&ldquo;{r.quote}&rdquo;</p>
                    <footer>
                      <div className="avatar avatar--sm" aria-hidden="true">{r.name.slice(0, 2).toUpperCase()}</div>
                      <div>
                        <strong>{r.name}</strong>
                        <span>{r.role}</span>
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 16. FAQs with Pill Tabs */}
        <section className="cp-light-sec cp-light-sec--tint" id="faqs" aria-labelledby="cfaq-h">
          <div className="container faq-wrap">
            <div className="cp-head cp-head--light">
              <Eyebrow>FAQs</Eyebrow>
              <h2 id="cfaq-h">Answers to your questions</h2>
            </div>

            <div className="cp-faq-pills" role="tablist" aria-label="FAQ categories">
              {faqCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={faqTab === cat}
                  className={`cp-pill-tab ${faqTab === cat ? 'is-active' : ''}`}
                  onClick={() => setFaqTab(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Accordion items={filteredFaqs} defaultOpenIndex={0} />
          </div>
        </section>

        {/* 17. Related Courses */}
        <section className="cp-dark-sec" id="reviews" aria-labelledby="rel-h">
          <GridBackground />
          <div className="container">
            <div className="cp-head">
              <Eyebrow light>EXPLORE MORE TRACKS</Eyebrow>
              <h2 id="rel-h">Related career programs</h2>
            </div>
            <div className="cp-rel-grid">
              {relatedCourses.map((rc) => {
                const RIcon = rc.icon;
                return (
                  <Link key={rc.slug} to={`/courses/${rc.slug}`} className="cp-rel-card">
                    <GlossTile icon={RIcon} size="sm" tilt={false} />
                    <h3>{rc.title}</h3>
                    <p>{rc.facts.duration} · {rc.facts.level}</p>
                    <span className="cp-rel-card__cta">
                      View program <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Desktop floating call button + Mobile bottom bar */}
      <a className="floating-call" href={siteConfig.tel} aria-label={`Call ${siteConfig.phoneLabel}`}>
        <Phone size={18} aria-hidden="true" />
        <span>Call {siteConfig.phoneLabel}</span>
      </a>

      <div className="mobile-bar">
        <a className="btn btn--ghost" href={siteConfig.tel}>
          <Phone size={16} aria-hidden="true" /> Call
        </a>
        <button type="button" className="btn btn--primary" onClick={scrollToApply}>
          Enroll Now
        </button>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle}>
        <CourseEnquiryForm
          courseTitle={course.title}
          submitLabel="Request Syllabus & Callback"
        />
      </Modal>
    </div>
  );
}
