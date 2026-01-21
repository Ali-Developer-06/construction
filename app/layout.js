'use client';

import { useEffect } from 'react';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';

export default function RootLayout({ children }) {
  // Back to Top button functionality
  useEffect(() => {
    const handleScroll = () => {
      const backToTop = document.getElementById('backToTop');
      if (backToTop) {
        if (window.scrollY > 300) {
          backToTop.style.opacity = '1';
          backToTop.style.visibility = 'visible';
        } else {
          backToTop.style.opacity = '0';
          backToTop.style.visibility = 'hidden';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Metadata tags directly in head */}
        <title>Construction Adjudicators | Professional Dispute Resolution</title>
        <meta name="description" content="Expert construction adjudication services with modern solutions" />
        <meta name="keywords" content="construction adjudication, dispute resolution, construction law, arbitration" />
        <meta name="author" content="Construction Adjudicators" />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:url" content="https://www.constructionadjudicators.com" />
        <meta property="og:title" content="Construction Adjudicators" />
        <meta property="og:description" content="Professional construction dispute resolution services" />
        <meta property="og:site_name" content="Construction Adjudicators" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Construction Adjudicators" />
        <meta name="twitter:description" content="Professional construction dispute resolution services" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#152543" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="relative overflow-x-hidden bg-white text-gray-900 font-sans antialiased">
        {/* Custom Cursor for entire site */}
        <CustomCursor />
        
        {/* Navigation */}
        <Navbar />
        
        {/* Main Content */}
        <main className="min-h-screen">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* Back to Top Button */}
        <button
          id="backToTop"
          onClick={scrollToTop}
          className="fixed bottom-10 right-6 z-40 bg-[#152543] text-white p-3 rounded-full shadow-2xl hover:bg-[#0F1A2F] transition-all duration-300 opacity-0 invisible hover:scale-110"
          aria-label="Back to top">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
          </svg>
        </button>
      </body>
    </html>
  );
}