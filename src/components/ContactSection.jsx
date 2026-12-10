import { useState } from 'react';
import { CheckCircle2, Phone, Mail, MessageSquare } from 'lucide-react';
import { courses } from '../data/courses';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from './ui/SectionHeading';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  course: '',
  message: '',
};

// Demo form only: validates inputs on the client without submitting to a backend server.
export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.course) {
      next.course = 'Please select a career program.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Please share a short note about your goal or question.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section className="section section--soft" id="contact" aria-labelledby="contact-h">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <SectionHeading
              id="contact-h"
              align="left"
              eyebrow="Talk To Us"
              title="Book your free demo class"
              subtitle="Share your details and our academic counsellor will help you pick the right batch, schedule, and track."
            />

            <ul className="contact-channels">
              <li>
                <span className="why-card__icon"><Phone size={20} aria-hidden="true" /></span>
                <div>
                  <strong>Call Admissions</strong>
                  <a href={siteConfig.tel}>{siteConfig.phoneLabel}</a>
                </div>
              </li>
              <li>
                <span className="why-card__icon"><Mail size={20} aria-hidden="true" /></span>
                <div>
                  <strong>Email Support</strong>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </div>
              </li>
              <li>
                <span className="why-card__icon"><MessageSquare size={20} aria-hidden="true" /></span>
                <div>
                  <strong>WhatsApp Counselling</strong>
                  <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer noopener">
                    Chat with Yantrix team
                  </a>
                </div>
              </li>
            </ul>

            <p className="contact-note">{siteConfig.placementDisclaimer}</p>
          </div>

          <div className="contact-card">
            {submitted ? (
              <div className="contact-success" role="status" aria-live="polite">
                <CheckCircle2 size={40} aria-hidden="true" />
                <h3>Enquiry received (Demo preview)</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>. For immediate scheduling of your{' '}
                  <strong>{form.course}</strong> demo class, reach us on{' '}
                  <a href={siteConfig.tel}>{siteConfig.phoneLabel}</a> or WhatsApp.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => { setForm(initialForm); setSubmitted(false); }}
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="c-name">Full Name</label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="e.g. Aarav Kulkarni"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && <span id="err-name" className="form-err">{errors.name}</span>}
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="c-phone">Phone Number</label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="+91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                    />
                    {errors.phone && <span id="err-phone" className="form-err">{errors.phone}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="c-email">Email Address</label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && <span id="err-email" className="form-err">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="c-course">Program of Interest</label>
                  <select
                    id="c-course"
                    value={form.course}
                    onChange={handleChange('course')}
                    aria-invalid={Boolean(errors.course)}
                    aria-describedby={errors.course ? 'err-course' : undefined}
                  >
                    <option value="">Select a career program...</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                  {errors.course && <span id="err-course" className="form-err">{errors.course}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="c-msg">Message / Preferred Batch</label>
                  <textarea
                    id="c-msg"
                    rows={3}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Tell us if you prefer online, Pune, or Delhi classroom batches..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-msg' : undefined}
                  />
                  {errors.message && <span id="err-msg" className="form-err">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn--primary btn--lg contact-submit">
                  Book Free Demo Class
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
