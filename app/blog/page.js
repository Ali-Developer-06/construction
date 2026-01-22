// src/app/blog/page.js
'use client';

import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Clock, Tag, Search, Filter, ChevronLeft, ChevronRight, BookOpen, TrendingUp, FileText, Shield } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

// Blog Posts Data
const blogPosts = [
  {
    id: 1,
    title: 'Understanding Construction Adjudication: A Comprehensive Guide',
    excerpt: 'Learn about the adjudication process and how it benefits construction disputes with our complete beginner\'s guide.',
    content: 'Adjudication has become the primary method for resolving construction disputes in the UK. This article covers the entire process from Notice of Adjudication to the final decision, explaining timelines, costs, and best practices for all parties involved.',
    author: 'John Bradley',
    date: '2024-01-15',
    readTime: '8 min',
    category: 'Adjudication Basics',
    tags: ['Adjudication', 'Construction Law', 'Dispute Resolution'],
    image: '/images/blog/adjudication-guide.jpg',
    featured: true
  },
  {
    id: 2,
    title: 'Recent Changes in Construction Law: What You Need to Know',
    excerpt: 'Stay updated with the latest legal developments affecting construction contracts and dispute resolution.',
    content: 'The construction industry has seen significant legal changes in recent years. This article summarizes the most important updates to construction law, including amendments to the Housing Grants Act and new case law affecting adjudication enforcement.',
    author: 'Sarah Mitchell',
    date: '2024-01-10',
    readTime: '6 min',
    category: 'Legal Updates',
    tags: ['Construction Law', 'Legal Updates', 'Legislation'],
    image: '/images/blog/legal-updates.jpg',
    featured: true
  },
  {
    id: 3,
    title: 'Choosing the Right Adjudicator for Your Construction Dispute',
    excerpt: 'Tips for selecting the most suitable adjudicator based on your specific case requirements and complexity.',
    content: 'Selecting the right adjudicator can significantly impact the outcome of your dispute. This guide explains how to match adjudicator expertise with your specific needs, considering factors like technical background, legal knowledge, and industry experience.',
    author: 'Robert Chen',
    date: '2024-01-05',
    readTime: '7 min',
    category: 'Practical Guide',
    tags: ['Adjudicator Selection', 'Best Practices', 'Dispute Management'],
    image: '/images/blog/choosing-adjudicator.jpg',
    featured: false
  },
  {
    id: 4,
    title: 'Common Mistakes in Construction Contracts and How to Avoid Them',
    excerpt: 'Identify and prevent costly errors in construction contracts before they lead to disputes.',
    content: 'Poorly drafted contracts are a leading cause of construction disputes. This article highlights the most common contractual mistakes and provides practical advice for creating clear, enforceable agreements that protect all parties.',
    author: 'Emma Wilson',
    date: '2023-12-20',
    readTime: '9 min',
    category: 'Contracts',
    tags: ['Contracts', 'Risk Management', 'Documentation'],
    image: '/images/blog/contract-mistakes.jpg',
    featured: false
  },
  {
    id: 5,
    title: 'The Role of Expert Witnesses in Construction Adjudication',
    excerpt: 'Understanding when and how to use expert witnesses effectively in dispute resolution.',
    content: 'Expert witnesses play a crucial role in complex construction disputes. This guide explains when to engage experts, how to prepare them for adjudication, and what to expect from their involvement in the process.',
    author: 'Michael Brown',
    date: '2023-12-15',
    readTime: '5 min',
    category: 'Expert Witness',
    tags: ['Expert Witness', 'Evidence', 'Technical Analysis'],
    image: '/images/blog/expert-witness.jpg',
    featured: false
  },
  {
    id: 6,
    title: 'Cost Management in Construction Dispute Resolution',
    excerpt: 'Strategies for controlling costs throughout the adjudication process.',
    content: 'Dispute resolution can be expensive, but proper cost management can significantly reduce expenses. This article provides practical tips for budgeting, controlling legal fees, and making cost-effective decisions during adjudication.',
    author: 'Lisa Thompson',
    date: '2023-12-10',
    readTime: '6 min',
    category: 'Cost Management',
    tags: ['Cost Control', 'Budgeting', 'Financial Management'],
    image: '/images/blog/cost-management.jpg',
    featured: false
  },
  {
    id: 7,
    title: 'International Construction Disputes: Key Considerations',
    excerpt: 'Navigating cross-border construction disputes and international arbitration.',
    content: 'International construction projects bring unique challenges to dispute resolution. This article covers jurisdiction issues, choice of law, enforcement of decisions, and cultural considerations in international construction disputes.',
    author: 'David Patel',
    date: '2023-12-05',
    readTime: '10 min',
    category: 'International',
    tags: ['International', 'Arbitration', 'Cross-border'],
    image: '/images/blog/international-disputes.jpg',
    featured: false
  },
  {
    id: 8,
    title: 'Mediation vs. Adjudication: Choosing the Right Path',
    excerpt: 'Comparing mediation and adjudication to help you select the most appropriate dispute resolution method.',
    content: 'Both mediation and adjudication have their place in construction dispute resolution. This comparative analysis helps you understand when to use each method based on factors like cost, time, confidentiality, and desired outcomes.',
    author: 'Amanda Scott',
    date: '2023-11-28',
    readTime: '7 min',
    category: 'Dispute Resolution',
    tags: ['Mediation', 'ADR', 'Comparison'],
    image: '/images/blog/mediation-vs-adjudication.jpg',
    featured: false
  }
];

// Categories for filtering
const categories = [
  'All Topics',
  'Adjudication Basics',
  'Legal Updates',
  'Practical Guide',
  'Contracts',
  'Expert Witness',
  'Cost Management',
  'International',
  'Dispute Resolution'
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Topics');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Filter posts based on category and search
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All Topics' || post.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  // Featured posts (first 2 with featured flag)
  const featuredPosts = blogPosts.filter(post => post.featured);

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[70vh] flex items-center">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          }}
        >
          {/* Dark overlay with low opacity */}
          <div className="absolute inset-0 bg-[#152543]/70"></div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#C9A227]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-[#152543]/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <BookOpen className="w-5 h-5 text-[#C9A227]" />
              <span className="text-white/90 font-medium">Industry Insights</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Construction Adjudication
              <span className="block text-[#C9A227]">Blog & Resources</span>
            </h1>
            
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Expert articles, legal updates, and practical guides on construction dispute resolution, 
              adjudication processes, and industry best practices.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles, topics, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="py-20 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-2">Featured Articles</h2>
                <p className="text-gray-600">In-depth guides and important updates</p>
              </div>
              <Link 
                href="#all-posts" 
                className="inline-flex items-center text-[#C9A227] font-semibold hover:text-[#b08e20] transition-colors"
              >
                View All Articles
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <Link href={`/blog/${post.id}`}>
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                      {/* Image */}
                      <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <FileText className="w-16 h-16 text-gray-400" />
                            <div className="text-gray-600 mt-2">Featured Article</div>
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-[#C9A227] text-white text-sm font-medium rounded-full">
                            {post.category}
                          </span>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="p-8">
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            {post.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-2" />
                            {post.readTime} read
                          </div>
                        </div>
                        
                        <h3 className="text-2xl font-bold text-[#152543] mb-4 group-hover:text-[#C9A227] transition-colors">
                          {post.title}
                        </h3>
                        
                        <p className="text-gray-600 mb-6">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#152543]/10 to-[#C9A227]/10 flex items-center justify-center mr-3">
                              <User className="w-5 h-5 text-[#152543]" />
                            </div>
                            <div>
                              <div className="font-medium text-[#152543]">{post.author}</div>
                              <div className="text-sm text-gray-500">Author</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center text-[#152543] font-medium">
                            <span>Read Article</span>
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* All Blog Posts Section */}
      <section id="all-posts" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-2">Latest Articles</h2>
                <p className="text-gray-600">{filteredPosts.length} articles found</p>
              </div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-[#152543] text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Blog Posts Grid */}
            {filteredPosts.length > 0 ? (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {currentPosts.map((post, index) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                      className="group"
                    >
                      <Link href={`/blog/${post.id}`}>
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                          {/* Image */}
                          <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <FileText className="w-12 h-12 text-gray-400" />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            
                            {/* Category Badge */}
                            <div className="absolute top-4 left-4">
                              <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[#152543] text-xs font-medium rounded-full">
                                {post.category}
                              </span>
                            </div>
                          </div>
                          
                          {/* Content */}
                          <div className="p-6">
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                              <div className="flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {post.date}
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {post.readTime}
                              </div>
                            </div>
                            
                            <h3 className="text-xl font-bold text-[#152543] mb-3 group-hover:text-[#C9A227] transition-colors line-clamp-2">
                              {post.title}
                            </h3>
                            
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                              {post.excerpt}
                            </p>
                            
                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {post.tags.slice(0, 2).map((tag, idx) => (
                                <span 
                                  key={idx}
                                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                                >
                                  {tag}
                                </span>
                              ))}
                              {post.tags.length > 2 && (
                                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                  +{post.tags.length - 2}
                                </span>
                              )}
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-2">
                                  <User className="w-4 h-4 text-gray-600" />
                                </div>
                                <span className="text-sm text-gray-700">{post.author}</span>
                              </div>
                              
                              <div className="flex items-center text-[#152543] text-sm font-medium">
                                <span>Read</span>
                                <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNumber;
                      if (totalPages <= 5) {
                        pageNumber = i + 1;
                      } else if (currentPage <= 3) {
                        pageNumber = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNumber = totalPages - 4 + i;
                      } else {
                        pageNumber = currentPage - 2 + i;
                      }
                      
                      return (
                        <button
                          key={pageNumber}
                          onClick={() => setCurrentPage(pageNumber)}
                          className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium transition-colors ${
                            currentPage === pageNumber
                              ? 'bg-[#152543] text-white'
                              : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {pageNumber}
                        </button>
                      );
                    })}
                    
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">No articles found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-[#152543] to-[#1a2f5a]">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              
              <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
              <p className="text-white/80 mb-6">
                Subscribe to our newsletter for the latest articles, legal updates, and industry insights delivered to your inbox.
              </p>
              
              <form className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#C9A227]/30 transition-all"
                  >
                    Subscribe
                  </button>
                </div>
                <p className="text-white/60 text-sm">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Topics Section */}
      <section className="py-20 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-4">Popular Topics</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our most read articles by category
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Adjudication Process',
                count: '12 Articles',
                icon: Shield,
                color: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Contract Law',
                count: '8 Articles',
                icon: FileText,
                color: 'from-green-500 to-emerald-500'
              },
              {
                title: 'Cost Management',
                count: '6 Articles',
                icon: TrendingUp,
                color: 'from-[#C9A227] to-[#d4b240]'
              },
              {
                title: 'Case Studies',
                count: '10 Articles',
                icon: BookOpen,
                color: 'from-purple-500 to-pink-500'
              }
            ].map((topic, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link href={`/blog?category=${topic.title}`}>
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center mb-6`}>
                      <topic.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-[#152543] mb-2">{topic.title}</h3>
                    <p className="text-gray-600 mb-4">{topic.count}</p>
                    <div className="flex items-center text-[#152543] font-medium group-hover:text-[#C9A227] transition-colors">
                      <span>Browse Articles</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-3xl shadow-2xl p-12 lg:p-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Need Expert Advice on a Construction Dispute?
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Our articles provide general guidance, but every dispute is unique. 
                Contact us for personalized advice from our expert adjudicators.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Get Expert Consultation
                </Link>
                
                <Link 
                  href="/nominate" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  Nominate Adjudicator
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}