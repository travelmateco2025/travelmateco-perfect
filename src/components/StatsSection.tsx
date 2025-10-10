'use client';

import { motion } from 'framer-motion';
import { Users, ShoppingBag, CalendarDays } from 'lucide-react';

const stats = [
  {
    icon: <Users className="h-10 w-10 text-primary-600" />,
    value: '10K+',
    label: 'Happy Customers'
  },
  {
    icon: <ShoppingBag className="h-10 w-10 text-primary-600" />,
    value: '50K+',
    label: 'Products Sold'
  },
  {
    icon: <CalendarDays className="h-10 w-10 text-primary-600" />,
    value: '7+',
    label: 'Years in Business'
  }
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-primary-600">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Travelers Worldwide
          </h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Join thousands of satisfied customers who trust Travel Mate Co for their premium travel essentials.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"
            >
              <div className="flex justify-center mb-6">
                <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center">
                  {stat.icon}
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-lg text-primary-100">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
