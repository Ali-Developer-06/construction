// src/app/page.jsx
'use client';

import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight, Shield, Clock, Award, CheckCircle, Users, FileText, Building, TrendingUp, Target, Zap, Globe, Play, File, Book, X, ExternalLink } from 'lucide-react';
import Link from 'next/link';

// Video Modal Component
const VideoModal = ({ isOpen, onClose, videoUrl }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-4xl bg-gray-900 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <div>
                <h3 className="text-xl font-bold text-white">What is Adjudication?</h3>
                <p className="text-gray-400">A comprehensive guide to construction adjudication</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Video Player */}
            <div className="aspect-video bg-black">
              <video 
                src={videoUrl} 
                autoPlay 
                controls 
                className="w-full h-full"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef();
  const isInView = useInView(ref, { once: true, threshold: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(Math.floor(end));
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);

      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function Home() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  
  // URLs for video and PDF
  const videoUrl = "https://video.wixstatic.com/video/046b9a_5f75ac2645464cdab00ce8c0d9444b64/720p/mp4/file.mp4";
  const pdfUrl = "https://5a965321-e942-428f-ada8-48b637e9bb5d.filesusr.com/ugd/046b9a_07310567b01049c8810609aa4055a3b8.pdf";
  
  // Background image for hero section (same as login page)
  const heroBackgroundImage = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80";
  
  const controls = useAnimation();
  const statsRef = useRef();
  const statsInView = useInView(statsRef, { once: true, threshold: 0.5 });

  useEffect(() => {
    if (statsInView) {
      controls.start('visible');
    }
  }, [controls, statsInView]);

  const statsVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const statItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      {/* Video Modal */}
      <VideoModal 
        isOpen={videoModalOpen} 
        onClose={() => setVideoModalOpen(false)} 
        videoUrl={videoUrl}
      />

      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBackgroundImage})`,
          }}
        >
          {/* Dark overlay with low opacity */}
          <div className="absolute inset-0 bg-[#152543]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        
        {/* Floating Glass Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#C9A227]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-tl from-[#152543]/20 to-transparent rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/20"
              >
                <Shield className="w-5 h-5 text-[#C9A227]" />
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
              >
                Resolving Construction
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="block text-[#C9A227] mt-2"
                >
                  Disputes with Expertise
                </motion.span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-lg text-white/80 mb-8 max-w-2xl"
              >
                Professional adjudication services for construction disputes. 
                Fast, fair, and legally sound resolutions to keep your projects on track.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <Link 
                  href="/nominate" 
                  className="relative overflow-hidden bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold group flex items-center justify-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#C9A227]/30 backdrop-blur-sm"
                >
                  <span className="relative z-10 flex items-center">
                    Nominate an Adjudicator
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#b08e20] to-[#C9A227] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                <Link 
                  href="/contact" 
                  className="relative overflow-hidden bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-lg group flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] border border-white/20"
                >
                  <span className="relative z-10">Free Consultation</span>
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
              </motion.div>
            </motion.div>
            
            {/* Right Side - Glass Hero Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-white">Why Choose Us</h3>
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Award className="w-8 h-8 text-[#C9A227]" />
                    </motion.div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { icon: Clock, text: 'Fast Resolution Timeline', delay: 0.1 },
                      { icon: Shield, text: 'Legally Sound Decisions', delay: 0.2 },
                      { icon: Users, text: 'Expert Adjudicators', delay: 0.3 },
                      { icon: Building, text: 'Industry Specialization', delay: 0.4 },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: item.delay }}
                        whileHover={{ x: 10 }}
                        className="flex items-center space-x-3 group cursor-default"
                      >
                        <motion.div 
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors"
                        >
                          <item.icon className="w-5 h-5 text-white" />
                        </motion.div>
                        <span className="text-white font-medium group-hover:text-[#C9A227] transition-colors">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="mt-8 pt-6 border-t border-white/20"
                  >
                    <Link 
                      href="/adjudicator" 
                      className="text-[#C9A227] font-semibold inline-flex items-center hover:text-white transition-colors group"
                    >
                      Meet Our Adjudicators
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center backdrop-blur-sm">
            <div className="w-1 h-3 bg-[#C9A227] rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Reference Website Cards Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50/50 to-white/50">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#152543] mb-3 sm:mb-4">
              Resources & Guides
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-lg sm:max-w-2xl mx-auto px-2">
              Essential resources for understanding construction adjudication
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Card 1: The Big Question: What is Adjudication? - VIDEO */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="group w-full"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg overflow-hidden h-full border border-gray-200 hover:shadow-xl sm:hover:shadow-2xl transition-all duration-300">
                <div className="p-4 sm:p-6 lg:p-8">
                  {/* Icon */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:from-blue-500/20 group-hover:to-blue-600/20 transition-all">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-blue-600" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#152543] mb-3 sm:mb-4">
                    The Big Question: What is Adjudication?
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">
                    Watch our comprehensive video explaining the adjudication process in construction disputes and how it can benefit your projects.
                  </p>
                  
                  {/* Video Thumbnail with Image */}
                  <div 
                    className="mb-4 sm:mb-6 rounded-lg sm:rounded-xl overflow-hidden bg-gray-900 aspect-video flex items-center justify-center group-hover:scale-[1.01] sm:group-hover:scale-[1.02] transition-transform duration-300 cursor-pointer relative"
                    onClick={() => setVideoModalOpen(true)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 to-blue-800/60"></div>
                    <div className="relative z-10 text-center px-2">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-white/90 flex items-center justify-center shadow-md sm:shadow-lg group-hover:scale-105 sm:group-hover:scale-110 transition-transform mx-auto mb-2 sm:mb-3 lg:mb-4">
                        <Play className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-blue-600" />
                      </div>
                      <p className="text-white font-medium text-xs sm:text-sm">Click to play video</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setVideoModalOpen(true)}
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group/link text-sm sm:text-base"
                  >
                    <span>Watch Video</span>
                    <ArrowRight className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 group-hover/link:translate-x-1 sm:group-hover/link:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Users' Guide to Adjudication - PDF (DIRECT LINK) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="group w-full"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg overflow-hidden h-full border border-gray-200 hover:shadow-xl sm:hover:shadow-2xl transition-all duration-300">
                <div className="p-4 sm:p-6 lg:p-8">
                  {/* Icon */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg sm:rounded-xl bg-gradient-to-br from-green-500/10 to-green-600/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:from-green-500/20 group-hover:to-green-600/20 transition-all">
                    <File className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-green-600" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#152543] mb-3 sm:mb-4">
                    Users' Guide to Adjudication
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">
                    Read our comprehensive guide covering everything you need to know about the adjudication process, from initiation to award.
                  </p>
                  
                  {/* PDF Preview */}
                  <div className="mb-4 sm:mb-6 rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-br from-green-500/10 to-green-600/10 p-4 sm:p-6">
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        <File className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-green-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 text-sm sm:text-base">Adjudication Guide</div>
                        <div className="text-xs sm:text-sm text-gray-500">39 Pages</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* DIRECT PDF LINK - No modal */}
                  <a 
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors group/link text-sm sm:text-base"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 group-hover/link:translate-x-1 sm:group-hover/link:translate-x-2 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Card 3: The Construction Contractual Handbook - BOOK */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5 }}
              className="group w-full sm:col-span-2 lg:col-span-1"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg overflow-hidden h-full border border-gray-200 hover:shadow-xl sm:hover:shadow-2xl transition-all duration-300">
                <div className="p-4 sm:p-6 lg:p-8">
                  {/* Icon */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#C9A227]/10 to-[#d4b240]/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:from-[#C9A227]/20 group-hover:to-[#d4b240]/20 transition-all">
                    <Book className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-[#C9A227]" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#152543] mb-3 sm:mb-4">
                    The Construction Contractual Handbook
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">
                    Purchase the definitive guide to construction contracts, clauses, and legal frameworks essential for every construction professional.
                  </p>
                  
                  {/* Book Preview */}
                  <div className="mb-4 sm:mb-6 rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-br from-[#152543]/10 to-[#1a2f5a]/10 p-4 sm:p-6 flex items-center space-x-3 sm:space-x-4 group-hover:bg-[#152543]/20 transition-all">
                    <div className="w-12 h-16 sm:w-14 sm:h-18 lg:w-16 lg:h-20 bg-gradient-to-br from-[#152543] to-[#1a2f5a] rounded shadow-md sm:shadow-lg flex items-center justify-center flex-shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-gray-800 text-sm sm:text-base truncate">Construction Handbook</div>
                      <div className="text-base sm:text-lg font-bold text-[#152543]">£89.99</div>
                    </div>
                  </div>
                  
                  <a 
                    href="https://www.cip-books.com/product/construction-contractual-handbook-5th-edition/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#C9A227] font-semibold hover:text-[#b08e20] transition-colors group/link text-sm sm:text-base"
                  >
                    <span>Buy Now</span>
                    <ExternalLink className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 group-hover/link:translate-x-0.5 sm:group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section ref={statsRef} className="py-20 bg-gradient-to-b from-white/50 to-gray-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={statsVariants}
            initial="hidden"
            animate={controls}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { value: 250, label: 'Cases Resolved', icon: TrendingUp },
              { value: 98, label: 'Success Rate', icon: Target },
              { value: 15, label: 'Years Experience', icon: Clock },
              { value: 50, label: 'Expert Adjudicators', icon: Users },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={statItemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 border border-gray-200"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#152543]/10 to-[#C9A227]/10 flex items-center justify-center mb-4">
                  <stat.icon className="w-8 h-8 text-[#152543]" />
                </div>
                <div className="text-4xl font-bold text-[#152543] mb-2">
                  <AnimatedCounter end={stat.value} duration={2} />
                  {stat.label === 'Success Rate' ? '%' : '+'}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section - FIXED SHADOWS */}
      <section className="py-20 bg-gradient-to-b from-gray-50/50 to-white/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full mb-4 border border-gray-200 shadow-sm">
              <span className="text-[#152543] font-medium">Our Expertise</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-4">
              Comprehensive Adjudication Solutions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tailored services designed specifically for construction industry disputes
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Adjudication Services',
                description: 'Expert resolution of construction disputes through formal adjudication process with legally binding decisions.',
                icon: FileText,
                features: ['Fast-track resolution', 'Legally binding', 'Industry expertise']
              },
              {
                title: 'Adjudicator Nomination',
                description: 'Access our network of qualified adjudicators specifically trained for construction disputes.',
                icon: Users,
                features: ['Qualified professionals', 'Impartial selection', 'Specialized experience']
              },
              {
                title: 'Legal Consultation',
                description: 'Professional guidance and risk assessment for construction disputes before they escalate.',
                icon: Shield,
                features: ['Free consultation', 'Expert advice', 'Risk mitigation']
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 h-full border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:border-gray-300">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#152543] to-[#1a2f5a] flex items-center justify-center mb-6 shadow-md">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#152543] mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#152543] group-hover:to-[#C9A227] transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center text-gray-700"
                      >
                        <div className="w-6 h-6 rounded-full bg-[#C9A227]/10 flex items-center justify-center mr-3">
                          <CheckCircle className="w-4 h-4 text-[#C9A227]" />
                        </div>
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  
                  {/* Button */}
                  <Link 
                    href={index === 0 ? '/adjudicator' : index === 1 ? '/nominate' : '/contact'}
                    className="inline-flex items-center text-[#152543] font-semibold mt-8 group/link"
                  >
                    <span className="group-hover/link:text-[#C9A227] transition-colors">Learn More</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                    </motion.div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview Section - FIXED TIMELINE LINE */}
      <section className="py-20 bg-gradient-to-b from-white/50 to-gray-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-[#C9A227]/10 px-4 py-2 rounded-full mb-4 border border-[#C9A227]/20 shadow-sm">
              <Zap className="w-5 h-5 text-[#C9A227]" />
              <span className="text-[#152543] font-medium">Our Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-4">
              Simple & Efficient Resolution
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A streamlined process designed for fast and fair dispute resolution
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line - FIXED VISIBILITY */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-gray-300 via-gray-400 to-gray-300 hidden lg:block z-0"></div>
            
            {/* Process Steps */}
            <div className="space-y-12 lg:space-y-0">
              {[
                { step: '01', title: 'Initial Consultation', desc: 'Free assessment of your case', icon: FileText },
                { step: '02', title: 'Adjudicator Selection', desc: 'Matching with qualified expert', icon: Users },
                { step: '03', title: 'Evidence Review', desc: 'Comprehensive case analysis', icon: Shield },
                { step: '04', title: 'Resolution & Award', desc: 'Final binding decision', icon: Award },
              ].map((process, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Step Content */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border border-gray-200 relative z-10"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#152543] text-white flex items-center justify-center font-bold text-lg shadow-md">
                          {process.step}
                        </div>
                        <process.icon className="w-8 h-8 text-[#152543]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#152543] mb-2">{process.title}</h3>
                      <p className="text-gray-600">{process.desc}</p>
                    </motion.div>
                  </div>
                  
                  {/* Step Dot */}
                  <div className="hidden lg:block relative">
                    <div className="w-6 h-6 rounded-full bg-white border-4 border-[#152543] shadow-lg z-20 relative"></div>
                  </div>
                  
                  {/* Empty space for alignment */}
                  <div className="lg:w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#152543]/90 via-[#1a2f5a]/90 to-[#0F1A2F]/90">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-12 lg:p-16 border border-white/20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Need Expert Adjudication?
                </h2>
                <p className="text-lg text-white/80 mb-8">
                  Contact us today for a free consultation and discover how we can help resolve your construction disputes efficiently.
                </p>
              </motion.div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    href="/contact" 
                    className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                  >
                    Get Free Consultation
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    href="/nominate" 
                    className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/30"
                  >
                    Nominate Adjudicator
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}