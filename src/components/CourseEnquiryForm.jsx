import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import FormField from './ui/FormField';
import { siteConfig } from '../data/siteConfig';
import { courses } from '../data/courses';

const buildInitialState = (courseTitle) => ({
  name: '',
  email: '',
  mobile: '',
  course: courseTitle || courses[0]?.title || '',
  qualification: '',
  profile: '',
  gradYear: '',
  mode: 'Online',
  centre: 'Koregaon Park, Pune',
  consent: true,
});

// Demo form only: validates on the client and transitions to a confirmation state without backend submission.
export default function CourseEnquiryForm({ courseTitle, submitLabel = 'Apply now', onSuccess }) {
  const [form, setForm] = useState(() => buildInitialState(courseTitle));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const setField = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length !== 10) next.mobile = 'Enter a 10-digit mobile number.';
    if (!form.qualification) next.qualification = 'Select your qualification.';
    if (!form.profile) next.profile = 'Select your current profile.';
    if (!form.gradYear) next.gradYear = 'Select graduation year.';
    if (!form.consent) next.consent = 'Please confirm consent to be contacted.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setErrors({});
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      if (onSuccess) onSuccess();
    }, 320);
  };

  if (status === 'success') {
    return (
      <div className="cform-success" role="status" aria-live="polite">
        <CheckCircle2 size={36} aria-hidden="true" />
        <h4>Demo Enquiry Recorded</h4>
        <p>
          Thank you, <strong>{form.name}</strong>. For immediate syllabus &amp; batch details for{' '}
          <strong>{courseTitle}</strong>, call <a href={siteConfig.tel}>{siteConfig.phoneLabel}</a> or{' '}
          <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer noopener">chat on WhatsApp</a>.
        </p>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => { setForm(buildInitialState(courseTitle)); setStatus('idle'); }}
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="cform" onSubmit={handleSubmit} noValidate>
      <FormField
        id="ce-course"
        label="Course interested in"
        type="select"
        value={form.course}
        onChange={setField('course')}
        options={courses.map((c) => c.title)}
      />
      <FormField
        id="ce-name"
        label="Full Name"
        value={form.name}
        onChange={setField('name')}
        placeholder="Name"
        error={errors.name}
        required
      />
      <FormField
        id="ce-email"
        label="Email Address"
        type="email"
        value={form.email}
        onChange={setField('email')}
        placeholder="Email"
        error={errors.email}
        required
      />
      <FormField
        id="ce-mobile"
        label="Mobile Number"
        type="tel"
        prefix="IN +91"
        value={form.mobile}
        onChange={setField('mobile')}
        placeholder="10-digit mobile number"
        error={errors.mobile}
        required
      />
      <FormField
        id="ce-qual"
        label="Education Qualification"
        type="select"
        value={form.qualification}
        onChange={setField('qualification')}
        error={errors.qualification}
        required
        options={[
          { value: '', label: 'Select qualification' },
          'B.E. / B.Tech',
          'B.Sc / BCA',
          'M.Sc / MCA',
          'Graduate (Non-IT)',
          'Other',
        ]}
      />
      <div className="form-row">
        <FormField
          id="ce-prof"
          label="Current Profile"
          type="select"
          value={form.profile}
          onChange={setField('profile')}
          error={errors.profile}
          required
          options={[
            { value: '', label: 'Select profile' },
            'Student / Fresher',
            'Working Professional (IT)',
            'Working Professional (Non-IT)',
            'Career Switcher',
          ]}
        />
        <FormField
          id="ce-year"
          label="Year of Graduation"
          type="select"
          value={form.gradYear}
          onChange={setField('gradYear')}
          error={errors.gradYear}
          required
          options={[
            { value: '', label: 'Select year' },
            '2020 or earlier',
            '2021',
            '2022',
            '2023',
            '2024',
            '2025',
            '2026+',
          ]}
        />
      </div>
      <div className="form-row">
        <FormField
          id="ce-mode"
          label="Preferred Mode"
          type="select"
          value={form.mode}
          onChange={setField('mode')}
          options={['Online', 'Classroom']}
        />
        <FormField
          id="ce-centre"
          label="Preferred Centre"
          type="select"
          value={form.centre}
          onChange={setField('centre')}
          options={['Koregaon Park, Pune', 'Laxmi Nagar, Delhi', 'Online Only']}
        />
      </div>

      <label className="cform__consent">
        <input type="checkbox" checked={form.consent} onChange={setField('consent')} />
        <span>
          By submitting, I agree to be contacted by Yantrix Technologies via phone, WhatsApp, or email regarding this program.
        </span>
      </label>
      {errors.consent && <span className="form-err" role="alert">{errors.consent}</span>}

      <button type="submit" className="btn btn--dark btn--lg cform__submit" disabled={status === 'loading'}>
        {status === 'loading' ? (
          <><Loader2 size={18} className="spin" aria-hidden="true" /> Submitting...</>
        ) : submitLabel}
      </button>
    </form>
  );
}
