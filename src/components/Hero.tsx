'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Shield, Globe, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-white overflow-hidden">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 leading-tight"
              >
                Travel{' '}
                <span className="text-gradient">Smarter</span>,{' '}
                <span className="text-gradient">Travel Safer</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-neutral-600 leading-relaxed max-w-2xl"
              >
                Premium travel accessories designed for the modern traveler. 
                RFID protection, smart organization, and elegant design for every journey.
              </motion.p>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-soft border border-neutral-100">
                <div className="h-10 w-10 rounded-lg bg-neutral-100 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-neutral-600" />
                </div>
                <span className="text-sm font-medium text-neutral-700">RFID Protection</span>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-soft border border-neutral-100">
                <div className="h-10 w-10 rounded-lg bg-neutral-100 flex items-center justify-center">
                  <Globe className="h-5 w-5 text-neutral-600" />
                </div>
                <span className="text-sm font-medium text-neutral-700">Global Shipping</span>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-soft border border-neutral-100">
                <div className="h-10 w-10 rounded-lg bg-neutral-100 flex items-center justify-center">
                  <Star className="h-5 w-5 text-neutral-600" />
                </div>
                <span className="text-sm font-medium text-neutral-700">Premium Quality</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/products"
                className="btn-primary inline-flex items-center justify-center"
              >
                Explore Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="https://www.instagram.com/travel_mate_co/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center"
              >
                Follow on Instagram
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
              <Image
                src="/hero-product.jpg"
                alt="Travel Mate Co Premium Travel Accessories"
                width={600}
                height={400}
                className="w-full h-[400px] md:h-[500px] object-contain rounded-3xl shadow-strong bg-white p-8"
              />
            </div>
            
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 card p-4"
            >
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-green-100 flex items-center justify-center">
                  <span className="text-green-600 text-sm font-bold">✓</span>
                </div>
                <span className="text-sm font-medium text-neutral-700">RFID Safe</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-6 -left-6 card p-4"
            >
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-bold">★</span>
                </div>
                <span className="text-sm font-medium text-neutral-700">Premium Quality</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}