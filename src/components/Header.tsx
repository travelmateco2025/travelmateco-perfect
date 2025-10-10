'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Instagram } from 'lucide-react';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary-100">
        <div className="container flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-3 group"
            aria-label="Travel Mate Co - Go to homepage"
          >
            <div className="relative">
              <Image
                src="/logo.png"
                alt="Travel Mate Co Logo"
                width={32}
                height={32}
                className="h-6 w-6 sm:h-8 sm:w-8 object-contain rounded-xl shadow-soft border border-primary-200 group-hover:border-primary-400 transition-all duration-300"
              />
            </div>
            <span className="font-bold text-sm sm:text-lg bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Travel Mate Co
            </span>
          </Link>

          {/* Desktop Navigation - Minimal */}
          <nav className="hidden md:flex items-center space-x-8" role="navigation" aria-label="Main navigation">
            <Link
              href="/products"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors px-3 py-2 rounded-xl hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Products
            </Link>
            <Link
              href="/reviews"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors px-3 py-2 rounded-xl hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Reviews
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors px-3 py-2 rounded-xl hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors px-3 py-2 rounded-xl hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Instagram Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="https://www.instagram.com/travel_mate_co/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-gradient-to-r from-accent-500 to-coral-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:shadow-glow-green transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="h-4 w-4" />
              <span>Follow Us</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-600 hover:text-black transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu - Full Screen */}
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 z-40 bg-gradient-to-br from-gray-50 to-white transition-all duration-300 ease-in-out',
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
        aria-hidden={!isMenuOpen}
      >
        <div className="container pt-20 pb-8 h-full flex flex-col">
          <div className="flex-1 flex flex-col justify-center">
            {/* Logo Section */}
            <div className="text-center mb-16">
              <div className="relative inline-block mb-6">
                <div className="relative">
                  <Image
                    src="/logo.png"
                    alt="Travel Mate Co Logo"
                    width={80}
                    height={80}
                    className="h-20 w-20 object-contain mx-auto rounded-2xl shadow-lg border-2 border-primary-200"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 opacity-30"></div>
                </div>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-2">
                Travel Mate Co
              </h2>
              <p className="text-gray-600 text-sm">Premium Travel Accessories</p>
            </div>
            
            {/* Navigation Links */}
            <nav className="space-y-2 mb-12" role="navigation" aria-label="Mobile navigation">
              {siteConfig.mainNav.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-xl font-medium text-gray-700 hover:text-primary-600 transition-all duration-300 py-4 px-6 rounded-2xl hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                  >
                    {item.title}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Follow Us Button */}
            <motion.div 
              className="px-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link
                href="https://www.instagram.com/travel_mate_co/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center space-x-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white py-4 px-8 text-lg font-semibold rounded-2xl hover:shadow-glow-green hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-6 w-6" />
                <span>Follow Us on Instagram</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}