import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import storyNilgiris from '../assets/story-nilgiris.jpg';
import { Reveal } from './Reveal';
import './BrandStory.css';

export function BrandStory() {
  return (
    <section className="brand-story" aria-labelledby="brand-story-heading">
      <div className="container brand-story__grid">
        <Reveal className="brand-story__media-wrap">
          <div className="brand-story__media">
            <img
              src={storyNilgiris}
              alt="Misty emerald tea plantations curving across the Nilgiris hills in Tamil Nadu"
              className="brand-story__img"
              loading="lazy"
              decoding="async"
            />
            <span className="brand-story__caption">Nilgiris Hills &middot; Tamil Nadu</span>
          </div>
        </Reveal>

        <Reveal delay={120} className="brand-story__content">
          <span className="eyebrow">Our Story</span>
          <h2 id="brand-story-heading" className="brand-story__title">
            Rooted in Nature. Grown with Care.
          </h2>
          <p className="brand-story__text">
            From the beautiful hills of the Nilgiris, Bugiri Naturals brings you closer to nature
            through fresh flowers, wholesome fruits, and naturally sourced powders.
          </p>

          <div className="brand-story__divider" aria-hidden="true" />
          <p className="brand-story__note">Soil to Soul &middot; Naturally Inspired</p>

          <Link to="/our-story" className="btn btn--primary">
            <span>Our Story</span>
            <ArrowRight size={16} strokeWidth={1.9} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
