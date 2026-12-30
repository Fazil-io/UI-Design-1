import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { categories, getCategoryBySlug } from '../data/categories';
import { Reveal } from '../components/Reveal';
import './CategoryPage.css';

export function CategoryPage({ slug }) {
  const category = getCategoryBySlug(slug) || categories[0];
  const otherCategories = categories.filter((c) => c.slug !== category.slug);

  return (
    <div className="cat-page">
      <section className="cat-page__hero">
        <div className="container">
          <Link to="/" className="cat-page__back">
            <ArrowLeft size={16} strokeWidth={1.8} />
            <span>Back to Home</span>
          </Link>

          <div className="cat-page__hero-grid">
            <div>
              <span className="eyebrow">{category.shortDescription}</span>
              <h1 className="cat-page__title">{category.name}</h1>
              <p className="cat-page__subtitle">{category.editorialIntro}</p>
              <div className="cat-page__actions">
                <Link to="/contact" className="btn btn--primary">
                  <span>Inquire About Availability</span>
                  <ArrowRight size={16} strokeWidth={1.85} />
                </Link>
                <Link to="/our-story" className="btn btn--outline">
                  <span>Our Story</span>
                </Link>
              </div>
            </div>

            <div className="cat-page__media">
              <img
                src={category.cardImage}
                alt={category.cardAlt}
                className="cat-page__img"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="cat-page__highlights">
        <div className="container">
          <div className="cat-page__highlights-grid">
            {category.highlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 80} className="cat-page__highlight-card">
                <h2 className="cat-page__highlight-title">{item.title}</h2>
                <p className="cat-page__highlight-text">{item.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="cat-page__catalogue-note">
            <div>
              <h3>Seasonal Catalogue</h3>
              <p>
                Product listings, pricing, and online ordering for {category.name} will be published
                here once live inventory and checkout details are provided.
              </p>
            </div>
            <Link to="/contact" className="btn btn--outline">
              <span>Contact Us</span>
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="cat-page__others">
        <div className="container">
          <h2 className="cat-page__others-title">Explore Other Collections</h2>
          <div className="cat-page__others-grid">
            {otherCategories.map((other) => (
              <Link key={other.slug} to={other.path} className="cat-page__other-card">
                <img src={other.cardImage} alt={other.cardAlt} loading="lazy" decoding="async" />
                <div className="cat-page__other-body">
                  <h3>{other.name}</h3>
                  <p>{other.shortDescription}</p>
                  <span className="cat-page__other-link">
                    <span>{other.ctaLabel}</span>
                    <ArrowRight size={15} strokeWidth={1.9} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
