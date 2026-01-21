// src/app/components/Navbar.jsx
'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone, FileText, Users, Home, BookOpen, Mail } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Nominate', href: '/nominate', icon: FileText },
  { name: 'Adjudicator', href: '/adjudicator', icon: Users },
  { name: 'Blog', href: '/blog', icon: BookOpen },
  { name: 'Contact', href: '/contact', icon: Mail },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('/');

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set active link based on current path
  useEffect(() => {
    setActiveLink(window.location.pathname);
  }, []);

  return (
    <>
      {/* Main Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-sm py-3' 
          : 'bg-white py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo - Left Side */}
            <Link 
              href="/" 
              className="flex items-center space-x-3 group"
            >
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className={`relative transition-all duration-300 ${
                  scrolled ? 'w-10 h-10' : 'w-12 h-12'
                }`}
              >
                <div className="absolute inset-0 bg-[#152543] rounded-lg shadow-md"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-lg tracking-tight">CA</span>
                </div>
              </motion.div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-[#152543] leading-tight tracking-tight">
                  Construction
                </h1>
                <p className="text-sm text-gray-600 font-medium tracking-wide">
                  Adjudicators
                </p>
              </div>
            </Link>

            {/* Desktop Navigation - Center */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative flex flex-col items-center px-5 py-2 transition-all duration-300 group ${
                      activeLink === item.href
                        ? 'text-[#152543]'
                        : 'text-gray-600 hover:text-[#152543]'
                    }`}
                    onClick={() => setActiveLink(item.href)}
                  >
                    <div className={`flex items-center space-x-2 ${
                      activeLink === item.href ? 'font-semibold' : 'font-medium'
                    }`}>
                      <Icon className={`w-4 h-4 transition-colors ${
                        activeLink === item.href ? 'text-[#C9A227]' : 'text-gray-400 group-hover:text-[#C9A227]'
                      }`} />
                      <span className="text-sm tracking-wide">{item.name}</span>
                    </div>
                    
                    {activeLink === item.href ? (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-[#C9A227] rounded-full"
                      />
                    ) : (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-[#C9A227] rounded-full group-hover:w-3/4 transition-all duration-300"></div>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA Button - Right Side */}
            <div className="hidden lg:flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/contact"
                  className="bg-[#152543] text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 group hover:bg-[#0F1A2F] transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <Phone className="w-4 h-4" />
                  <span>Get Consultation</span>
                </Link>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-[#152543]" />
              ) : (
                <Menu className="w-6 h-6 text-[#152543]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-4 rounded-lg transition-all ${
                      activeLink === item.href
                        ? 'bg-[#152543] text-white'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => {
                      setActiveLink(item.href);
                      setIsOpen(false);
                    }}
                  >
                    <Icon className={`w-5 h-5 ${
                      activeLink === item.href ? 'text-white' : 'text-gray-400'
                    }`} />
                    <span className={`font-medium ${
                      activeLink === item.href ? 'text-white' : 'text-gray-700'
                    }`}>{item.name}</span>
                    {activeLink === item.href && (
                      <div className="ml-auto w-2 h-2 rounded-full bg-[#C9A227]"></div>
                    )}
                  </Link>
                );
              })}

              {/* Mobile CTA */}
              <div className="mt-4 px-4">
                <Link
                  href="/contact"
                  className="block w-full bg-[#152543] text-white text-center py-4 rounded-lg font-bold hover:bg-[#0F1A2F] transition-colors flex items-center justify-center space-x-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Phone className="w-5 h-5" />
                  <span>Schedule Consultation</span>
                </Link>
                <div className="mt-4 text-center text-sm text-gray-500">
                  <div className="flex items-center justify-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Spacer for fixed nav */}
      <div className={`h-20 transition-all duration-300 ${scrolled ? 'h-16' : ''}`} />
    </>
  );
}