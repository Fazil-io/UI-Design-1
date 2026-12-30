import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { contactInfo, footerNavLinks } from '../data/navigation';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" aria-label="Bugiri Naturals — Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="site-footer__tagline">
              Bugiri Naturals &ndash; Soil to Soul. Fresh flowers, wholesome fruits, and naturally
              sourced powders inspired by the Nilgiris hills.
            </p>
            <p className="site-footer__social-note">
              Social links can be added once official profiles are provided.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__links">
              {footerNavLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="site-footer__heading">Contact</h2>
            <ul className="site-footer__contact-list">
              <li className="site-footer__contact-item">
                <Mail size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>
                  Email:{' '}
                  <span className="site-footer__placeholder">{contactInfo.emailLabel}</span>
                </span>
              </li>
              <li className="site-footer__contact-item">
                <Phone size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>
                  Phone:{' '}
                  <span className="site-footer__placeholder">{contactInfo.phoneLabel}</span>
                </span>
              </li>
              <li className="site-footer__contact-item">
                <MapPin size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Location: {contactInfo.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; 2026 Bugiri Naturals. All Rights Reserved.</p>
          <p>Nilgiris, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
