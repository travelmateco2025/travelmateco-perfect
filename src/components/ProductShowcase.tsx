'use client';

import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/data/products';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Sparkles } from 'lucide-react';

export default function ProductShowcase() {
  return (
        <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-primary-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
        className="container text-center mb-16"
      >
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-full text-sm font-medium shadow-glow mb-6">
          <Sparkles className="h-4 w-4" />
          <span>Our Bestsellers</span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent">
            Travel Essentials
          </span>
          <br />
          <span className="text-gray-600">You&apos;ll Love</span>
        </h2>
        
        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover our most popular products, designed to make your travels smoother, safer, and more stylish.
        </p>
      </motion.div>

      <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              className="group bg-white/80 backdrop-blur-sm border border-primary-100 hover:border-primary-300 transition-all duration-300 rounded-3xl shadow-soft hover:shadow-medium hover:-translate-y-2"
            >
              <div className="p-6">
                <div className="relative mb-6">
                  <div className="bg-gradient-to-br from-primary-50 to-secondary-50 p-8 mb-4 rounded-2xl">
                    <div className="overflow-hidden rounded-lg">
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={300}
                            height={200}
                            className="w-full h-48 object-cover"
                            loading="lazy"
                            quality={80}
                            placeholder="blur"
                            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                          />
                    </div>
                  </div>
                  {product.badge && (
                    <div className="absolute top-2 left-2 bg-gradient-to-r from-accent-500 to-coral-500 text-white px-3 py-1 rounded-xl text-xs font-semibold shadow-glow-green">
                      {product.badge}
                    </div>
                  )}
                </div>
                
                <div className="space-y-4">
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors">
                        {product.shortName || product.name}
                      </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="space-y-2">
                    {product.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm text-gray-500">
                        <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                      <Link
                        href={product.amazonLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn block w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-3 px-6 text-center font-bold transition-all duration-300 hover:shadow-glow hover:scale-105 rounded-xl relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-secondary-700 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative flex items-center justify-center">
                          🛒 Shop Now on Amazon
                          <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center space-y-4"
        >
          <Link
            href="/products"
            className="group block w-full max-w-md mx-auto bg-gradient-to-r from-primary-600 to-primary-700 text-white py-4 px-6 text-center font-bold transition-all duration-300 hover:shadow-glow hover:scale-105 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-primary-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center justify-center text-lg">
              🛍️ Explore All Products
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          
          <Link
            href="https://www.instagram.com/travel_mate_co/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full max-w-md mx-auto bg-gradient-to-r from-accent-500 to-accent-600 text-white py-4 px-6 text-center font-bold transition-all duration-300 hover:shadow-glow-green hover:scale-105 rounded-2xl"
          >
            <span className="flex items-center justify-center text-lg">
              <Instagram className="mr-2 h-5 w-5" />
              📸 Follow Us
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}