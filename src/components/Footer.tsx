import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Mail, ExternalLink, MapPin, Clock, Shield, Truck } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt="Travel Mate Co Logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain rounded-xl shadow-lg border-2 border-primary-200"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 opacity-20"></div>
              </div>
              <span className="font-bold text-xl">Travel Mate Co</span>
            </div>
            <p className="text-gray-400 text-sm">
              Premium travel accessories designed for the modern traveler. RFID protection, smart organization, and elegant design for every journey.
            </p>
            
            {/* Trust Indicators */}
            <div className="space-y-2 pt-4">
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <Shield className="h-4 w-4 text-green-400" />
                <span>RFID Protected</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <Truck className="h-4 w-4 text-blue-400" />
                <span>Free Shipping</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <nav className="space-y-2">
              {siteConfig.mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Products</h3>
            <nav className="space-y-2">
              <Link href="/products" className="block text-gray-400 hover:text-white transition-colors text-sm">
                All Products
              </Link>
              <Link href="/products#rfid" className="block text-gray-400 hover:text-white transition-colors text-sm">
                RFID Protection
              </Link>
              <Link href="/products#organization" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Organization
              </Link>
              <Link href="/products#security" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Travel Security
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4 text-primary-400" />
                <span className="text-sm">travelmateco2025@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Clock className="h-4 w-4 text-primary-400" />
                <span className="text-sm">Mon-Fri: 9AM-6PM EST</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="h-4 w-4 text-primary-400" />
                <span className="text-sm">Global Shipping</span>
              </div>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Connect</h3>
            <div className="space-y-3">
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="text-sm">Follow on Instagram</span>
              </a>
              <a
                href={siteConfig.links.amazon}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <ExternalLink className="h-5 w-5" />
                <span className="text-sm">Shop on Amazon</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span className="text-sm">Contact Us</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Travel Mate Co. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
