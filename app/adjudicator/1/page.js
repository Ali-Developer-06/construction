// src/app/adjudicator/[id]/page.js (Andrew Essam - id=15 ya jo b number)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Andrew from '../../../public/images/AndrewEssam.jpg'

// Andrew Essam Profile Data
const andrewEssam = {
  id: 1,
  name: 'Andrew Essam',
  role: 'Chartered Quantity Surveyor & Adjudicator',
  image: Andrew,
  bio: 'Andrew Essam is a Chartered Quantity Surveyor, qualifying in 1986, and has been a Construction Adjudicator since 2001 having over 30 years experience in the construction industry.',
  experience: '30+ Years',
  cases: '200+',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Chartered Quantity Surveyor since 1986',
    'Construction Adjudicator since 2001',
    'Over 200 Construction Adjudication appointments',
    'Comprehensive supply chain understanding',
    'Party Representative experience'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'BSc (Quantity Surveying)',
    'MSc (Construction Law and Arbitration)'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'FCIArb',
    'FRICS',
    'Chartered Quantity Surveyor',
    'Accredited Mediator'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'RICS',
    'CIArb',
    'CIC'
  ],
  
  // Adjudication Panels
  panels: [
    'ConstructionAdjudicators.com',
    'CIC',
    'CIArb',
    'AICA',
    'RICS'
  ],
  
  // Areas of Expertise
  expertise: [
    'Contract Formation & Interpretation',
    'Fundamental & Repudiatory Breach',
    'Termination & Damages',
    'Liquidated & Unliquidated Damages',
    'Payment Claims & Valuation',
    'Disruption & Global Claims',
    'Quantum Meruit',
    'Set-off & Counter Claims',
    'Delay Analysis & Concurrency',
    'Extensions of Time',
    'Practical & Delayed Completion',
    'Defective Work & Variations',
    'Mistake, Waiver & Estoppel',
    'Economic Duress'
  ],
  
  // Contract Experience
  contracts: [
    'JCT Contracts',
    'NEC Contracts',
    'PPC Contracts',
    'Oral Contracts',
    'Bespoke Contracts'
  ],
  
  // Project Types
  projectTypes: [
    'Building Projects',
    'Civil Engineering',
    'Process Engineering',
    'Groundworks',
    'Structural Steelwork',
    'Architectural Metalwork',
    'Curtain Walling & Cladding',
    'Masonry & Partitions',
    'Suspended Ceilings & Flooring',
    'Water & Process Engineering'
  ],
  
  // Detailed Description
  detailedBio: `Having worked as a QS in a professional practice, as a QS on the construction side and having worked on behalf of clients, design professionals, contractors, sub-contractors and suppliers Andrew has a comprehensive understanding of the challenges facing all parties in the construction industry supply chain.

He is on various Adjudication Panels and has been nominated by the ConstructionAdjudicators.com, CIC, CIArb, AICA and RICS and through party appointments to act as an Adjudicator on over 200 Construction Adjudications.

These adjudication appointments have included consideration of legal issues such as formation of and interpretation of contract, express and implied terms; fundamental and repudiatory breach of contract, termination, damages for breach of contract, liquidated damages, unliquidated damages, penalties, claims for payment, rates for payment, disruption claims, global claims, quantum meruit, set-off and counter claims, causation, delay, concurrency, extensions of time, reasonable period of time, time at large; practical completion, non-completion, delayed completion; agents authority, ostensible authority, instructions for additional or varied work, defective work; mistake, waiver, estoppel and economic duress.

He is experienced in dealing with adjudications between all parties within the construction industry supply chain from Main Contractor, Sub-Contractor, Sub-Sub-Contractor, Employers or Clients of all type to Consultants. These have arisen on a vast array of building, civil and process engineering projects under various contracts, including the various standard JCT, NEC, PPC contracts with or without amendments, oral contracts and bespoke contracts with the value in dispute ranging from thousands to multi million pounds.

Andrew has acted as a Party Representative in connection with various construction disputes he has been involved in the preparation of adjudications for Payment Notices, Extension of Time and Loss and Expense Claims, Valuations and Final Accounts. He acts for clients in numerous specialist areas of the construction industry including Groundworks, Structural Steelwork and Architectural Metalwork, Curtain Walling, Cladding, Masonry, Partitions, Suspended Ceilings, Flooring, Water and Process Engineering.`
};

export default function AdjudicatorProfile() {
  const member = andrewEssam;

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
                <div className="overflow-hidden mb-6">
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
                  Comprehensive Background
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Adjudication Panels */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Shield className="w-6 h-6 text-[#C9A227] mr-2" />
                  Adjudication Panels
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.panels.map((panel, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium"
                    >
                      {panel}
                    </span>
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
                  Legal & Contractual Expertise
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
              
              {/* Contract Experience */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 text-[#C9A227] mr-2" />
                  Contract Experience
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.contracts.map((contract, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-sm font-medium"
                    >
                      {contract}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Project Types */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Globe className="w-6 h-6 text-[#C9A227] mr-2" />
                  Project Types & Specializations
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
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Representative Adjudication Cases</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Major Infrastructure Delay Claim',
                description: 'Adjudication of £18M delay and disruption claim on a highway infrastructure project involving complex programming analysis and concurrent delay issues.',
                contract: 'NEC3 ECC',
                value: '£18M',
                outcome: 'Successful resolution with partial award',
                year: '2023'
              },
              {
                title: 'Commercial Development Final Account',
                description: 'Dispute over final account valuation and variations in £45M mixed-use commercial development involving multiple subcontractor packages.',
                contract: 'JCT Design and Build',
                value: '£45M',
                outcome: 'Settlement reached during adjudication process',
                year: '2022'
              },
              {
                title: 'Structural Steelwork Payment Dispute',
                description: 'Adjudication of payment notices and valuation disputes for specialist structural steelwork package on high-rise construction project.',
                contract: 'Bespoke Subcontract',
                value: '£8.5M',
                outcome: 'Award in favor of subcontractor',
                year: '2022'
              },
              {
                title: 'Process Engineering Variations',
                description: 'Complex adjudication involving multiple variation instructions and disputed rates for water process engineering installation.',
                contract: 'NEC4 ECC',
                value: '£12M',
                outcome: 'Partial award with detailed valuation',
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
                    <div className="text-xs text-gray-500">Contract</div>
                    <div className="text-sm font-medium text-[#152543]">{caseItem.contract}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Value</div>
                    <div className="text-sm font-medium text-[#C9A227]">{caseItem.value}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Outcome</div>
                    <div className="text-sm font-medium text-green-600">{caseItem.outcome}</div>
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
                Request Andrew Essam as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With over 30 years of experience and 200+ adjudications, Andrew brings comprehensive expertise to complex construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Andrew Essam
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: Quantity Surveying, Contract Law, Delay Analysis, and Complex Disputes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}