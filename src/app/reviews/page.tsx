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
              What Our Customers Say
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Discover why thousands of travelers trust Travel Mate Co for their premium travel essentials.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Carousel */}
      <ReviewsCarousel />

      {/* All Reviews Grid */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              All Customer Reviews
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Read every review from our satisfied customers around the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                
                <blockquote className="text-gray-700 italic mb-4 leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">{review.author}</p>
                  {review.location && (
                    <p className="text-gray-600">{review.location}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-600">
        <div className="container">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Trusted by Travelers Worldwide
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">4.9/5</div>
                <div className="text-primary-100">Average Rating</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
                <div className="text-primary-100">Happy Customers</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">50K+</div>
                <div className="text-primary-100">Products Sold</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
