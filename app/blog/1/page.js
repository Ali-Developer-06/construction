// src/app/blog/1/page.js
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Clock, Tag, Share2, Bookmark, ChevronRight, Twitter, Linkedin, Facebook, MessageCircle, Printer, Mail } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

// Blog Post Data
const blogPost = {
  id: 1,
  title: 'Understanding Construction Adjudication: A Comprehensive Guide',
  excerpt: 'Learn about the adjudication process and how it benefits construction disputes with our complete beginner\'s guide.',
  content: `
    <h2>Introduction to Construction Adjudication</h2>
    <p>Adjudication has become the primary method for resolving construction disputes in the UK since the introduction of the Housing Grants, Construction and Regeneration Act 1996. This statutory process provides a fast, cost-effective way to resolve disputes while construction projects continue.</p>
    
    <h3>The Legal Framework</h3>
    <p>The adjudication process is governed by the Scheme for Construction Contracts (England and Wales) Regulations 1998, which applies when construction contracts don\'t include adequate adjudication provisions. Key characteristics include:</p>
    
    <ul>
      <li><strong>Statutory Right:</strong> Any party to a construction contract has the right to refer a dispute to adjudication</li>
      <li><strong>Time-bound:</strong> Adjudicator must reach a decision within 28 days</li>
      <li><strong>Interim Binding:</strong> Decisions are binding until finally determined by legal proceedings</li>
      <li><strong>Cost-effective:</strong> Significantly cheaper than arbitration or litigation</li>
    </ul>
    
    <h2>The Adjudication Process: Step by Step</h2>
    
    <h3>Step 1: Notice of Adjudication</h3>
    <p>The process begins with the Referring Party serving a Notice of Adjudication on the Responding Party. This notice must clearly identify:</p>
    
    <ul>
      <li>The nature and brief description of the dispute</li>
      <li>Details of where and when the dispute arose</li>
      <li>The nature of redress sought</li>
      <li>Names and addresses of the parties</li>
    </ul>
    
    <h3>Step 2: Appointment of Adjudicator</h3>
    <p>Within 7 days of the Notice of Adjudication, an adjudicator must be appointed. This can be:</p>
    
    <ul>
      <li>By agreement between the parties</li>
      <li>By an Adjudicator Nominating Body (ANB)</li>
      <li>As specified in the contract</li>
    </ul>
    
    <h3>Step 3: Referral Notice</h3>
    <p>Within 7 days of the Notice of Adjudication, the Referring Party must send the Referral Notice to the adjudicator and the Responding Party. This document includes:</p>
    
    <ul>
      <li>Full details of the dispute</li>
      <li>Supporting documents and evidence</li>
      <li>Legal arguments and submissions</li>
    </ul>
    
    <h2>Key Benefits of Adjudication</h2>
    
    <div class="benefit-grid">
      <div class="benefit-card">
        <h4>Speed</h4>
        <p>Decisions typically within 28-42 days, allowing projects to continue without significant delay.</p>
      </div>
      <div class="benefit-card">
        <h4>Cost-effectiveness</h4>
        <p>Significantly lower costs compared to arbitration or litigation, with simpler procedures.</p>
      </div>
      <div class="benefit-card">
        <h4>Expert Decisions</h4>
        <p>Adjudicators are construction professionals with technical and legal expertise.</p>
      </div>
      <div class="benefit-card">
        <h4>Project Continuity</h4>
        <p>Disputes resolved while work continues, minimizing project disruption.</p>
      </div>
    </div>
    
    <h2>Common Types of Adjudication Disputes</h2>
    
    <p>Construction adjudication commonly addresses:</p>
    
    <table>
      <thead>
        <tr>
          <th>Dispute Type</th>
          <th>Percentage</th>
          <th>Typical Issues</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Payment Disputes</td>
          <td>45%</td>
          <td>Non-payment, valuation disagreements, interim payments</td>
        </tr>
        <tr>
          <td>Extensions of Time</td>
          <td>25%</td>
          <td>Delay analysis, concurrent delays, liquidated damages</td>
        </tr>
        <tr>
          <td>Defects & Quality</td>
          <td>15%</td>
          <td>Workmanship issues, design defects, compliance</td>
        </tr>
        <tr>
          <td>Termination</td>
          <td>10%</td>
          <td>Wrongful termination, repudiatory breach</td>
        </tr>
        <tr>
          <td>Other</td>
          <td>5%</td>
          <td>Set-off, variations, professional negligence</td>
        </tr>
      </tbody>
    </table>
    
    <h2>Best Practices for Successful Adjudication</h2>
    
    <h3>Preparation is Key</h3>
    <p>Successful adjudication requires thorough preparation:</p>
    
    <ol>
      <li><strong>Document Everything:</strong> Maintain comprehensive records from project inception</li>
      <li><strong>Clear Contract Administration:</strong> Ensure proper notices, certificates, and communications</li>
      <li><strong>Early Legal Advice:</strong> Consult with construction law specialists at the first sign of dispute</li>
      <li><strong>Realistic Expectations:</strong> Understand the strengths and weaknesses of your position</li>
    </ol>
    
    <h3>Choosing the Right Adjudicator</h3>
    <p>Consider these factors when selecting an adjudicator:</p>
    
    <ul>
      <li><strong>Technical Expertise:</strong> Match the adjudicator\'s background to the dispute nature</li>
      <li><strong>Experience Level:</strong> Consider the complexity and value of the dispute</li>
      <li><strong>Availability:</strong> Ensure they can meet the tight statutory timetable</li>
      <li><strong>Impartiality:</strong> Verify no conflicts of interest exist</li>
    </ul>
    
    <h2>Conclusion</h2>
    
    <p>Construction adjudication provides an efficient, cost-effective mechanism for resolving disputes while allowing projects to continue. Understanding the process, timelines, and best practices is essential for any construction professional. While adjudication decisions are interim binding, they often lead to settlement without the need for further legal proceedings.</p>
    
    <div class="important-note">
      <h4>Important Note</h4>
      <p>This article provides general guidance only and does not constitute legal advice. Always seek professional legal advice for specific disputes.</p>
    </div>
  `,
  author: 'John Bradley',
  authorRole: 'Founder & Senior Adjudicator',
  authorBio: 'With over 25 years of experience in construction law and dispute resolution, John has handled some of the most complex construction disputes in the UK and internationally.',
  date: 'January 15, 2024',
  readTime: '8 min',
  category: 'Adjudication Basics',
  tags: ['Adjudication', 'Construction Law', 'Dispute Resolution', 'Legal Process', 'Contract Management'],
  estimatedWords: 1250,
  relatedPosts: [
    { id: 2, title: 'Recent Changes in Construction Law: What You Need to Know' },
    { id: 3, title: 'Choosing the Right Adjudicator for Your Construction Dispute' },
    { id: 4, title: 'Common Mistakes in Construction Contracts and How to Avoid Them' }
  ]
};

export default function BlogPostPage() {
  const [copied, setCopied] = useState(false);

  const handleShare = (platform) => {
    const url = window.location.href;
    const title = blogPost.title;
    
    switch(platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        break;
    }
  };

  return (
    <>
      {/* Navigation & Breadcrumb */}
      <div className="pt-24 pb-8 bg-gradient-to-b from-white to-gray-50">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center">
              <Link 
                href="/blog" 
                className="inline-flex items-center text-[#152543] hover:text-[#C9A227] transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Blog
              </Link>
            </div>
            
            <div className="flex items-center text-sm text-gray-600">
              <Link href="/" className="hover:text-[#C9A227] transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4 mx-2" />
              <Link href="/blog" className="hover:text-[#C9A227] transition-colors">Blog</Link>
              <ChevronRight className="w-4 h-4 mx-2" />
              <span className="text-[#152543] font-medium">{blogPost.category}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Hero Section */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 bg-[#C9A227]/10 text-[#C9A227] rounded-full text-sm font-medium">
                {blogPost.category}
              </span>
            </div>
            
            {/* Article Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#152543] mb-6 leading-tight"
            >
              {blogPost.title}
            </motion.h1>
            
            {/* Article Excerpt */}
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {blogPost.excerpt}
            </p>
            
            {/* Article Meta */}
            <div className="flex flex-wrap items-center gap-6 py-6 border-t border-b border-gray-200">
              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#152543]/10 to-[#C9A227]/10 flex items-center justify-center mr-4">
                  <User className="w-6 h-6 text-[#152543]" />
                </div>
                <div>
                  <div className="font-bold text-[#152543]">{blogPost.author}</div>
                  <div className="text-sm text-gray-600">{blogPost.authorRole}</div>
                </div>
              </div>
              
              {/* Date & Reading Time */}
              <div className="flex items-center space-x-6">
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-5 h-5 mr-2 text-[#C9A227]" />
                  <span>{blogPost.date}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-5 h-5 mr-2 text-[#C9A227]" />
                  <span>{blogPost.readTime} read • {blogPost.estimatedWords} words</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Column - Share Tools */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-1/12"
            >
              <div className="sticky top-24">
                <div className="flex lg:flex-col items-center justify-center gap-4">
                  <div className="text-center mb-4 hidden lg:block">
                    <div className="text-sm text-gray-500 mb-2">Share</div>
                  </div>
                  
                  {/* Share Buttons */}
                  {[
                    { icon: Twitter, platform: 'twitter', label: 'Share on Twitter', color: 'hover:bg-blue-50 hover:text-blue-600' },
                    { icon: Linkedin, platform: 'linkedin', label: 'Share on LinkedIn', color: 'hover:bg-blue-50 hover:text-blue-700' },
                    { icon: Facebook, platform: 'facebook', label: 'Share on Facebook', color: 'hover:bg-blue-50 hover:text-blue-800' },
                    { icon: Mail, platform: 'copy', label: copied ? 'Copied!' : 'Copy link', color: 'hover:bg-gray-50 hover:text-gray-700' },
                    { icon: Printer, platform: 'print', label: 'Print article', color: 'hover:bg-gray-50 hover:text-gray-700' },
                  ].map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleShare(item.platform)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${item.color} group relative`}
                      aria-label={item.label}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="absolute left-full ml-3 px-3 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {item.label}
                      </span>
                    </button>
                  ))}
                  
                  <div className="hidden lg:block mt-6 pt-6 border-t border-gray-200">
                    <button className="w-12 h-12 rounded-full flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-colors group relative">
                      <Bookmark className="w-5 h-5" />
                      <span className="absolute left-full ml-3 px-3 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        Save for later
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Middle Column - Article Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:w-8/12"
            >
              {/* Featured Image */}
              <div className="mb-12 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#152543] to-[#1a2f5a] flex items-center justify-center mb-4">
                    <Bookmark className="w-12 h-12 text-white" />
                  </div>
                  <div className="text-gray-700 font-medium">Adjudication Process Visualization</div>
                </div>
              </div>
              
              {/* Article Content */}
              <article className="prose prose-lg max-w-none">
                <div 
                  className="blog-content"
                  dangerouslySetInnerHTML={{ __html: blogPost.content }}
                />
              </article>
              
              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-bold text-[#152543] mb-4">Article Tags</h3>
                <div className="flex flex-wrap gap-3">
                  {blogPost.tags.map((tag, index) => (
                    <Link
                      key={index}
                      href={`/blog?tag=${tag.toLowerCase()}`}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-[#152543] hover:text-white transition-colors text-sm font-medium"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Right Column - Author Bio & Related */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:w-3/12"
            >
              <div className="space-y-8">
                {/* Author Bio */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#152543] to-[#1a2f5a] flex items-center justify-center mr-4">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#152543]">{blogPost.author}</h4>
                      <div className="text-sm text-gray-600">{blogPost.authorRole}</div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{blogPost.authorBio}</p>
                  <Link 
                    href={`/adjudicator/1`}
                    className="inline-flex items-center text-[#C9A227] font-medium hover:text-[#b08e20] transition-colors text-sm"
                  >
                    View Full Profile
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
                
                {/* Related Articles */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200">
                  <h3 className="text-xl font-bold text-[#152543] mb-6">Related Articles</h3>
                  <div className="space-y-6">
                    {blogPost.relatedPosts.map((post, index) => (
                      <Link
                        key={index}
                        href={`/blog/${post.id}`}
                        className="block group"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0">
                            <div className="text-lg font-bold text-[#C9A227]">{index + 1}</div>
                          </div>
                          <div>
                            <h4 className="font-bold text-[#152543] group-hover:text-[#C9A227] transition-colors line-clamp-2">
                              {post.title}
                            </h4>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link 
                    href="/blog"
                    className="inline-flex items-center text-[#C9A227] font-medium hover:text-[#b08e20] transition-colors mt-6 text-sm"
                  >
                    View All Articles
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
                
                {/* Newsletter */}
                <div className="bg-gradient-to-br from-[#152543] to-[#1a2f5a] rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-white mb-4">Stay Updated</h3>
                  <p className="text-white/80 text-sm mb-6">
                    Get the latest articles on construction law and dispute resolution.
                  </p>
                  <form className="space-y-4">
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent text-sm"
                    />
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-[#C9A227]/30 transition-all text-sm"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comments Section */}
      <section className="py-12 bg-gradient-to-b from-white to-gray-50">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-[#152543]">Discussion</h2>
              <div className="flex items-center text-gray-600">
                <MessageCircle className="w-5 h-5 mr-2" />
                <span>5 Comments</span>
              </div>
            </div>
            
            {/* Comment Form */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-8">
              <h3 className="text-lg font-bold text-[#152543] mb-4">Join the Discussion</h3>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                  />
                </div>
                <textarea
                  placeholder="Your Comment"
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
                />
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Your email will not be published.
                  </div>
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all"
                  >
                    Post Comment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#152543] to-[#1a2f5a]">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-2xl p-12 lg:p-16 border border-white/20">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 flex items-center justify-center mb-6">
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Need Specific Advice?
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                While this article provides general guidance, construction disputes require specific legal advice. 
                Contact our expert adjudicators for personalized consultation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Get Expert Consultation
                </Link>
                
                <Link 
                  href="/blog" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  Read More Articles
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx global>{`
        .blog-content h2 {
          font-size: 1.875rem;
          font-weight: 700;
          color: #152543;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          line-height: 1.3;
        }
        
        .blog-content h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #152543;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
        }
        
        .blog-content p {
          font-size: 1.125rem;
          line-height: 1.8;
          color: #4B5563;
          margin-bottom: 1.5rem;
        }
        
        .blog-content ul, .blog-content ol {
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
        }
        
        .blog-content li {
          margin-bottom: 0.75rem;
          line-height: 1.7;
        }
        
        .blog-content strong {
          color: #152543;
          font-weight: 600;
        }
        
        .benefit-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin: 2rem 0;
        }
        
        .benefit-card {
          background: linear-gradient(135deg, #f9fafb, #ffffff);
          border: 1px solid #e5e7eb;
          border-radius: 1rem;
          padding: 1.5rem;
        }
        
        .benefit-card h4 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #152543;
          margin-bottom: 0.75rem;
        }
        
        .benefit-card p {
          font-size: 1rem;
          margin-bottom: 0;
        }
        
        table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          margin: 2rem 0;
          background: white;
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        
        thead {
          background: linear-gradient(135deg, #152543, #1a2f5a);
        }
        
        th {
          padding: 1rem;
          text-align: left;
          color: white;
          font-weight: 600;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        td {
          padding: 1rem;
          border-top: 1px solid #e5e7eb;
          font-size: 0.95rem;
        }
        
        tr:nth-child(even) {
          background-color: #f9fafb;
        }
        
        .important-note {
          background: linear-gradient(135deg, rgba(201, 162, 39, 0.1), rgba(201, 162, 39, 0.05));
          border-left: 4px solid #C9A227;
          padding: 1.5rem;
          border-radius: 0.5rem;
          margin: 2.5rem 0;
        }
        
        .important-note h4 {
          color: #152543;
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }
        
        .important-note p {
          margin-bottom: 0;
          font-size: 1rem;
        }
        
        @media (max-width: 768px) {
          .blog-content h2 {
            font-size: 1.5rem;
          }
          
          .blog-content h3 {
            font-size: 1.25rem;
          }
          
          .blog-content p {
            font-size: 1rem;
          }
        }
      `}</style>
    </>
  );
}