'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Globe, Sparkles } from 'lucide-react';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-primary-100">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Image
                src="/logo.png"
                alt="Travel Mate Co Logo"
                width={36}
                height={36}
                className="h-9 w-9 object-contain rounded-2xl shadow-soft border border-primary-200 group-hover:border-primary-400 transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-50 opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Travel Mate Co
            </span>
          </Link>

          {/* Desktop Navigation - Simplified */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/products"
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors px-4 py-2 rounded-full hover:bg-primary-50"
            >
              Products
            </Link>
            <Link
              href="/reviews"
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors px-4 py-2 rounded-full hover:bg-primary-50"
            >
              Reviews
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors px-4 py-2 rounded-full hover:bg-primary-50"
            >
              About
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => {
                const googleTranslateElement = document.getElementById('google_translate_element');
                if (googleTranslateElement) {
                  googleTranslateElement.click();
                }
              }}
              className="flex items-center space-x-2 text-sm text-gray-600 hover:text-primary-600 transition-colors px-3 py-2 rounded-full hover:bg-primary-50"
            >
              <Globe className="h-4 w-4" />
              <span>Translate</span>
            </button>
            <Link
              href="https://www.instagram.com/travel_mate_co/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="h-4 w-4" />
              <span>Follow Us</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-xl text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-white/95 backdrop-blur-xl transition-all duration-300 ease-in-out',
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        <div className="container pt-20 pb-8">
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Image
                src="/logo.png"
                alt="Travel Mate Co Logo"
                width={60}
                height={60}
                className="h-15 w-15 object-contain rounded-3xl shadow-medium border border-primary-200 mx-auto mb-4"
              />
              <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Travel Mate Co
              </h2>
            </div>
            
            <nav className="space-y-4">
              {siteConfig.mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-lg font-medium text-gray-700 hover:text-primary-600 transition-colors py-3 px-4 rounded-2xl hover:bg-primary-50"
                >
                  {item.title}
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-primary-100">
              <button
                onClick={() => {
                  const googleTranslateElement = document.getElementById('google_translate_element');
                  if (googleTranslateElement) {
                    googleTranslateElement.click();
                  }
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-3 text-lg text-gray-700 hover:text-primary-600 transition-colors py-3 px-4 rounded-2xl hover:bg-primary-50 w-full"
              >
                <Globe className="h-5 w-5" />
                <span>Translate</span>
              </button>
              
              <Link
                href="https://www.instagram.com/travel_mate_co/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-3 px-4 rounded-2xl text-lg font-medium hover:shadow-glow transition-all duration-300 mt-4"
              >
                <Sparkles className="h-5 w-5" />
                <span>Follow Us on Instagram</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}