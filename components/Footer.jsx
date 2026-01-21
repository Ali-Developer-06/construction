// src/app/components/Footer.jsx
'use client';

import { motion } from 'framer-motion';
import { 
  Phone, Mail, MapPin, 
  Facebook, Twitter, Linkedin, Instagram,
  ArrowRight, Shield
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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

  return (
    <footer className="bg-[#152543] text-white">
      {/* Top Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left - Contact Info */}
            <div>
              <div className="mb-8">
                <Link href="/" className="inline-flex items-center space-x-3 group">
                  <motion.div 
                    whileHover={{ rotate: 5 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#C9A227] to-[#d4b240] flex items-center justify-center shadow-lg"
                  >
                    <Shield className="w-7 h-7 text-white" />
                  </motion.div>
                  <div>
                    <h2 className="text-2xl font-bold">Construction</h2>
                    <p className="text-white/70">Adjudicators</p>
                  </div>
                </Link>
              </div>
              
              <p className="text-white/70 mb-8 text-lg max-w-xl">
                Professional construction adjudication services with proven results. 
                Fast, fair, and transparent resolution for complex construction disputes.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-[#C9A227]" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Phone Number</p>
                    <p className="text-xl font-semibold">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-[#C9A227]" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Email Address</p>
                    <p className="text-xl font-semibold">info@constructionadjudicators.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#C9A227]" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Office Address</p>
                    <p className="text-xl font-semibold">123 Construction St, Suite 400</p>
                    <p className="text-white/70">New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Newsletter */}
            <div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
                <p className="text-white/70 mb-6">
                  Subscribe to our newsletter for the latest updates on construction law, 
                  adjudication processes, and industry insights.
                </p>
                
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full px-6 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                      required
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#C9A227]/30 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>{subscribed ? 'Subscribed!' : 'Subscribe to Newsletter'}</span>
                    {!subscribed && <ArrowRight className="w-5 h-5" />}
                  </motion.button>
                </form>
                
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-400 text-sm mt-4"
                  >
                    Thank you for subscribing to our newsletter!
                  </motion.p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom - Copyright */}
      <div className="bg-[#0F1A2F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-white/50 text-center md:text-left">
              <p>© {new Date().getFullYear()} Construction Adjudicators. All rights reserved.</p>
            </div>
            
            {/* Legal Links */}
            <div className="flex items-center space-x-8">
              <Link 
                href="/privacy" 
                className="text-white/70 hover:text-[#C9A227] transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms" 
                className="text-white/70 hover:text-[#C9A227] transition-colors text-sm"
              >
                Terms of Service
              </Link>
              <Link 
                href="/cookies" 
                className="text-white/70 hover:text-[#C9A227] transition-colors text-sm"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}