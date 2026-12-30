import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { categories } from '../data/categories';

export function MobileDrawer({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.classList.add('drawer-open');
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('drawer-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'is-open' : ''}`.trim()}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${isOpen ? 'is-open' : ''}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className="mobile-drawer__top">
          <BrandLogo variant="dark" />
          <button
            type="button"
            className="mobile-drawer__close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={19} strokeWidth={1.7} />
          </button>
        </div>

        <nav className="mobile-drawer__nav" aria-label="Mobile primary links">
          <NavLink
            to="/"
            end
            onClick={onClose}
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`.trim()}
          >
            <span>Home</span>
            <ArrowRight size={17} strokeWidth={1.6} />
          </NavLink>
          <NavLink
            to="/our-story"
            onClick={onClose}
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`.trim()}
          >
            <span>Our Story</span>
            <ArrowRight size={17} strokeWidth={1.6} />
          </NavLink>
          <NavLink
            to="/contact"
            onClick={onClose}
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`.trim()}
          >
            <span>Contact</span>
            <ArrowRight size={17} strokeWidth={1.6} />
          </NavLink>

          <span className="mobile-drawer__section-label">Collections</span>
          {categories.map((cat) => (
            <NavLink
              key={cat.slug}
              to={cat.path}
              onClick={onClose}
              className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`.trim()}
            >
              <span>{cat.name}</span>
              <ArrowRight size={17} strokeWidth={1.6} />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-drawer__footer">
          <p>Nilgiris, Tamil Nadu, India</p>
        </div>
      </aside>
    </>
  );
}
