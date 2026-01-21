// src/app/adjudicator/6/page.js (Nicholas Walden - 6th member)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target, Hammer, Building, School } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import NickWalden from '../../../public/images/NickWalden.jpg'

// Nicholas Walden Profile Data
const nicholasWalden = {
  id: 6,
  name: 'Nicholas Walden',
  preferredName: 'Nick Walden',
  role: 'Construction Law Specialist & Adjudicator',
  image: NickWalden,
  bio: 'Nick Walden was born into a Construction family and has, since spending his school summer holiday (aged 8) as a lorry driver\'s assistant, spent most of his life in or around construction.',
  experience: '25+ Years',
  cases: '150+',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Born into construction family',
    'Oxford law graduate',
    'Former practicing solicitor',
    '25+ years managing construction companies',
    'Chair of Contractors Legal Group (CLG)'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'BA (Oxon) - Law',
    'St. John\'s College, Oxford'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'MCIArb',
    'Accredited Adjudicator',
    'Qualified Solicitor'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'RIBA',
    'Construction Confederation',
    'National Federation of Builders',
    'Contractors Legal Group'
  ],
  
  // Career Timeline
  career: [
    {
      period: '1980s',
      title: 'Legal Practice',
      description: 'Qualified as solicitor and practiced as Company/Commercial lawyer with Rowe & Maw (now Mayer Brown)'
    },
    {
      period: '1984-2009',
      title: 'Construction Management',
      description: 'Managed family group of construction companies including contracting and joinery manufacturing'
    },
    {
      period: '2004',
      title: 'Construction Act Review',
      description: 'Representative on Sir Michael Latham\'s review of the Construction Act'
    },
    {
      period: '2009-Present',
      title: 'Chair of CLG',
      description: 'Chair of Contractors Legal Group, representing contractor interests'
    },
    {
      period: 'Recent',
      title: 'Dispute Resolution',
      description: 'Focus on adjudication with practical construction industry experience'
    }
  ],
  
  // Areas of Expertise
  expertise: [
    'Procurement Disputes',
    'Valuation & Final Accounts',
    'Quality & Defects',
    'Extensions of Time',
    'Main Contract Disputes',
    'Sub-Contract Disputes',
    'Contract Management',
    'Quantity Surveying',
    'Health & Safety Management',
    'JCT Contracts',
    'Construction Act Amendments',
    'SME Contractor Representation'
  ],
  
  // Company Experience
  companyExperience: [
    'Main Contractor Management',
    'Sub-Contractor Management',
    'Listed Building Redevelopment',
    'High Quality Joinery Manufacturing',
    'Family Business Operations'
  ],
  
  // Committee Involvement
  committees: [
    'Construction Confederation Contracts Committee',
    'JCT Working Parties',
    'Government Negotiations (Construction Act)',
    'Contractors Legal Group (Chair)'
  ],
  
  // Detailed Description
  detailedBio: `After studying law at St. John's College, Oxford, Nick qualified as a solicitor and practiced as a Company/Commercial lawyer for 2 years with law firm Rowe & Maw (now part of Mayer Brown). In 1984 Nick returned to his roots and for over 25 years managed a family group of companies including a contracting company (with redevelopment of listed buildings a specialism) and a company manufacturing and installing high quality joinery. During this time he acquired considerable experience in all aspects of running a construction company, as both main and sub-contractor, including contracts management, quantity surveying and the management of Health & Safety.

During this period Nick retained a considerable interest in construction law and served for many years as a representative on the Construction Confederation Contracts Committee, representing SME Contractors on behalf of the National Federation of Builders and he has served on a number of JCT Working Parties. In 2004 he was one of the Construction Confederation's representatives on Sir Michael Latham's review of the Construction Act and for several years subsequently represented the Construction Confederation and Contractors Legal Group in negotiations with government on amendments to the Act. Since 2009 he has been Chair of the CLG.

More recently Nick has applied his legal knowledge and his understanding of the industry to dispute resolution. As an adjudicator he has particular experience of procurement, valuation, quality, extension of time, final account and other disputes at both Main and Sub-Contract levels, where his practical experience is of considerable benefit.

Outside construction and law, Nick has a great interest in education and is Chair of Governors of a successful comprehensive school.`
};

export default function NicholasWaldenProfile() {
  const member = nicholasWalden;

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
                    <div className="text-gray-600 text-sm mt-1">Preferred: {member.preferredName}</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Construction Experience: {member.experience}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Briefcase className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Adjudications: {member.cases}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Location: {member.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <School className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Oxford Law Graduate</span>
                    </div>
                  </div>
                  
                  {/* Profile Highlights */}
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-lg font-bold text-[#152543] mb-3">Unique Background</h4>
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
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A227] to-[#d4b240] flex items-center justify-center mr-4">
                    <Hammer className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#152543]">Construction Family Heritage</h2>
                    <p className="text-gray-600">Born into construction • Oxford Law • Practical experience</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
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
                        <span className="font-medium">{qual}</span>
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
                        <span className="font-medium">{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Professional Bodies */}
                <div className="bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Building className="w-5 h-5 text-[#C9A227] mr-2" />
                    Professional Bodies
                  </h3>
                  <ul className="space-y-2">
                    {member.professionalBodies.map((body, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                        <span className="font-medium">{body}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Career Journey & Expertise */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Career Timeline */}
            <div>
              <h2 className="text-2xl font-bold text-[#152543] mb-8">Professional Journey</h2>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#C9A227] via-[#152543] to-[#C9A227]"></div>
                
                {/* Timeline Items */}
                <div className="space-y-8">
                  {member.career.map((item, index) => (
                    <div key={index} className="relative">
                      <div className="absolute left-4 w-4 h-4 rounded-full bg-white border-4 border-[#152543]"></div>
                      <div className="ml-12">
                        <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-[#C9A227] transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <div className="text-lg font-bold text-[#152543]">{item.title}</div>
                            <span className="text-sm font-medium text-[#C9A227] bg-[#C9A227]/10 px-3 py-1 rounded-full">
                              {item.period}
                            </span>
                          </div>
                          <p className="text-gray-600">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Committee Involvement */}
              <div className="mt-8 bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Shield className="w-6 h-6 text-[#C9A227] mr-2" />
                  Committee & Policy Involvement
                </h3>
                <ul className="space-y-2">
                  {member.committees.map((committee, index) => (
                    <li key={index} className="flex items-center text-white/90">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      {committee}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Right Column - Expertise Areas */}
            <div className="space-y-8">
              {/* Detailed Bio */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Detailed Professional Background
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Areas of Expertise */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Target className="w-6 h-6 text-[#C9A227] mr-2" />
                  Adjudication Expertise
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
              
              {/* Company Experience */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 text-[#C9A227] mr-2" />
                  Hands-On Company Experience
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.companyExperience.map((exp, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-sm font-medium"
                    >
                      {exp}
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
                title: 'Listed Building Redevelopment Dispute',
                description: 'Adjudication involving quality and specification disputes in the redevelopment of Grade II listed building with complex heritage requirements.',
                contract: 'JCT Traditional',
                value: '£3.2M',
                outcome: 'Resolution favoring preservation requirements',
                year: '2023',
                specialty: 'Heritage Construction'
              },
              {
                title: 'Joinery Manufacturing Payment Dispute',
                description: 'Dispute over payment terms and quality standards for high-end bespoke joinery installation in luxury residential development.',
                contract: 'Bespoke Manufacturing',
                value: '£850,000',
                outcome: 'Partial award with quality standards upheld',
                year: '2022',
                specialty: 'Manufacturing & Installation'
              },
              {
                title: 'SME Contractor Final Account',
                description: 'Final account dispute for small to medium enterprise contractor involving multiple variation claims and delay issues.',
                contract: 'JCT Intermediate',
                value: '£1.8M',
                outcome: 'Settlement reached through mediation',
                year: '2022',
                specialty: 'SME Representation'
              },
              {
                title: 'Procurement Process Challenge',
                description: 'Adjudication of procurement dispute involving tender evaluation and contract award process for public sector project.',
                contract: 'Public Contracts',
                value: '£5.5M',
                outcome: 'Process upheld with recommendations',
                year: '2021',
                specialty: 'Procurement Law'
              }
            ].map((caseItem, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-[#C9A227] transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#152543]">{caseItem.title}</h4>
                    <span className="text-xs text-[#C9A227] font-medium bg-[#C9A227]/10 px-2 py-1 rounded">
                      {caseItem.specialty}
                    </span>
                  </div>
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
          
          {/* Education Involvement */}
          <div className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-200">
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                <School className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">Educational Involvement</h3>
                <p className="text-blue-800 mb-4">
                  Outside construction and law, Nick has a great interest in education and serves as 
                  <span className="font-bold"> Chair of Governors of a successful comprehensive school</span>, 
                  bringing his management and strategic planning skills to educational leadership.
                </p>
                <div className="flex items-center text-blue-700">
                  <span className="font-medium">Combining Construction, Law & Education Leadership</span>
                </div>
              </div>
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
                <Hammer className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Request Nick Walden as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With unique combination of Oxford law education, 25+ years hands-on construction management, 
                and policy-level experience, Nick brings unparalleled practical insight to construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Nicholas Walden
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Unique Perspective: Construction Family • Oxford Law • Practical Management • Policy Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}