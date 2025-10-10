'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Instagram } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Elevate Your Travel Experience?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of satisfied travelers who trust Travel Mate Co for their premium travel essentials.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Explore Our Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              
              <Link
                href="https://www.instagram.com/travel_mate_co/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 border-2 border-primary-500 text-primary-200 font-semibold rounded-lg hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Instagram className="mr-2 h-5 w-5" />
                Follow Us on Instagram
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
