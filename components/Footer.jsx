// src/app/components/Footer.jsx
'use client';

import { motion } from 'framer-motion';
import { 
  Phone, Mail, MapPin, 
  Facebook, Twitter, Linkedin, Instagram,
  ArrowRight, Shield, Menu, X
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // Handle subscription logic here
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  ];

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Nominate', href: '/nominate' },
    { name: 'Adjudicator', href: '/adjudicator' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const serviceLinks = [
    { name: 'Construction Disputes', href: '/services/disputes' },
    { name: 'Mediation Services', href: '/services/mediation' },
    { name: 'Expert Witness', href: '/services/expert-witness' },
    { name: 'Contract Review', href: '/services/contract-review' },
    { name: 'Training & Seminars', href: '/services/training' },
  ];

  return (
    <footer className="bg-[#152543] text-white">
      {/* Top Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left - Logo & Description */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Brand Info */}
                <div>
                  <div className="mb-6">
                    <Link href="/" className="inline-flex items-center space-x-3 group">
                      <motion.div 
                        whileHover={{ rotate: 5 }}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#C9A227] to-[#d4b240] flex items-center justify-center shadow-lg"
                      >
                        <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </motion.div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold">Construction</h2>
                        <p className="text-white/70 text-sm sm:text-base">Adjudicators</p>
                      </div>
                    </Link>
                  </div>
                  
                  <p className="text-white/70 mb-6 text-sm sm:text-base md:text-lg md:max-w-xl">
                    Professional construction adjudication services with proven results. 
                    Fast, fair, and transparent resolution for complex construction disputes.
                  </p>
                  
                  {/* Social Links */}
                  <div className="flex space-x-4 mb-6">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9A227] hover:text-[#152543] transition-all duration-300 group"
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5 sm:w-6 sm:h-6 group-hover:text-[#152543]" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Quick Links & Services - Mobile Accordion */}
                <div>
                  {/* Mobile Menu Button */}
                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="lg:hidden w-full flex items-center justify-between py-3 px-4 bg-white/10 rounded-lg mb-4"
                  >
                    <span className="font-medium">Quick Links</span>
                    {mobileMenuOpen ? (
                      <X className="w-5 h-5" />
                    ) : (
                      <Menu className="w-5 h-5" />
                    )}
                  </button>

                  {/* Navigation Links */}
                  <div className={`lg:block ${mobileMenuOpen ? 'block' : 'hidden lg:block'}`}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-lg font-bold mb-4 text-[#C9A227]">Navigation</h3>
                        <ul className="space-y-3">
                          {navLinks.map((link) => (
                            <li key={link.name}>
                              <Link 
                                href={link.href}
                                className="text-white/70 hover:text-[#C9A227] transition-colors text-sm sm:text-base block py-1"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {link.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold mb-4 text-[#C9A227]">Our Services</h3>
                        <ul className="space-y-3">
                          {serviceLinks.map((link) => (
                            <li key={link.name}>
                              <Link 
                                href={link.href}
                                className="text-white/70 hover:text-[#C9A227] transition-colors text-sm sm:text-base block py-1"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {link.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Info & Newsletter */}
            <div className="lg:col-span-1">
              {/* Newsletter Section */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 mb-6 lg:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4">Stay Updated</h3>
                <p className="text-white/70 mb-6 text-sm sm:text-base">
                  Subscribe for construction law updates and industry insights.
                </p>
                
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent text-sm sm:text-base"
                      required
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#C9A227]/30 transition-all flex items-center justify-center space-x-2 text-sm sm:text-base"
                  >
                    <span>{subscribed ? 'Subscribed!' : 'Subscribe'}</span>
                    {!subscribed && <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </motion.button>
                </form>
                
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-400 text-xs sm:text-sm mt-4"
                  >
                    Thank you for subscribing!
                  </motion.p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom - Copyright */}
      <div className="bg-[#0F1A2F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-white/50 text-center md:text-left order-2 md:order-1">
              <p className="text-xs sm:text-sm">
                © {new Date().getFullYear()} Construction Adjudicators. All rights reserved.
              </p>
            </div>
            
            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 order-1 md:order-2">
              <Link 
                href="/privacy" 
                className="text-white/70 hover:text-[#C9A227] transition-colors text-xs sm:text-sm"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms" 
                className="text-white/70 hover:text-[#C9A227] transition-colors text-xs sm:text-sm"
              >
                Terms of Service
              </Link>
              <Link 
                href="/cookies" 
                className="text-white/70 hover:text-[#C9A227] transition-colors text-xs sm:text-sm"
              >
                Cookie Policy
              </Link>
              <Link 
                href="/sitemap" 
                className="text-white/70 hover:text-[#C9A227] transition-colors text-xs sm:text-sm"
              >
                Sitemap
              </Link>
              <Link 
                href="/accessibility" 
                className="text-white/70 hover:text-[#C9A227] transition-colors text-xs sm:text-sm"
              >
                Accessibility
              </Link>
            </div>
          </div>

          {/* Certification Note - Mobile Only */}
          <div className="mt-4 pt-4 border-t border-white/10 text-center lg:hidden">
            <p className="text-white/50 text-xs">
              Certified by International Construction Adjudication Association (ICAA)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}