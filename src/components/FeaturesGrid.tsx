'use client';

import { motion } from 'framer-motion';
import { Shield, Briefcase, Globe, Star } from 'lucide-react';
import { Feature } from '@/types';

const features: Feature[] = [
  {
    icon: <Shield className="h-8 w-8 text-primary-600" />,
    title: 'Advanced Security',
    description: 'RFID blocking technology protects your personal information from digital theft, ensuring peace of mind on every journey.'
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary-600" />,
    title: 'Smart Organization',
    description: 'Thoughtfully designed compartments and versatile packing solutions keep your essentials tidy and easily accessible.'
  },
  {
    icon: <Globe className="h-8 w-8 text-primary-600" />,
    title: 'Durable & Travel-Tested',
    description: 'Crafted from high-quality, resilient materials that withstand the rigors of frequent travel, ensuring longevity.'
  },
  {
    icon: <Star className="h-8 w-8 text-primary-600" />,
    title: 'Elegant & Modern Design',
    description: 'Our accessories blend functionality with sophisticated aesthetics, making you stand out with understated elegance.'
  }
];

export default function FeaturesGrid() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Travel Mate Co?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine innovative design with practical functionality to create travel accessories you can rely on.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-primary-300 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
