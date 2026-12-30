import { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { contactInfo } from '../data/navigation';
import './SubPage.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Please complete your name, email, and message.' });
      return;
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setStatus({
      type: 'info',
      message:
        'Thank you for testing the form. Live message delivery is not yet connected to a backend service, so no data was sent.',
    });
  };

  return (
    <div className="subpage">
      <section className="subpage__hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 className="subpage__title">Connect With Bugiri Naturals</h1>
          <p className="subpage__lead">
            Reach out regarding Bugiri Flora, Bugiri Fresh, or Bugiri Powders from the Nilgiris.
          </p>
        </div>
      </section>

      <section className="subpage__section">
        <div className="container contact-grid">
          <div className="contact-card">
            <h2 className="contact-card__title">Contact Details</h2>
            <ul className="contact-card__list">
              <li className="contact-card__item">
                <span className="contact-card__icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.7} />
                </span>
                <div>
                  <p className="contact-card__label">Email</p>
                  <p className="contact-card__value contact-card__value--placeholder">
                    {contactInfo.emailLabel}
                  </p>
                </div>
              </li>
              <li className="contact-card__item">
                <span className="contact-card__icon" aria-hidden="true">
                  <Phone size={18} strokeWidth={1.7} />
                </span>
                <div>
                  <p className="contact-card__label">Phone</p>
                  <p className="contact-card__value contact-card__value--placeholder">
                    {contactInfo.phoneLabel}
                  </p>
                </div>
              </li>
              <li className="contact-card__item">
                <span className="contact-card__icon" aria-hidden="true">
                  <MapPin size={18} strokeWidth={1.7} />
                </span>
                <div>
                  <p className="contact-card__label">Location</p>
                  <p className="contact-card__value">{contactInfo.location}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-card">
            <h2 className="contact-card__title">Send an Inquiry</h2>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__field">
                <label htmlFor="contact-name" className="contact-form__label">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact-form__input"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (status) setStatus(null);
                  }}
                />
              </div>
              <div className="contact-form__field">
                <label htmlFor="contact-email" className="contact-form__label">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact-form__input"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (status) setStatus(null);
                  }}
                />
              </div>
              <div className="contact-form__field">
                <label htmlFor="contact-message" className="contact-form__label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="contact-form__textarea"
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (status) setStatus(null);
                  }}
                />
              </div>
              <button type="submit" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>
                Send Message
              </button>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`newsletter__feedback ${
                    status.type === 'error'
                      ? 'newsletter__feedback--error'
                      : 'newsletter__feedback--info'
                  }`}
                  style={{ margin: 0, maxWidth: '100%' }}
                >
                  {status.type === 'error' ? (
                    <AlertCircle size={17} strokeWidth={1.85} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={17} strokeWidth={1.85} aria-hidden="true" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
