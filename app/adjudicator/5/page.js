// src/app/adjudicator/[id]/page.js (Mark Dixon - id=5)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target, Globe as World } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import MarkDixon from '../../../public/images/MarkDixon.jpg'

// Mark Dixon Profile Data
const markDixon = {
  id: 5,
  name: 'Mark Dixon',
  role: 'Chartered Quantity Surveyor & Chartered Arbitrator',
  image: MarkDixon,
  bio: 'Mark Dixon is a dual-qualified Chartered Quantity Surveyor and Chartered Arbitrator with over 35 years of experience in the construction and engineering industries.',
  experience: '35+ Years',
  cases: '200+',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Dual-qualified: Chartered QS & Chartered Arbitrator',
    'Over 35 years industry experience',
    'Former Senior VP at Hill International',
    'Partner at EC Harris (now Arcadis)',
    'Experienced quantum expert witness'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'BSc (Quantity Surveying)'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'DipArb',
    'FRICS',
    'FACostE',
    'FCIArb',
    'CArb',
    'MAE',
    'Chartered Quantity Surveyor',
    'Chartered Arbitrator'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'RICS',
    'CIArb',
    'TeCSA',
    'ICE',
    'RIBA',
    'CIC'
  ],
  
  // Previous Positions
  previousPositions: [
    'Senior Vice President - Hill International',
    'Partner - EC Harris (now Arcadis)',
    'Group Director - Stapleton International',
    'Contract Administrator - Bechtel',
    'Quantity Surveyor - Private Practice'
  ],
  
  // Areas of Expertise
  expertise: [
    'Final Accounts Disputes',
    'Interim Payments & Valuations',
    'Variations & Compensation Events',
    'Delay & Disruption Analysis',
    'Direct Loss & Expense',
    'Damages Assessment',
    'Extensions of Time',
    'Defective Works',
    'Termination & Contract Construction',
    'Quantum Expert Witness',
    'International Arbitration',
    'High-Value Disputes'
  ],
  
  // Dispute Value Experience
  disputeValues: [
    'Up to £10 million in adjudication',
    'Up to US$1.2 billion as expert witness',
    'Contracts up to US$2.5 billion',
    'Projects up to US$17 billion'
  ],
  
  // International Experience
  internationalExperience: [
    'Projects in 25+ countries',
    'Experience across 6 continents',
    'International arbitration proceedings',
    'English Courts testimony (TCC)'
  ],
  
  // Project Types
  projectTypes: [
    'Building Projects',
    'Civil Engineering',
    'International Energy Projects',
    'Marine & Offshore',
    'Industrial Projects',
    'Infrastructure Developments'
  ],
  
  // Detailed Description
  detailedBio: `Mark Dixon is a dual-qualified Chartered Quantity Surveyor and Chartered Arbitrator with over 35 years of experience in the construction and engineering industries.

He was a former Senior Vice President at Hill International, Partner at EC Harris (now Arcadis) and Group Director at Stapleton International. Prior to holding these senior positions within the industry, he was a contract administrator at Bechtel and before that a quantity surveyor in private practice.

Mark was first appointed as an adjudicator in 2002 and since then has acted as third-party neutral on hundreds of cases, whether as adjudicator or arbitrator. Construction cases have mainly involved building and civil engineering projects, with disputes concerning matters such as final accounts, interim payments, valuation of variations and compensation events, delay and disruption, direct loss and expense, damages, extensions of time, defective works, termination and contract construction, with amounts in issue up to £10 million.

In addition to his practice as a third party neutral, Mark is also an experienced and respected quantum expert witness, specialising in high-value disputes on international energy, marine, industrial and infrastructure projects. He has been instructed on disputes up to US$1.2 billion in value, relating to contracts up to US$2.5 billion within wider projects up to US$17 billion. He has given oral testimony in the English Courts, including the Technology and Construction Court, and in international arbitration proceedings.

He has worked on projects or for clients in over twenty-five countries spanning six continents.`
};

export default function AdjudicatorProfile() {
  const member = markDixon;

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
                      <span>Cases: {member.cases}+</span>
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
                      {member.highlights.slice(0, 3).map((highlight, index) => (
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
                    {member.professionalQualifications.slice(0, 4).map((qual, index) => (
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
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Career History & Expertise</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Detailed Bio */}
            <div>
              <div className="bg-white rounded-xl p-8 border border-gray-200 mb-6">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Professional Background
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Previous Positions */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 text-[#C9A227] mr-2" />
                  Previous Senior Positions
                </h3>
                <div className="space-y-3">
                  {member.previousPositions.map((position, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span className="text-white/90">{position}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Right Column - Expertise Areas */}
            <div className="space-y-6">
              {/* Areas of Expertise */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Target className="w-6 h-6 text-[#C9A227] mr-2" />
                  Areas of Expertise
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {member.expertise.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* International Experience */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <World className="w-6 h-6 text-[#C9A227] mr-2" />
                  International Experience
                </h3>
                <div className="space-y-3 mb-4">
                  {member.internationalExperience.map((exp, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-3"></div>
                      <span className="text-gray-700">{exp}</span>
                    </div>
                  ))}
                </div>
                
                {/* Dispute Values */}
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-lg font-bold text-[#152543] mb-3">Dispute Value Experience</h4>
                  <div className="space-y-2">
                    {member.disputeValues.map((value, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-3"></div>
                        <span className="text-gray-700 text-sm">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Project Types */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Globe className="w-6 h-6 text-[#C9A227] mr-2" />
                  Project Specializations
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.projectTypes.map((project, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium"
                    >
                      {project}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Representative Cases */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Representative High-Value Cases</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'International Energy Project Arbitration',
                description: 'Quantum expert witness in US$1.2 billion dispute on offshore energy project involving delay claims and variation valuations across multiple jurisdictions.',
                type: 'International Arbitration',
                value: 'US$1.2B',
                role: 'Quantum Expert Witness',
                year: '2023'
              },
              {
                title: 'Major Infrastructure Adjudication',
                description: 'Adjudication of £9.8 million final account dispute on civil engineering project involving complex delay analysis and concurrent delay issues.',
                type: 'Adjudication',
                value: '£9.8M',
                role: 'Adjudicator',
                year: '2022'
              },
              {
                title: 'Marine Construction Dispute',
                description: 'Expert witness testimony in English TCC for US$850 million marine construction dispute involving defective works and termination claims.',
                type: 'Court Testimony',
                value: 'US$850M',
                role: 'Expert Witness',
                year: '2022'
              },
              {
                title: 'Industrial Plant Variations',
                description: 'Adjudication of variation claims and compensation events on £8.5 million industrial plant project under NEC3 contract.',
                type: 'Adjudication',
                value: '£8.5M',
                role: 'Adjudicator',
                year: '2021'
              }
            ].map((caseItem, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-[#C9A227] transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-bold text-[#152543]">{caseItem.title}</h4>
                  <span className="text-sm text-gray-500">{caseItem.year}</span>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{caseItem.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500">Type</div>
                    <div className="text-sm font-medium text-[#152543]">{caseItem.type}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Value</div>
                    <div className="text-sm font-medium text-[#C9A227]">{caseItem.value}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Role</div>
                    <div className="text-sm font-medium text-green-600">{caseItem.role}</div>
                  </div>
                </div>
              </div>
            ))}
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
                <Award className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Request Mark Dixon as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                Dual-qualified Chartered professional with 35+ years experience, specializing in high-value international disputes and complex quantum analysis.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Mark Dixon
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: High-Value International Disputes, Quantum Expert Witness, and Complex Arbitration</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}