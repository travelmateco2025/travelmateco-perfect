import { Metadata } from 'next';
import ReviewsCarousel from '@/components/ReviewsCarousel';
import { reviews } from '@/data/reviews';

export const metadata: Metadata = {
  title: 'Customer Reviews',
  description: 'Read authentic reviews from travelers who trust Travel Mate Co for their essential travel accessories.',
};

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 py-20">
        <div className="container">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Customer Reviews
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              We're collecting authentic reviews from our customers.
            </p>
          </div>
        </div>
      </section>

      {/* Coming Soon Message */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <div className="bg-primary-50 rounded-2xl p-12 border border-primary-100">
              <div className="text-6xl mb-6">📝</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Reviews Coming Soon
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We're a new brand and are currently collecting authentic reviews from our customers. 
                Check back soon to see what travelers are saying about our premium travel accessories!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/products" 
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors"
                >
                  View Our Products
                </a>
                <a 
                  href="https://www.amazon.com/s?me=A19VHZ58R2U6EO" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl border-2 border-primary-600 hover:bg-primary-50 transition-colors"
                >
                  Visit Our Amazon Store
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
