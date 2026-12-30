import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { categories } from '../data/categories';
import './CartDrawer.css';

export function CartDrawer() {
  const { items, itemCount, isOpen, closeCart } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    document.body.classList.add('drawer-open');
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('drawer-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeCart]);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'is-open' : ''}`.trim()}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`cart-drawer ${isOpen ? 'is-open' : ''}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
      >
        <div className="cart-drawer__header">
          <div>
            <span className="cart-drawer__title">Your Basket</span>
            <span className="cart-drawer__count">
              ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button
            type="button"
            className="cart-drawer__close"
            onClick={closeCart}
            aria-label="Close shopping cart"
          >
            <X size={18} strokeWidth={1.7} />
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <span className="cart-drawer__empty-icon" aria-hidden="true">
                <ShoppingBag size={24} strokeWidth={1.55} />
              </span>
              <h3>Your basket is empty</h3>
              <p>
                Explore our collections from the Nilgiris hills. Online ordering is not yet open on
                this site.
              </p>

              <div className="cart-drawer__links">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={cat.path}
                    className="cart-drawer__cat-link"
                    onClick={closeCart}
                  >
                    <span>
                      {cat.name} &mdash; {cat.shortDescription}
                    </span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <p>Selected items will appear here.</p>
          )}
        </div>

        <div className="cart-drawer__footer">
          <strong>Note:</strong> Checkout and payment processing are not connected yet. For
          availability inquiries, please visit our{' '}
          <Link
            to="/contact"
            onClick={closeCart}
            style={{ color: 'var(--color-forest)', textDecoration: 'underline' }}
          >
            Contact page
          </Link>
          .
        </div>
      </aside>
    </>
  );
}
