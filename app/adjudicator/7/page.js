// src/app/adjudicator/7/page.js (Patrick Waterhouse)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target, Zap, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import PatrickWaterhouse from '../../../public/images/PatrickWaterhouse.jpg'

// Patrick Waterhouse Profile Data
const patrickWaterhouse = {
  id: 7,
  name: 'Patrick Waterhouse',
  role: 'Chartered Civil Engineer & Adjudicator',
  image: PatrickWaterhouse,
  bio: 'Patrick is an adjudicator and consultant specialising in NEC, JCT, IChemE, ACE and PFI contracts. He advises clients on disputes and contract issues in construction and engineering.',
  experience: '25+ Years',
  cases: '180+',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Chartered Civil Engineer',
    'Accredited Mediator',
    'NEC & JCT Contracts Specialist',
    'PFI Project Advisor',
    'Training Course Tutor'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'BEng (Hons) Civil Engineering',
    'MBA (Business Administration)'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'CEng (Chartered Engineer)',
    'FICE (Fellow)',
    'FCIArb (Fellow)',
    'FCInstCES (Fellow)',
    'FCMI (Fellow)'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'Association for Consultancy and Engineering',
    'Chartered Institute of Arbitrators',
    'Construction Industry Council',
    'Institution of Chemical Engineers',
    'Institution of Civil Engineers',
    'Technology and Construction Solicitors Association'
  ],
  
  // Adjudication Panels
  panels: [
    'Institution of Civil Engineers (ICE)',
    'Institution of Chemical Engineers',
    'Chartered Institute of Arbitrators',
    'Technology & Construction Solicitors Association',
    'Royal Institute of British Architects',
    'Association for Consultancy and Engineering',
    'Construction Industry Council'
  ],
  
  // Specialties
  specialties: [
    'Construction Contracts',
    'Dispute Resolution',
    'Adjudication',
    'Mediation',
    'NEC Contracts',
    'JCT Contracts',
    'PFI Projects',
    'Contracts Training'
  ],
  
  // Additional Roles
  additionalRoles: [
    'ICE Register of Mediators/Conciliators',
    'NEC4 & NEC3 Tutor',
    'PFI Project Advisor',
    'Training Course Developer'
  ],
  
  // Contract Specializations
  contractSpecializations: [
    'NEC Contracts (All versions)',
    'JCT Contracts Suite',
    'IChemE Contracts',
    'ACE Agreements',
    'PFI Contracts'
  ],
  
  // Training Programs
  trainingPrograms: [
    'NEC4 Project Manager Accreditation',
    'NEC3 Project Manager Accreditation',
    'Supervisor Accreditation Programmes',
    'Service Manager Accreditation',
    'Contract Law Workshops',
    'Commercial Practice Training'
  ],
  
  // Detailed Description
  detailedBio: `Patrick is a Chartered Civil Engineer, an Accredited Mediator and an Adjudicator for disputes under construction contracts. Patrick is on the panels of adjudicators of The Institution of Civil Engineers, The Institution of Chemical Engineers, The Chartered Institute of Arbitrators, The Technology & Construction Solicitors' Association, the Royal Institute of British Architects, The Association for Consultancy and Engineering and the Construction Industry Council. He is also on the ICE's Register of Mediators/Conciliators.

He delivers a range of training courses in the areas of NEC, JCT & PFI contracts, contract law and commercial practice. He is a tutor for the NEC4 and NEC3 Project Manager, Supervisor and Service Manager Accreditation Programmes.

Patrick is an advisor to PFI project companies in respect of dispute resolution and high value contract changes.`
};

export default function AdjudicatorProfile() {
  const member = patrickWaterhouse;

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
                      <span>Cases: {member.cases}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Location: {member.location}</span>
                    </div>
                  </div>
                  
                  {/* Fellowship Badges */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-center p-2 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                        <div className="text-xs text-blue-600">FICE</div>
                        <div className="text-[10px] text-blue-500">Fellow</div>
                      </div>
                      <div className="text-center p-2 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                        <div className="text-xs text-green-600">FCIArb</div>
                        <div className="text-[10px] text-green-500">Fellow</div>
                      </div>
                      <div className="text-center p-2 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                        <div className="text-xs text-purple-600">FCMI</div>
                        <div className="text-[10px] text-purple-500">Fellow</div>
                      </div>
                      <div className="text-center p-2 bg-gradient-to-r from-[#C9A227]/20 to-[#d4b240]/20 rounded-lg">
                        <div className="text-xs text-[#152543]">CEng</div>
                        <div className="text-[10px] text-[#152543]">Chartered</div>
                      </div>
                    </div>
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
                        <span className="text-sm">{qual}</span>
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
                        <span className="text-sm">{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Additional Roles */}
                <div className="bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Star className="w-5 h-5 text-[#C9A227] mr-2" />
                    Additional Roles
                  </h3>
                  <ul className="space-y-2">
                    {member.additionalRoles.slice(0, 3).map((role, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                        <span className="text-sm">{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Specialties Badges */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Zap className="w-6 h-6 text-[#C9A227] mr-2" />
                  Specialties
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.specialties.map((specialty, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Experience Section */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Expertise & Panel Memberships</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Detailed Bio & Panels */}
            <div className="space-y-6">
              {/* Professional Bodies */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Shield className="w-6 h-6 text-[#C9A227] mr-2" />
                  Professional Bodies Membership
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {member.professionalBodies.map((body, index) => (
                    <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{body}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Adjudication Panels */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Target className="w-6 h-6 text-[#C9A227] mr-2" />
                  Adjudication Panels
                </h3>
                <div className="space-y-3">
                  {member.panels.map((panel, index) => (
                    <div key={index} className="flex items-center text-white/90">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span className="text-sm">{panel}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Right Column - Contract Specializations & Training */}
            <div className="space-y-6">
              {/* Contract Specializations */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Contract Specializations
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.contractSpecializations.map((contract, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 rounded-lg text-sm font-medium border border-blue-200"
                    >
                      {contract}
                    </span>
                  ))}
                </div>
                
                {/* Detailed Description */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {member.detailedBio}
                  </div>
                </div>
              </div>
              
              {/* Training Programs */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border border-green-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <BookOpen className="w-6 h-6 text-green-600 mr-2" />
                  Training Programs & Accreditation
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {member.trainingPrograms.map((program, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{program}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-white/50 rounded-lg">
                  <div className="text-sm text-green-800 font-semibold">
                    NEC4 & NEC3 Tutor for Accreditation Programmes
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PFI & Major Projects Section */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">PFI Projects & High-Value Contract Advisory</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* PFI Expertise */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8">
              <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-purple-900 mb-3">PFI Project Advisory</h4>
              <p className="text-purple-800 text-sm">
                Advisor to PFI project companies for dispute resolution and high-value contract changes, 
                ensuring compliance and risk management in long-term infrastructure projects.
              </p>
            </div>
            
            {/* Contract Training */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-blue-900 mb-3">Training & Development</h4>
              <p className="text-blue-800 text-sm">
                Delivers comprehensive training in NEC, JCT & PFI contracts, contract law, 
                and commercial practice through structured accreditation programmes.
              </p>
            </div>
            
            {/* Dispute Resolution */}
            <div className="bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-xl p-8">
              <div className="w-12 h-12 rounded-full bg-[#C9A227] flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-[#152543] mb-3">Mediation & Conciliation</h4>
              <p className="text-[#152543] text-sm">
                Registered on ICE's Mediators/Conciliators panel, providing alternative 
                dispute resolution services for complex construction and engineering disputes.
              </p>
            </div>
          </div>
          
          {/* Case Examples */}
          <div className="mt-12 bg-gray-50 rounded-xl p-8">
            <h3 className="text-xl font-bold text-[#152543] mb-6">Representative Engagements</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-3"></div>
                  <span className="font-semibold text-[#152543]">NEC Contract Dispute</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Adjudication of £15M dispute on major infrastructure project involving NEC4 
                  contract interpretation and delay claims resolution.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mr-3"></div>
                  <span className="font-semibold text-[#152543]">PFI Contract Review</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Advisory role for £50M PFI healthcare facility contract variations and 
                  long-term service agreement compliance issues.
                </p>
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
                <Star className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Engage Patrick Waterhouse for Complex Contract Matters
              </h3>
              <p className="text-white/80 mb-6">
                With extensive experience across NEC, JCT, PFI contracts and multiple professional fellowships, 
                Patrick provides expert adjudication and advisory services for high-value construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Request Patrick Waterhouse
                </Link>
                
                <Link 
                  href="/contact" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  Training & Advisory Inquiries
                </Link>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/20">
                <div className="text-white/60 text-sm">
                  <p>Specializes in: NEC Contracts • JCT Contracts • PFI Projects • Contract Training • Mediation</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}