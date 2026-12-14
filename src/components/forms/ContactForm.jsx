import { useRef, useState } from 'react';
import { FiAlertCircle, FiCheckCircle, FiLoader } from 'react-icons/fi';
import { services } from '../../data/services.js';
import { sendInquiry, isEmailConfigured } from '../../lib/emailjs.js';

const AREAS = [...services.map((s) => s.title), 'General inquiry'];
const empty = { firstName: '', lastName: '', organization: '', email: '', phone: '', area: '', description: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_KEY = 'sylog_inquiry_log';
const MAX_PER_HOUR = 3;
const MIN_GAP_MS = 30000;

function rateLimited() {
  try {
    const now = Date.now();
    const log = JSON.parse(localStorage.getItem(RATE_KEY) || '[]').filter((t) => now - t < 3600000);
    if (log.length >= MAX_PER_HOUR || (log.length && now - log[log.length - 1] < MIN_GAP_MS)) return true;
    return false;
  } catch { return false; }
}
function recordSend() {
  try {
    const now = Date.now();
    const log = JSON.parse(localStorage.getItem(RATE_KEY) || '[]').filter((t) => now - t < 3600000);
    localStorage.setItem(RATE_KEY, JSON.stringify([...log, now]));
  } catch { /* storage unavailable – ignore */ }
}

function validate(v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = 'Please enter your first name.';
  if (!v.lastName.trim()) e.lastName = 'Please enter your last name.';
  if (!v.organization.trim()) e.organization = 'Please enter your organization.';
  if (!v.email.trim()) e.email = 'Please enter your business email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.phone && !/^[+()\d\s.-]{6,24}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number or leave this blank.';
  if (!v.area) e.area = 'Please choose an area of interest.';
  if (!v.description.trim()) e.description = 'Please describe your project.';
  else if (v.description.trim().length < 20) e.description = 'Please add a little more detail (at least 20 characters).';
  return e;
}

const inputCls = (err) =>
  `mt-2 w-full border bg-white px-4 py-3 text-navy placeholder:text-corp/60 transition-colors focus:border-eng ${err ? 'border-red-700' : 'border-corp-line'}`;

function Field({ id, label, required, error, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="font-display text-sm font-bold text-navy">
        {label} {required ? <span aria-hidden="true" className="text-red-700">*</span> : <span className="font-normal text-corp">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-sm text-corp">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700"><FiAlertCircle aria-hidden="true" />{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | unconfigured | limited
  const statusRef = useRef(null);

  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  const aria = (k, hint) => ({
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `${k}-err` : hint ? `${k}-hint` : undefined,
  });

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    // Honeypot: real visitors never fill this hidden field. Pretend success to bots, send nothing.
    if (v.website) { setStatus('success'); return; }
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    if (!isEmailConfigured()) { setStatus('unconfigured'); statusRef.current?.focus(); return; }
    if (rateLimited()) { setStatus('limited'); statusRef.current?.focus(); return; }
    setStatus('sending');
    try {
      await sendInquiry({
        from_name: `${v.firstName.trim()} ${v.lastName.trim()}`,
        first_name: v.firstName.trim(),
        last_name: v.lastName.trim(),
        organization: v.organization.trim(),
        business_email: v.email.trim(),
        reply_to: v.email.trim(),
        phone: v.phone.trim() || 'Not provided',
        area_of_interest: v.area,
        project_description: v.description.trim(),
      });
      recordSend();
      setStatus('success');
      setV(empty);
      statusRef.current?.focus();
    } catch (err) {
      setStatus(err?.code === 'EMAIL_NOT_CONFIGURED' ? 'unconfigured' : 'error');
      statusRef.current?.focus();
    }
  };

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-t-4 border-innov bg-white p-8 shadow-lift outline-none sm:p-10">
        <FiCheckCircle aria-hidden="true" size={36} className="text-eng" />
        <h2 className="mt-4 !text-2xl">Thank you — your inquiry has been sent</h2>
        <p className="mt-3">A member of the SYLOG Engineering team will review your project details and respond using the email address you provided.</p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 font-display text-sm font-bold uppercase tracking-[0.14em] text-eng hover:text-navy">Send another inquiry</button>
      </div>
    );
  }

  const banner = {
    error: 'Sorry — we couldn’t send your inquiry. Please check your connection and try again in a moment.',
    unconfigured: 'This inquiry form is not connected to an email service yet, so your message was not sent. Please try again later.',
    limited: 'You have sent several inquiries recently. Please wait a little before sending another.',
  }[status];

  return (
    <form onSubmit={submit} noValidate className="border-t-4 border-navy bg-white p-6 shadow-lift sm:p-10" aria-describedby="privacy-note">
      <h2 className="!text-2xl">Tell us about your project</h2>
      <p className="mt-2 text-sm">Fields marked <span aria-hidden="true" className="text-red-700">*</span><span className="sr-only">with an asterisk</span> are required.</p>

      {banner && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-6 flex items-start gap-3 border border-red-700/30 bg-red-50 p-4 text-sm font-medium text-red-800 outline-none">
          <FiAlertCircle aria-hidden="true" className="mt-0.5 shrink-0" size={18} />{banner}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id="firstName" label="First name" required error={errors.firstName}>
          <input id="firstName" name="firstName" autoComplete="given-name" value={v.firstName} onChange={set('firstName')} className={inputCls(errors.firstName)} {...aria('firstName')} />
        </Field>
        <Field id="lastName" label="Last name" required error={errors.lastName}>
          <input id="lastName" name="lastName" autoComplete="family-name" value={v.lastName} onChange={set('lastName')} className={inputCls(errors.lastName)} {...aria('lastName')} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="organization" label="Organization" required error={errors.organization}>
            <input id="organization" name="organization" autoComplete="organization" value={v.organization} onChange={set('organization')} className={inputCls(errors.organization)} {...aria('organization')} />
          </Field>
        </div>
        <Field id="email" label="Business email" required error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} className={inputCls(errors.email)} {...aria('email')} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} className={inputCls(errors.phone)} {...aria('phone')} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="area" label="Area of interest" required error={errors.area}>
            <select id="area" name="area" value={v.area} onChange={set('area')} className={inputCls(errors.area)} {...aria('area')}>
              <option value="">Select a service…</option>
              {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="description" label="Project description" required error={errors.description} hint="Briefly describe your assets, objectives and timeline.">
            <textarea id="description" name="description" rows={5} value={v.description} onChange={set('description')} className={inputCls(errors.description)} {...aria('description', true)} />
          </Field>
        </div>
        {/* Honeypot – hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
        </div>
      </div>

      <p id="privacy-note" className="mt-6 text-sm leading-relaxed">
        <strong className="text-navy">Privacy notice:</strong> We use the information you submit only to respond to your inquiry. Please do not include sensitive or confidential data in your message.
      </p>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-navy px-8 py-4 font-display text-[0.95rem] font-bold tracking-wide text-white transition-colors hover:bg-eng disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === 'sending' ? (<><FiLoader aria-hidden="true" className="animate-spin" /> Sending…</>) : 'Send inquiry'}
      </button>
    </form>
  );
}
