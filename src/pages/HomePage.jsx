import { Hero } from '../components/Hero';
import { BrandStory } from '../components/BrandStory';
import { WhyChoose } from '../components/WhyChoose';
import { FeaturedCategories } from '../components/FeaturedCategories';
import { Newsletter } from '../components/Newsletter';

export function HomePage() {
  return (
    <>
      <Hero />
      <BrandStory />
      <WhyChoose />
      <FeaturedCategories />
      <Newsletter />
    </>
  );
}
