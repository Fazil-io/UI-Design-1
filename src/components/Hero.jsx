import heroNilgiris from '../assets/hero-nilgiris.jpg';
import { CategoryCards } from './CategoryCards';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero">
        <div className="hero__media" aria-hidden="true">
          <img
            src={heroNilgiris}
            alt=""
            className="hero__img"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero__overlay" aria-hidden="true" />

        <div className="container--wide hero__inner">
          <div className="hero__content">
            <span className="eyebrow hero__eyebrow hero-enter hero-enter--1">
              Nilgiris, Tamil Nadu &middot; Soil to Soul
            </span>

            <h1 id="hero-heading" className="hero__title hero-enter hero-enter--2">
              Nature&rsquo;s Goodness,
              <br />
              From Our Hills <span className="hero__title-accent">to You.</span>
            </h1>

            <p className="hero__description hero-enter hero-enter--3">
              Bugiri Naturals brings the pure taste, vibrant blooms and natural richness of the
              Nilgiris to your everyday life.
            </p>
          </div>
        </div>
      </div>

      <div className="hero-cards-band">
        <div className="container--wide hero-cards-band__inner hero-enter hero-enter--4">
          <CategoryCards />
        </div>
      </div>
    </section>
  );
}
