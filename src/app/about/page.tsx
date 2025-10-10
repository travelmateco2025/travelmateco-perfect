import { Metadata } from 'next';
import Link from 'next/link';
import { Instagram, ArrowRight, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Travel Mate Co and our mission to create premium travel accessories for the modern traveler.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 py-20">
        <div className="container">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About Travel Mate Co
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Discover the story behind our premium travel accessories and our commitment to enhancing your travel experience.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe that travel should be seamless, secure, and stylish. Our mission is to create premium travel accessories that enhance every journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-600">
                To become the leading brand for premium travel accessories, trusted by travelers worldwide for quality and innovation.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-2xl">💎</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality First</h3>
              <p className="text-gray-600">
                Every product is crafted with attention to detail, using premium materials and innovative design principles.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-2xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Global Impact</h3>
              <p className="text-gray-600">
                We&apos;re committed to making travel safer and more organized for adventurers around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at Travel Mate Co.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-2xl">🛡️</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Security</h3>
              <p className="text-gray-600 text-sm">
                Protecting your personal information with advanced RFID technology.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-2xl">📦</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Organization</h3>
              <p className="text-gray-600 text-sm">
                Smart design that keeps your essentials organized and accessible.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-2xl">✨</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Elegance</h3>
              <p className="text-gray-600 text-sm">
                Sophisticated design that complements your personal style.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-2xl">🔧</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600 text-sm">
                Continuously improving our products with new technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Founder */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Meet Our Founder
            </h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                <strong>Cristian Bordon</strong> - Founder & CEO
              </p>
              <p>
                Originally from Uruguay, Cristian brings 7 years of IT experience and 6 years as a chef to Travel Mate Co. 
                His passion for travel led him to create this business, combining his technical expertise with his culinary 
                background to develop innovative travel solutions.
              </p>
              <p>
                Cristian&apos;s journey from IT professional to chef to entrepreneur reflects his belief that travel accessories 
                should truly enhance the travel experience. His vision is to create accessories that make every journey 
                more organized, secure, and stylish.
              </p>
              <p>
                His passion for travel and understanding of what travelers need led him to create Travel Mate Co, 
                a brand dedicated to providing premium travel accessories that combine functionality with elegant design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="container">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Travel Better?
            </h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8">
              Join thousands of travelers who trust Travel Mate Co for their essential travel accessories.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/products"
                className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-primary-50 transition-colors"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              
              <Link
                href="https://www.instagram.com/travel_mate_co/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-glow hover:scale-105 transition-all duration-300"
              >
                <Instagram className="h-5 w-5" />
                <span>Follow Us on Instagram</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Have questions about our products? Want to collaborate? We&apos;d love to hear from you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary-700 transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>Contact Us</span>
              </Link>
              
              <Link
                href="/reviews"
                className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold border-2 border-primary-300 hover:border-primary-400 hover:bg-primary-50 transition-colors"
              >
                <span>Read Reviews</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}