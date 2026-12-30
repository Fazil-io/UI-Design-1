import { Flower2, Leaf, Mountain, ShieldCheck } from 'lucide-react';
import { benefits } from '../data/benefits';
import { Reveal } from './Reveal';
import './WhyChoose.css';

const iconMap = {
  leaf: Leaf,
  mountain: Mountain,
  shield: ShieldCheck,
  flower: Flower2,
};

export function WhyChoose() {
  return (
    <section className="why-choose" aria-labelledby="why-choose-heading">
      <div className="container">
        <Reveal className="why-choose__header">
          <span className="eyebrow">The Bugiri Promise</span>
          <h2 id="why-choose-heading" className="why-choose__title">
            Why Choose Bugiri Naturals
          </h2>
        </Reveal>

        <div className="why-choose__grid">
          {benefits.map((benefit, idx) => {
            const Icon = iconMap[benefit.icon] || Leaf;
            return (
              <Reveal key={benefit.id} delay={idx * 80} className="why-choose__item">
                <span className="why-choose__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.65} />
                </span>
                <h3 className="why-choose__item-title">{benefit.title}</h3>
                <p className="why-choose__item-desc">{benefit.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
