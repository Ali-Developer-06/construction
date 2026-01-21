// src/app/adjudicator/14/page.js (Simon McKenny - Panel Member 14)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target, Scale } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import SimonMcKenny from '../../../public/images/SimonMcKenny.jpg'

// Simon McKenny Profile Data
const simonMcKenny = {
  id: 14,
  name: 'Simon McKenny',
  role: 'Barrister & Chartered Arbitrator',
  image: SimonMcKenny,
  bio: 'Simon McKenny has over 30 years experience in the construction and engineering industry working on a wide range of projects advising contractors, sub-contractors, suppliers and employers on contractual issues and dispute resolution.',
  experience: '30+ Years',
  cases: '90+',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Barrister called to the Bar in 1991',
    'Chartered Quantity Surveyor since 1985',
    'Chartered Arbitrator',
    'Over 90 adjudication appointments',
    'International arbitration experience'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'BSc (Quantity Surveying)',
    'LLB (Law)'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'Barrister-at-Law',
    'Chartered Arbitrator',
    'FRICS',
    'Chartered Quantity Surveyor'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'RICS',
    'Chartered Institute of Arbitrators',
    'TeCSA',
    'ConstructionAdjudicators.com'
  ],
  
  // Adjudication Panels
  panels: [
    'RICS Panel of Adjudicators',
    'Chartered Institute of Arbitrators',
    'TeCSA',
    'ConstructionAdjudicators.com'
  ],
  
  // Areas of Expertise
  expertise: [
    'Contractual Advice & Dispute Resolution',
    'Construction & Engineering Contracts',
    'Contentious & Non-contentious Matters',
    'Adjudication Proceedings',
    'Domestic & International Arbitration',
    'Legal Advocacy',
    'Quantity Surveying Disputes',
    'Contract Interpretation',
    'Professional Lectures & Training'
  ],
  
  // Industry Experience
  industryExperience: [
    'Construction Projects',
    'Civil Engineering',
    'Contractor Advisory',
    'Sub-contractor Advisory',
    'Supplier Advisory',
    'Employer Advisory'
  ],
  
  // Detailed Description
  detailedBio: `Trained as a quantity surveyor became a chartered quantity surveyor in 1985, developed an interest in legal aspects of the building and civil engineering industry and as a result studied law and was called to the bar in 1991. He is now engaged full time in providing contractual advice in relation to both contentious and non-contentious matters arising from construction and engineering contracts.

Simon is a practising adjudicator and is included on the RICS, Chartered Institute of Arbitrators, TeCSA and constructionadjudicators.com panel of adjudicators. Simon has undertaken over 90 appointments sitting as adjudicator.

Simon has extensive experience in the field of arbitration both domestic and international in the role of overall legal advisor and advocate.

Simon lectures extensively throughout the UK and overseas on a wide variety of topics.`
};

export default function SimonMcKennyProfile() {
  const member = simonMcKenny;

  return (
    <>
      {/* Back Button */}
      <div className="pt-24 pb-8">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <Link 
            href="/adjudicator" 
            className="inline-flex items-center text-[#152543] hover:text-[#C9A227] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Panel
          </Link>
        </div>
      </div>

      {/* Profile Header */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Profile Image & Basic Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200">
                {/* Profile Image */}
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 mb-6">
                    <Image 
                        src={member.image}
                        alt={member.name}
                        className="object-cover"
                    />
                </div>
                
                {/* Basic Info */}
                <div className="space-y-4">
                  <div className="text-center">
                    <h1 className="text-2xl font-bold text-[#152543] mb-2">{member.name}</h1>
                    <div className="text-lg text-[#C9A227] font-semibold">{member.role}</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Experience: {member.experience}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Briefcase className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Adjudications: {member.cases}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Location: {member.location}</span>
                    </div>
                  </div>
                  
                  {/* Profile Highlights */}
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-lg font-bold text-[#152543] mb-3">Profile Highlights</h4>
                    <ul className="space-y-2">
                      {member.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start text-gray-600 text-sm">
                          <CheckCircle className="w-4 h-4 text-[#C9A227] mr-2 mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Right Column - Detailed Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              {/* Professional Summary */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#152543] mb-4">Professional Summary</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.bio}
                </p>
              </div>
              
              {/* Qualifications Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Academic Qualifications */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <GraduationCap className="w-5 h-5 text-blue-600 mr-2" />
                    Academic Qualifications
                  </h3>
                  <ul className="space-y-2">
                    {member.academicQualifications.map((qual, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-blue-600 mr-3"></div>
                        {qual}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Professional Qualifications */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Award className="w-5 h-5 text-green-600 mr-2" />
                    Professional Qualifications
                  </h3>
                  <ul className="space-y-2">
                    {member.professionalQualifications.map((qual, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-green-600 mr-3"></div>
                        {qual}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Professional Bodies */}
                <div className="bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Users className="w-5 h-5 text-[#C9A227] mr-2" />
                    Professional Bodies
                  </h3>
                  <ul className="space-y-2">
                    {member.professionalBodies.map((body, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                        {body}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Experience Section */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Detailed Experience & Expertise</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Detailed Bio */}
            <div>
              <div className="bg-white rounded-xl p-8 border border-gray-200 mb-6">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Professional Journey
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Career Timeline */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Calendar className="w-6 h-6 text-[#C9A227] mr-2" />
                  Career Timeline
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-3 h-3 rounded-full bg-[#C9A227] mt-2 mr-4 flex-shrink-0"></div>
                    <div>
                      <div className="text-white font-semibold">1985</div>
                      <div className="text-white/80 text-sm">Became Chartered Quantity Surveyor</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 rounded-full bg-[#C9A227] mt-2 mr-4 flex-shrink-0"></div>
                    <div>
                      <div className="text-white font-semibold">1991</div>
                      <div className="text-white/80 text-sm">Called to the Bar</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 rounded-full bg-[#C9A227] mt-2 mr-4 flex-shrink-0"></div>
                    <div>
                      <div className="text-white font-semibold">Present</div>
                      <div className="text-white/80 text-sm">Full-time contractual advice & dispute resolution</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Expertise Areas */}
            <div className="space-y-6">
              {/* Areas of Expertise */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Target className="w-6 h-6 text-[#C9A227] mr-2" />
                  Core Expertise Areas
                </h3>
                <div className="space-y-3">
                  {member.expertise.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Adjudication Panels */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Shield className="w-6 h-6 text-[#C9A227] mr-2" />
                  Adjudication Panel Memberships
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.panels.map((panel, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-sm font-medium"
                    >
                      {panel}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Industry Experience */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 text-[#C9A227] mr-2" />
                  Industry Experience
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.industryExperience.map((industry, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Arbitration & Advisory Section */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Arbitration Experience */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center mr-4">
                  <Scale className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#152543]">Arbitration Experience</h3>
                  <p className="text-blue-700">Domestic & International</p>
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center text-blue-800">
                  <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" />
                  <span>Extensive domestic arbitration experience</span>
                </li>
                <li className="flex items-center text-blue-800">
                  <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" />
                  <span>International arbitration proceedings</span>
                </li>
                <li className="flex items-center text-blue-800">
                  <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" />
                  <span>Legal advisor and advocate roles</span>
                </li>
                <li className="flex items-center text-blue-800">
                  <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" />
                  <span>Complex multi-jurisdictional disputes</span>
                </li>
              </ul>
            </div>
            
            {/* Advisory & Lectures */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center mr-4">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#152543]">Advisory & Lectures</h3>
                  <p className="text-green-700">UK & Overseas</p>
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center text-green-800">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span>Extensive lecture programs throughout UK</span>
                </li>
                <li className="flex items-center text-green-800">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span>International lecture engagements</span>
                </li>
                <li className="flex items-center text-green-800">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span>Wide variety of construction topics</span>
                </li>
                <li className="flex items-center text-green-800">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span>Professional training and development</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#152543] to-[#1a2f5a]">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 flex items-center justify-center mb-6">
                <Scale className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Request Simon McKenny as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With dual qualifications as a Barrister and Chartered Quantity Surveyor, Simon brings unique legal and technical expertise to complex construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Simon McKenny
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
                  <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-2" />
                    <span>Barrister & Chartered Arbitrator</span>
                  </div>
                  <div className="hidden sm:block">•</div>
                  <div className="flex items-center">
                    <Award className="w-4 h-4 mr-2" />
                    <span>90+ Adjudication Appointments</span>
                  </div>
                  <div className="hidden sm:block">•</div>
                  <div className="flex items-center">
                    <Globe className="w-4 h-4 mr-2" />
                    <span>International Experience</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}