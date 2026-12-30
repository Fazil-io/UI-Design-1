import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/categories';
import { Reveal } from './Reveal';
import './FeaturedCategories.css';

export function FeaturedCategories() {
  return (
    <section className="featured-cats" aria-labelledby="featured-cats-heading">
      <div className="container--wide">
        <Reveal className="featured-cats__header">
          <div className="featured-cats__heading-wrap">
            <span className="eyebrow">Collections</span>
            <h2 id="featured-cats-heading" className="featured-cats__title">
              Explore Nature&rsquo;s Goodness
            </h2>
          </div>
          <p className="featured-cats__subtitle">
            Three signature expressions of the Nilgiris&mdash;freshly cut blooms, highland fruits,
            and naturally sourced botanical powders.
          </p>
        </Reveal>

        <div className="featured-cats__grid">
          {categories.map((category, idx) => (
            <Reveal key={category.slug} delay={idx * 90}>
              <Link to={category.path} className="featured-panel">
                <img
                  src={category.featuredImage}
                  alt={category.featuredAlt}
                  className="featured-panel__img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="featured-panel__overlay" aria-hidden="true" />
                <div className="featured-panel__content">
                  <p className="featured-panel__kicker">{category.shortDescription}</p>
                  <h3 className="featured-panel__title">{category.name}</h3>
                  <span className="featured-panel__link">
                    <span>{category.ctaLabel}</span>
                    <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
