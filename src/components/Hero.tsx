'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Shield, Globe, Star, Instagram, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Modern Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%230ea5e9' fill-opacity='0.1'%3E%3Cpath d='M50 0L60 40L100 50L60 60L50 100L40 60L0 50L40 40Z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      <div className="container relative z-10 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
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
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-full text-sm font-medium shadow-glow"
              >
                <Sparkles className="h-4 w-4" />
                <span>Premium Travel Accessories</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
              >
                <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  Travel
                </span>
                <br />
                <span className="text-gray-600">Smarter</span>
                <br />
                <span className="bg-gradient-to-r from-accent-600 to-coral-600 bg-clip-text text-transparent">
                  Travel Safer
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl text-gray-600 leading-relaxed max-w-2xl"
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
              className="grid grid-cols-3 gap-4"
            >
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-primary-100 hover:shadow-medium transition-all duration-300">
                <div className="h-12 w-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-glow">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">RFID Protection</span>
              </div>
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-secondary-100 hover:shadow-medium transition-all duration-300">
                <div className="h-12 w-12 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-glow-purple">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">Global Shipping</span>
              </div>
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-accent-100 hover:shadow-medium transition-all duration-300">
                <div className="h-12 w-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-glow-green">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">Premium Quality</span>
              </div>
            </motion.div>

            {/* CTA Buttons - Modern Stack */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="space-y-4"
            >
              <Link
                href="/products"
                className="group block w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-2xl font-semibold text-center transition-all duration-300 hover:shadow-glow hover:scale-105"
              >
                <span className="flex items-center justify-center">
                  Explore Products
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link
                href="https://www.instagram.com/travel_mate_co/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-full bg-gradient-to-r from-accent-500 to-coral-500 text-white px-8 py-4 rounded-2xl font-semibold text-center transition-all duration-300 hover:shadow-glow-green hover:scale-105"
              >
                <span className="flex items-center justify-center">
                  <Instagram className="mr-2 h-5 w-5" />
                  Follow Us on Instagram
                </span>
              </Link>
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
              <Image
                src="/hero-product.jpg"
                alt="Travel Mate Co Premium Travel Accessories"
                width={600}
                height={400}
                className="w-full h-[500px] object-contain rounded-2xl"
              />
            </div>
            
            {/* Modern Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-sm border border-primary-200 p-4 rounded-2xl shadow-medium"
            >
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl flex items-center justify-center shadow-glow-green">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <span className="text-sm font-medium text-gray-700">RFID Safe</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-sm border border-coral-200 p-4 rounded-2xl shadow-medium"
            >
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl flex items-center justify-center shadow-glow-coral">
                  <span className="text-white text-sm font-bold">★</span>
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