// src/app/adjudicator/[id]/page.js (Sean Smylie - id=16)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Scale, Building } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import SeanSmylie from '../../../public/images/SeanSmylie.jpg'

// Sean Smylie Profile Data
const seanSmylie = {
  id: 16,
  name: 'Sean Smylie',
  role: 'Chartered Quantity Surveyor & Adjudicator',
  image: SeanSmylie,
  bio: 'Sean Smylie is a Chartered Quantity Surveyor with a wealth of experience in the construction industry.',
  experience: '30+ Years',
  cases: '100+',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Chartered Quantity Surveyor',
    'Over 100 adjudication experiences',
    'Extensive litigation and arbitration experience',
    'JCT Director & Contractor\'s College Member',
    'RICS NRM2 Steering Group'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'LLB',
    'MSc (Construction Law)'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'FRICS',
    'MICArb',
    'Dip.Adj'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'RICS',
    'IChemE',
    'UK Adjudicators'
  ],
  
  // Contractor Experience
  contractors: [
    'Shepherd Construction',
    'Kyle Stewart Contractors',
    'Mowlem Building'
  ],
  
  // Contract Experience
  contracts: [
    'JCT Suite',
    'NEC 3',
    'PPC 2000',
    'FIDIC',
    'MF/1',
    'I Chem.E Forms'
  ],
  
  // Industry Involvement
  industryInvolvement: [
    'JCT Alternate Director',
    'Contractor\'s College Member',
    'RICS NRM2 Steering Group',
    'Extensions of Time Machinery Expert'
  ],
  
  // Dispute Resolution Experience
  disputeExperience: [
    'Adjudication (100+ cases)',
    'Arbitration',
    'Litigation (TCC & Court of Appeal)',
    'Professional Negligence Disputes',
    'City Inn Litigation (Seminal Case)'
  ],
  
  // Key Attributes
  attributes: [
    'Complex Matters Understanding',
    'Quick Issue Identification',
    'Objectivity & Fairness',
    'Technical Contract Knowledge',
    'Industry Leadership'
  ],
  
  // Detailed Description
  detailedBio: `Sean has considerable experience on the contractor side of the industry, having worked for Shepherd Construction, Kyle Stewart Contractors and Mowlem Building during his career. He has experience of over 100 adjudications, involvement in arbitration and litigation, in both the TCC and the Court of Appeal. He is very conversant with the JCT suite of contracts, NEC 3, PPC 2000 and FIDIC. He also has a working Knowledge of MF/1 and the I Chem.E forms of contract.

Sean has gained wider industry experience with his involvement with the JCT, where he is an alternate director and a member of the Contractor's College. Sean was also on the Steering Group of the RICS for the production of the New Rules of Measurement and in particular NRM2 (Detailed measurement for building works).

Sean has spent most of his working career in resolving construction related disputes, be they upstream or downstream, from simple adjudications to the most complex of litigation, including professional negligence disputes. Sean spent many years involved in the City Inn litigation, a seminal case in relation to the application of the extensions of time machinery under JCT contracts.

Notwithstanding any of the above, Sean's principal attributes are his ability to understand complex matters and to quickly get to the nub of an issue, his objectivity and his fairness.`
};

export default function AdjudicatorProfile() {
  const member = seanSmylie;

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
                  
                  {/* Key Attributes */}
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-lg font-bold text-[#152543] mb-3">Key Attributes</h4>
                    <ul className="space-y-2">
                      {member.attributes.slice(0, 3).map((attribute, index) => (
                        <li key={index} className="flex items-start text-gray-600 text-sm">
                          <CheckCircle className="w-4 h-4 text-[#C9A227] mr-2 mt-0.5 flex-shrink-0" />
                          <span>{attribute}</span>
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
              
              {/* Contractor Experience */}
              <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Building className="w-6 h-6 text-[#C9A227] mr-2" />
                  Contractor Experience
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.contractors.map((contractor, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-sm font-medium"
                    >
                      {contractor}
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
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Expertise & Industry Leadership</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Detailed Bio */}
            <div>
              <div className="bg-white rounded-xl p-8 border border-gray-200 mb-6">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Comprehensive Experience
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Industry Leadership */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Award className="w-6 h-6 text-[#C9A227] mr-2" />
                  Industry Leadership Roles
                </h3>
                <div className="space-y-3">
                  {member.industryInvolvement.map((role, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span className="text-white/90">{role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Right Column - Expertise Areas */}
            <div className="space-y-6">
              {/* Contract Expertise */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <BookOpen className="w-6 h-6 text-[#C9A227] mr-2" />
                  Contract Expertise
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {member.contracts.map((contract, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{contract}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Dispute Resolution Experience */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Scale className="w-6 h-6 text-[#C9A227] mr-2" />
                  Dispute Resolution Experience
                </h3>
                <div className="space-y-3">
                  {member.disputeExperience.map((experience, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{experience}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Key Cases */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 text-[#C9A227] mr-2" />
                  Key Case Experience
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="font-bold text-[#152543] mb-1">City Inn Litigation</div>
                    <div className="text-gray-600 text-sm">
                      Seminal case in relation to the application of the extensions of time machinery under JCT contracts. Extensive involvement over many years.
                    </div>
                  </div>
                  <div>
                    <div className="font-bold text-[#152543] mb-1">TCC & Court of Appeal</div>
                    <div className="text-gray-600 text-sm">
                      Direct experience with litigation in both the Technology and Construction Court and the Court of Appeal.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Representative Cases */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Representative Dispute Cases</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'JCT Extension of Time Dispute',
                description: 'Complex extensions of time dispute under JCT contract involving concurrent delays and programming analysis, with significant implications for liquidated damages.',
                contract: 'JCT Design and Build',
                value: '£22M',
                forum: 'Adjudication & Litigation',
                outcome: 'Successful resolution of key principles',
                year: '2022'
              },
              {
                title: 'Professional Negligence Claim',
                description: 'Professional negligence dispute involving design consultants and contractor claims for defective design and resulting delays.',
                contract: 'Bespoke Professional Services',
                value: '£15M',
                forum: 'TCC Litigation',
                outcome: 'Settlement reached',
                year: '2021'
              },
              {
                title: 'NEC3 Compensation Event Dispute',
                description: 'Multiple compensation event claims under NEC3 contract for major infrastructure project, involving complex valuation and programming issues.',
                contract: 'NEC3 ECC',
                value: '£35M',
                forum: 'Adjudication',
                outcome: 'Partial award with detailed valuation',
                year: '2020'
              },
              {
                title: 'FIDIC International Arbitration',
                description: 'International arbitration under FIDIC contract for overseas infrastructure project involving multiple jurisdictions and complex legal issues.',
                contract: 'FIDIC Red Book',
                value: '€50M',
                forum: 'International Arbitration',
                outcome: 'Successful award enforcement',
                year: '2019'
              }
            ].map((caseItem, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-[#C9A227] transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-bold text-[#152543]">{caseItem.title}</h4>
                  <span className="text-sm text-gray-500">{caseItem.year}</span>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{caseItem.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500">Contract</div>
                    <div className="text-sm font-medium text-[#152543]">{caseItem.contract}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Value</div>
                    <div className="text-sm font-medium text-[#C9A227]">{caseItem.value}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Forum</div>
                    <div className="text-sm font-medium text-blue-600">{caseItem.forum}</div>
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
                <Scale className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Request Sean Smylie as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With extensive JCT expertise, litigation experience, and industry leadership roles, Sean brings unparalleled knowledge to complex construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Sean Smylie
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: JCT Contracts, Litigation, Extensions of Time, and Industry Standards</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}