import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/categories';
import './CategoryCards.css';

export function CategoryCards() {
  return (
    <div className="cat-cards" role="list" aria-label="Product categories">
      {categories.map((category) => (
        <div key={category.slug} role="listitem">
          <Link to={category.path} className="cat-card">
            <div className="cat-card__media">
              <img
                src={category.cardImage}
                alt={category.cardAlt}
                className="cat-card__img"
                loading="eager"
                decoding="async"
              />
            </div>

            <div className="cat-card__body">
              <div className="cat-card__meta">
                <h2 className="cat-card__title">{category.name}</h2>
              </div>
              <p className="cat-card__desc">{category.shortDescription}</p>
              <span className="cat-card__cta">
                <span className="cat-card__cta-full">{category.ctaLabel}</span>
                <span className="cat-card__cta-short" aria-hidden="true">Explore</span>
                <span className="cat-card__arrow" aria-hidden="true">
                  <ArrowRight size={17} strokeWidth={1.9} />
                </span>
              </span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
