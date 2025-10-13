import Hero from '@/components/Hero';
import ProductShowcase from '@/components/ProductShowcase';
import FeaturesGrid from '@/components/FeaturesGrid';
// import AmazonReviewsCarousel from '@/components/AmazonReviewsCarousel';
import Newsletter from '@/components/Newsletter';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <FeaturesGrid />
      {/* <AmazonReviewsCarousel /> */}
      {/* Sección de reseñas oculta hasta tener reseñas reales */}
      <Newsletter />
      <CTA />
    </>
  );
}