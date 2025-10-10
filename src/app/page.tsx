import Hero from '@/components/Hero';
import ProductShowcase from '@/components/ProductShowcase';
import FeaturesGrid from '@/components/FeaturesGrid';
import StatsSection from '@/components/StatsSection';
import ReviewsCarousel from '@/components/ReviewsCarousel';
import Newsletter from '@/components/Newsletter';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <FeaturesGrid />
      <StatsSection />
      <ReviewsCarousel />
      <Newsletter />
      <CTA />
    </>
  );
}