import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import storyNilgiris from '../assets/story-nilgiris.jpg';
import { WhyChoose } from '../components/WhyChoose';
import { Reveal } from '../components/Reveal';
import './SubPage.css';

export function StoryPage() {
  return (
    <div className="subpage">
      <section className="subpage__hero">
        <div className="container">
          <span className="eyebrow">Bugiri Naturals &middot; Soil to Soul</span>
          <h1 className="subpage__title">Rooted in Nature. Grown with Care.</h1>
          <p className="subpage__lead">
            From the beautiful hills of the Nilgiris, Bugiri Naturals brings you closer to nature
            through fresh flowers, wholesome fruits, and naturally sourced powders.
          </p>
        </div>
      </section>

      <section className="subpage__section">
        <div className="container story-split">
          <Reveal className="story-split__media">
            <img
              src={storyNilgiris}
              alt="Rolling tea plantations and misty peaks of the Nilgiris hills in Tamil Nadu"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
          <Reveal delay={100} className="story-split__body">
            <h2>Inspired by the Nilgiris</h2>
            <p>
              Nestled in Tamil Nadu, the Nilgiris hills are shaped by cool mountain air, misty
              mornings, and verdant slopes. Bugiri Naturals celebrates this natural setting through
              three focused collections: Bugiri Flora, Bugiri Fresh, and Bugiri Powders.
            </p>
            <p>
              Our Soil to Soul philosophy reflects a quiet commitment to authenticity—respecting
              natural ingredients, freshness, and thoughtful presentation in everything we share.
            </p>
            <div className="story-split__actions">
              <Link to="/flora" className="btn btn--primary">
                <span>Explore Flora</span>
                <ArrowRight size={16} strokeWidth={1.85} />
              </Link>
              <Link to="/contact" className="btn btn--outline">
                <span>Get in Touch</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyChoose />
    </div>
  );
}
