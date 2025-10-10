'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Shield, Globe, Star, Instagram, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Modern Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%230ea5e9' fill-opacity='0.1'%3E%3Cpath d='M50 0L60 40L100 50L60 60L50 100L40 60L0 50L40 40Z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

          <div className="container relative z-10 pt-20 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="inline-flex items-center space-x-2 bg-gray-800 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm font-medium shadow-soft"
                  >
                <Sparkles className="h-4 w-4" />
                <span>Premium Travel Accessories</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight"
              >
                <span className="bg-gradient-to-r from-gray-700 to-gray-600 bg-clip-text text-transparent">
                  Travel
                </span>
                <br />
                <span className="text-gray-500">Smarter</span>
                <br />
                <span className="bg-gradient-to-r from-gray-600 to-gray-500 bg-clip-text text-transparent">
                  Safer & in style
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl"
              >
                Premium travel accessories designed for the modern traveler. 
                RFID protection, smart organization, and elegant design for every journey.
              </motion.p>
            </div>

            {/* Features - Modern Grid */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="grid grid-cols-3 gap-3 sm:gap-4"
                >
                  <motion.div 
                    className="text-center p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 hover:shadow-medium transition-all duration-300 hover:scale-105"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                <div className="h-12 w-12 bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-soft">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-600">RFID Protection</span>
              </motion.div>
              <motion.div 
                className="text-center p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 hover:shadow-medium transition-all duration-300 hover:scale-105"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="h-12 w-12 bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-soft">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-600">Global Shipping</span>
              </motion.div>
              <motion.div 
                className="text-center p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 hover:shadow-medium transition-all duration-300 hover:scale-105"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="h-12 w-12 bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-soft">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-600">Premium Quality</span>
              </motion.div>
            </motion.div>

            {/* CTA Buttons - Enhanced with Urgency */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="space-y-3"
                >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/products"
                  className="group block w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-8 py-4 rounded-2xl font-bold text-center transition-all duration-300 hover:shadow-glow relative overflow-hidden"
                >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-secondary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative flex items-center justify-center text-lg">
                      🛍️ Shop Now
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="https://www.instagram.com/travel_mate_co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block w-full bg-gradient-to-r from-accent-500 to-accent-600 text-white px-8 py-4 rounded-2xl font-bold text-center transition-all duration-300 hover:shadow-glow-green"
                >
                    <span className="flex items-center justify-center text-lg">
                      <Instagram className="mr-2 h-5 w-5" />
                      📸 Follow Us
                    </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Hero Image - Modern Layout */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-primary-50 to-secondary-50 rounded-3xl p-8 shadow-strong">
              <div className="overflow-hidden rounded-xl">
                    <Image
                      src="/hero-product.jpg"
                      alt="Travel Mate Co Premium Travel Accessories"
                      width={600}
                      height={400}
                      className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-contain"
                      priority
                      quality={85}
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                    />
              </div>
            </div>
            
            {/* Enhanced Floating Elements */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                scale: [1, 1.05, 1],
                rotate: [0, 2, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-md border-2 border-accent-200 p-4 rounded-2xl shadow-lg"
            >
              <div className="flex items-center space-x-2">
                <div className="h-10 w-10 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center shadow-glow-green">
                  <span className="text-white text-lg font-bold">✓</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">RFID Safe</div>
                  <div className="text-xs text-gray-500">100% Protected</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ 
                y: [0, 15, 0],
                scale: [1, 1.05, 1],
                rotate: [0, -2, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md border-2 border-secondary-200 p-4 rounded-2xl shadow-lg"
            >
              <div className="flex items-center space-x-2">
                <div className="h-10 w-10 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-xl flex items-center justify-center shadow-glow">
                  <span className="text-white text-lg font-bold">★</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">Premium Quality</div>
                  <div className="text-xs text-gray-500">5-Star Rated</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}