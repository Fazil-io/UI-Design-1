import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';
import './Newsletter.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // { type: 'error' | 'info', message: string }

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus({
        type: 'error',
        message: 'Please enter your email address before subscribing.',
      });
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address (for example, name@example.com).',
      });
      return;
    }

    setStatus({
      type: 'info',
      message:
        'Your email format looks valid, however newsletter subscription is not yet connected to a live email service. No data was sent or stored.',
    });
  };

  return (
    <section className="newsletter" aria-labelledby="newsletter-heading">
      <div className="container">
        <Reveal className="newsletter__card">
          <span className="eyebrow">Journal &amp; Updates</span>
          <h2 id="newsletter-heading" className="newsletter__title">
            Stay Connected with Nature
          </h2>
          <p className="newsletter__desc">
            Get updates on fresh arrivals, seasonal goodness, and the latest from Bugiri Naturals.
          </p>

          <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Enter your email address"
              className="newsletter__input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status) setStatus(null);
              }}
              aria-invalid={status?.type === 'error'}
              aria-describedby={status ? 'newsletter-feedback' : undefined}
            />
            <button type="submit" className="btn btn--primary newsletter__submit">
              Subscribe
            </button>
          </form>

          {status && (
            <div
              id="newsletter-feedback"
              role="status"
              aria-live="polite"
              className={`newsletter__feedback ${
                status.type === 'error' ? 'newsletter__feedback--error' : 'newsletter__feedback--info'
              }`}
            >
              {status.type === 'error' ? (
                <AlertCircle size={17} strokeWidth={1.85} aria-hidden="true" />
              ) : (
                <CheckCircle2 size={17} strokeWidth={1.85} aria-hidden="true" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <p className="newsletter__disclaimer">
            Preview form &mdash; live email delivery will be enabled once connected to a backend
            mailing service.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
