// src/app/components/Navbar.jsx
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { User, LogIn, UserPlus, ClipboardList, MapPin, Phone, Menu, X, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // New state for login status
  const dropdownRef = useRef(null);

  // In real app, you would check auth token or session here
  useEffect(() => {
    // Check if user is logged in (example: check localStorage or cookies)
    const checkAuth = () => {
      const token = localStorage.getItem('authToken'); // Example
      setIsLoggedIn(!!token);
    };
    
    checkAuth();
  }, []);

  const handleLogout = () => {
    // Implement logout logic here
    localStorage.removeItem('authToken'); // Example
    setIsLoggedIn(false);
    setUserDropdownOpen(false);
    // Redirect to home or login page if needed
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* COMPLETE HEADER - BOTH PORTIONS TOGETHER */}
      <header 
        className={`fixed w-[90%] left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 rounded-lg ${
          isScrolled 
            ? 'bg-white shadow-lg' 
            : 'bg-white/10 backdrop-blur-sm'
        }`}
        style={{
          top: isScrolled ? '0' : '20px',
        }}
      >

        {/* Portion 1: Logo + Nav + User - Top */}
        <div className="px-8 py-4">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-3 border transition-all duration-300 ${
                isScrolled 
                  ? 'bg-[#152543] border-gray-200' 
                  : 'bg-white/20 border-white/30'
              }`}>
                <span className={`font-bold text-xl transition-colors duration-300 ${
                  isScrolled ? 'text-white' : 'text-white'
                }`}>
                  CA
                </span>
              </div>
              <div>
                <h1 className={`text-2xl font-bold leading-none transition-colors duration-300 ${
                  isScrolled ? 'text-[#152543]' : 'text-white'
                }`}>
                  Construction
                </h1>
                <p className={`text-sm font-medium mt-1 transition-colors duration-300 ${
                  isScrolled ? 'text-gray-600' : 'text-white/80'
                }`}>
                  Adjudicators
                </p>
              </div>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {['Home', 'Nominate', 'Adjudicator', 'Blog', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={`/${item === 'Home' ? '' : item.toLowerCase()}`}
                  className={`font-medium text-[15px] tracking-wide transition-colors duration-300 ${
                    isScrolled 
                      ? 'text-[#152543] hover:text-[#C9A227]' 
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {item}
                </Link>
              ))}
            </nav>

            {/* User Icon */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className={`flex items-center justify-center rounded-full border transition-all duration-300 ${
                    isScrolled 
                      ? 'w-10 h-10 border-gray-200 hover:border-[#C9A227] hover:bg-gray-50' 
                      : 'w-12 h-12 border-white/30 hover:border-white hover:bg-white/10'
                  }`}
                >
                  <User className={`transition-colors duration-300 ${
                    isScrolled ? 'w-5 h-5 text-[#152543]' : 'w-6 h-6 text-white'
                  }`} />
                </button>

                {/* User Dropdown - Conditional Rendering */}
                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      ref={dropdownRef}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
                    >
                      <div className="p-4">
                        <div className="space-y-3">
                          {isLoggedIn ? (
                            // When user is logged in - Show Logout and User Data
                            <>
                              <Link
                                href="/user-data"
                                className="flex items-center w-full px-4 py-3 border border-[#152543] text-[#152543] rounded-lg font-medium hover:bg-gray-50 transition-colors"
                                onClick={() => setUserDropdownOpen(false)}
                              >
                                <ClipboardList className="w-5 h-5 mr-3" />
                                My Form Data
                              </Link>
                              
                              <button
                                onClick={handleLogout}
                                className="flex items-center w-full px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                              >
                                <LogOut className="w-5 h-5 mr-3" />
                                Logout
                              </button>
                            </>
                          ) : (
                            // When user is NOT logged in - Show Login/Signup
                            <>
                              <Link
                                href="/login"
                                className="flex items-center w-full px-4 py-3 bg-[#152543] text-white rounded-lg font-medium hover:bg-[#0F1A2F] transition-colors"
                                onClick={() => setUserDropdownOpen(false)}
                              >
                                <LogIn className="w-5 h-5 mr-3" />
                                Login
                              </Link>
                              
                              <Link
                                href="/signup"
                                className="flex items-center w-full px-4 py-3 border border-[#152543] text-[#152543] rounded-lg font-medium hover:bg-gray-50 transition-colors"
                                onClick={() => setUserDropdownOpen(false)}
                              >
                                <UserPlus className="w-5 h-5 mr-3" />
                                Sign Up
                              </Link>
                            </>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2"
              >
                {mobileMenuOpen ? (
                  <X className={`w-6 h-6 transition-colors duration-300 ${
                    isScrolled ? 'text-[#152543]' : 'text-white'
                  }`} />
                ) : (
                  <Menu className={`w-6 h-6 transition-colors duration-300 ${
                    isScrolled ? 'text-[#152543]' : 'text-white'
                  }`} />
                )}
              </button>
            </div>
          </div>
        </div>

        <hr />

        {/* Portion 2: Address Bar - Bottom */}
        {/* <div className={`px-8 py-3 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white border-b border-gray-100' 
            : 'bg-transparent'
        }`}>
          <div className={`flex items-center justify-center space-x-8 text-sm ${
            isScrolled ? 'text-gray-700' : 'text-white'
          }`}>
            <div className="flex items-center space-x-2">
              <MapPin className={`w-4 h-4 ${
                isScrolled ? 'text-[#152543]' : 'text-white'
              }`} />
              <span>22 Bishopsgate, London, EC2N 4BQ</span>
            </div>
            <div className={`font-medium ${
              isScrolled ? 'text-[#152543]' : 'text-white'
            }`}>
              Trusted Construction Expertise
            </div>
          </div>
        </div> */}

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:hidden border-t ${
                isScrolled 
                  ? 'bg-white border-gray-200' 
                  : 'bg-white/10 backdrop-blur-sm border-white/20'
              }`}
            >
              <div className="p-6 space-y-4">
                {['Home', 'Nominate', 'Adjudicator', 'Blog', 'Contact'].map((item) => (
                  <Link
                    key={item}
                    href={`/${item === 'Home' ? '' : item.toLowerCase()}`}
                    className={`block py-3 text-lg border-b ${
                      isScrolled 
                        ? 'text-[#152543] border-gray-200' 
                        : 'text-white border-white/20'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}