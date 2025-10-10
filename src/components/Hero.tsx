'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Shield, Globe, Star, Sparkles, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary-200 rounded-full opacity-20 animate-bounce-gentle"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-accent-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-12 h-12 bg-warm-200 rounded-full opacity-20 animate-bounce-gentle"></div>
      </div>

      <div className="container relative z-10 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-secondary-100 px-4 py-2 rounded-full text-sm font-medium text-primary-700"
              >
                <Sparkles className="h-4 w-4" />
                <span>Premium Travel Accessories</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              >
                <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent">
                  Travel
                </span>
                <br />
                <span className="text-gray-800">
                  Smarter
                </span>
                <br />
                <span className="bg-gradient-to-r from-accent-600 via-warm-500 to-primary-600 bg-clip-text text-transparent">
                  Travel Safer
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl text-gray-600 leading-relaxed max-w-2xl"
              >
                Discover our premium collection of travel accessories designed to make every journey more secure, organized, and stylish.
              </motion.p>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div className="flex items-center space-x-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft border border-primary-100 hover:shadow-medium transition-all duration-300">
                <div className="h-10 w-10 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-primary-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">RFID Protection</span>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft border border-secondary-100 hover:shadow-medium transition-all duration-300">
                <div className="h-10 w-10 rounded-xl bg-secondary-100 flex items-center justify-center">
                  <Globe className="h-5 w-5 text-secondary-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Global Shipping</span>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft border border-accent-100 hover:shadow-medium transition-all duration-300">
                <div className="h-10 w-10 rounded-xl bg-accent-100 flex items-center justify-center">
                  <Star className="h-5 w-5 text-accent-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Premium Quality</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:shadow-glow hover:scale-105"
              >
                <span>Explore Products</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="https://www.instagram.com/travel_mate_co/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center bg-white text-gray-700 px-8 py-4 rounded-2xl font-semibold border-2 border-primary-200 transition-all duration-300 hover:border-primary-400 hover:bg-primary-50 hover:scale-105"
              >
                <Heart className="mr-2 h-5 w-5 group-hover:text-red-500 transition-colors" />
                <span>Follow Us</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <Image
                src="/hero-product.jpg"
                alt="Travel Mate Co Premium Travel Accessories"
                width={600}
                height={400}
                className="w-full h-[400px] md:h-[500px] object-contain rounded-4xl shadow-strong bg-white p-8"
              />
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full animate-bounce-gentle"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-accent-400 to-warm-400 rounded-full animate-float"></div>
            </div>
            
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-medium p-4 border border-primary-100"
            >
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-xl bg-accent-100 flex items-center justify-center">
                  <span className="text-accent-600 text-sm font-bold">✓</span>
                </div>
                <span className="text-sm font-medium text-gray-700">RFID Safe</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-medium p-4 border border-secondary-100"
            >
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-xl bg-warm-100 flex items-center justify-center">
                  <span className="text-warm-600 text-sm font-bold">★</span>
                </div>
                <span className="text-sm font-medium text-gray-700">Premium Quality</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}