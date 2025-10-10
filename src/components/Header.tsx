'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Globe } from 'lucide-react';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3">
          <div className="relative">
            <Image
              src="/logo.png"
              alt="Travel Mate Co Logo"
              width={40}
              height={40}
              className="h-10 w-10 object-contain rounded-xl shadow-soft border border-neutral-200 hover:border-neutral-300 transition-all duration-300 hover:scale-105"
            />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100 opacity-30"></div>
          </div>
          <span className="font-bold text-xl text-neutral-900">Travel Mate Co</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {siteConfig.mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors px-3 py-2 rounded-lg hover:bg-neutral-50"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={() => {
              const googleTranslateElement = document.getElementById('google_translate_element');
              if (googleTranslateElement) {
                googleTranslateElement.click();
              }
            }}
            className="flex items-center space-x-1 text-sm text-neutral-600 hover:text-neutral-900 transition-colors px-3 py-2 rounded-lg hover:bg-neutral-50"
          >
            <Globe className="h-4 w-4" />
            <span>Translate</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-16 left-0 right-0 bg-white border-b shadow-lg transition-all duration-300 ease-in-out',
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        <nav className="container py-4">
          <div className="space-y-4">
            {siteConfig.mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
              >
                {item.title}
              </Link>
            ))}
            <button
              onClick={() => {
                const googleTranslateElement = document.getElementById('google_translate_element');
                if (googleTranslateElement) {
                  googleTranslateElement.click();
                }
                setIsMenuOpen(false);
              }}
              className="flex items-center space-x-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
            >
              <Globe className="h-4 w-4" />
              <span>Translate</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
