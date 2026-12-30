import { Fragment, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MobileDrawer } from './MobileDrawer';
import { useCart } from '../context/CartContext';
import { primaryNavLinks } from '../data/navigation';
import './Header.css';

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleCartClick = () => {
    setCartPulse(true);
    window.setTimeout(() => setCartPulse(false), 360);
    openCart();
  };

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${!isHome ? 'is-solid' : ''}`.trim()}
      >
        <div className="container--wide site-header__inner">
          <div className="site-header__left">
            <button
              type="button"
              className="site-header__menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} strokeWidth={1.7} />
            </button>

            <nav className="site-header__nav" aria-label="Primary navigation">
              {primaryNavLinks.map((link, idx) => (
                <Fragment key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `site-header__link ${isActive ? 'is-active' : ''}`.trim()
                    }
                  >
                    {link.label}
                  </NavLink>
                  {idx < primaryNavLinks.length - 1 && (
                    <span className="site-header__divider" aria-hidden="true" />
                  )}
                </Fragment>
              ))}
            </nav>
          </div>

          <div className="site-header__right">
            <Link
              to="/"
              className="site-header__logo-link"
              aria-label="Bugiri Naturals — Soil to Soul Home"
            >
              <BrandLogo variant="dark" />
            </Link>

            <span className="site-header__right-divider" aria-hidden="true" />

            <button
              type="button"
              className={`site-header__cart-btn ${cartPulse ? 'is-bouncing' : ''}`.trim()}
              aria-label={`Open shopping cart (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`}
              onClick={handleCartClick}
            >
              <ShoppingBag size={18} strokeWidth={1.75} />
              <span className="site-header__cart-count" aria-hidden="true">
                {itemCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
