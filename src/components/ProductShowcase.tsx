'use client';

import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/data/products';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram } from 'lucide-react';

export default function ProductShowcase() {
  return (
    <section className="py-20 bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
        className="container text-center mb-16"
      >
        <div className="inline-flex items-center space-x-2 bg-black text-white px-4 py-2 rounded-none text-sm font-medium mb-6">
          <span>✨</span>
          <span>Our Bestsellers</span>
        </div>
        
        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-black">
          Travel Essentials
          <br />
          <span className="text-gray-400">You&apos;ll Love</span>
        </h2>
        
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover our most popular products, designed to make your travels smoother, safer, and more stylish.
        </p>
      </motion.div>

      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              className="group bg-white border border-gray-200 hover:border-black transition-all duration-300"
            >
              <div className="p-6">
                <div className="relative mb-6">
                  <div className="bg-gray-100 p-8 mb-4">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={300}
                      height={200}
                      className="w-full h-48 object-contain"
                    />
                  </div>
                  {product.badge && (
                    <div className="absolute top-2 left-2 bg-black text-white px-3 py-1 text-xs font-semibold">
                      {product.badge}
                    </div>
                  )}
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-black group-hover:text-gray-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="space-y-2">
                    {product.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm text-gray-500">
                        <div className="w-1 h-1 bg-black rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    href={product.amazonLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn block w-full bg-black text-white py-3 px-6 text-center font-semibold transition-all duration-300 hover:bg-gray-800"
                  >
                    <span className="flex items-center justify-center">
                      View on Amazon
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
            className="group block w-full max-w-md mx-auto bg-white text-black py-4 px-6 border-2 border-black text-center font-semibold transition-all duration-300 hover:bg-black hover:text-white"
          >
            <span className="flex items-center justify-center">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          
          <Link
            href="https://www.instagram.com/travel_mate_co/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full max-w-md mx-auto bg-black text-white py-4 px-6 text-center font-semibold transition-all duration-300 hover:bg-gray-800"
          >
            <span className="flex items-center justify-center">
              <Instagram className="mr-2 h-5 w-5" />
              Follow Us on Instagram
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}