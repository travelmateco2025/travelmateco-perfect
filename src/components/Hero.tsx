'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Shield, Globe, Star, Instagram, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Modern Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Cpath d='M50 0L60 40L100 50L60 60L50 100L40 60L0 50L40 40Z'/%3E%3C/g%3E%3C/svg%3E")`,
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
                className="inline-flex items-center space-x-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium"
              >
                <span>✨</span>
                <span>Premium Travel Accessories</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
              >
                <span className="text-black">Travel</span>
                <br />
                <span className="text-gray-400">Smarter</span>
                <br />
                <span className="text-black">Travel Safer</span>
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
              <div className="text-center p-4">
                <div className="h-12 w-12 bg-black rounded-full flex items-center justify-center mx-auto mb-2">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">RFID Protection</span>
              </div>
              <div className="text-center p-4">
                <div className="h-12 w-12 bg-black rounded-full flex items-center justify-center mx-auto mb-2">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">Global Shipping</span>
              </div>
              <div className="text-center p-4">
                <div className="h-12 w-12 bg-black rounded-full flex items-center justify-center mx-auto mb-2">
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
                className="group block w-full bg-black text-white px-8 py-4 rounded-none font-semibold text-center transition-all duration-300 hover:bg-gray-800"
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
                className="group block w-full bg-white text-black px-8 py-4 rounded-none font-semibold border-2 border-black text-center transition-all duration-300 hover:bg-black hover:text-white"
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
            <div className="relative bg-gray-100 rounded-none p-8">
              <Image
                src="/hero-product.jpg"
                alt="Travel Mate Co Premium Travel Accessories"
                width={600}
                height={400}
                className="w-full h-[500px] object-contain"
              />
            </div>
            
            {/* Modern Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white border-2 border-black p-3"
            >
              <div className="flex items-center space-x-2">
                <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-sm font-medium">RFID Safe</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -bottom-4 -left-4 bg-white border-2 border-black p-3"
            >
              <div className="flex items-center space-x-2">
                <div className="h-6 w-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">★</span>
                </div>
                <span className="text-sm font-medium">Premium Quality</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}