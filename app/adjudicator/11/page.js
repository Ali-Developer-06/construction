// src/app/adjudicator/[id]/page.js (Robert Ames - id ko aap set karein)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Users, Building, Scale, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import RobertAmes from '../../../public/images/RobertAmes.jpg'

// Robert Ames Profile Data
const robertAmes = {
  id: 11, // Ya aapki preferred ID
  name: 'Robert Ames',
  role: 'Chartered Quantity Surveyor & Adjudicator',
  image: RobertAmes,
  bio: 'With some 40 years experience in the construction industry, Bob\'s background is as a Chartered Quantity Surveyor.',
  experience: '40+ Years',
  cases: '280+',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    '40+ years construction industry experience',
    'Chartered Quantity Surveyor background',
    '280+ adjudication appointments',
    'Henry Cooper Consultants since 1992',
    'Reported case law experience'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'FRICS',
    'MCIArb'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'RICS',
    'TeCSA',
    'RIBA',
    'CIOB'
  ],
  
  // Key Experience Areas
  experienceAreas: [
    'Measurement & Valuation of Construction Works',
    'Loss and Expense Claims Evaluation',
    'Extensions of Time Assessment',
    'Contractual Dispute Resolution',
    'Standard Forms of Contract Expertise',
    'Sub-contract Disputes'
  ],
  
  // Employment Background
  employmentHistory: [
    'Large & Medium Contracting Organizations',
    'Local Authorities',
    'Professional QS Firms',
    'Henry Cooper Consultants (since 1992)'
  ],
  
  // Contract Knowledge
  contractKnowledge: [
    'JCT Suite',
    'NEC Contracts',
    'ICE Conditions',
    'FIDIC Contracts',
    'Various Sub-contract Forms'
  ],
  
  // Industry Sectors
  industrySectors: [
    'Construction',
    'Civil Engineering',
    'Process Engineering',
    'Building & Infrastructure'
  ],
  
  // Reported Cases
  reportedCases: [
    'Samuel Thomas Construction Ltd –v- Anon [2000] (TCC unreported)',
    'Westminster Building Company Limited –v- Andrew Beckingham [2004] EWHC 138 (TCC)'
  ],
  
  // Dispute Types Handled
  disputeTypes: [
    'Valuation Disputes',
    'Loss and Expense Claims',
    'Extensions of Time',
    'Contract Interpretation',
    'Payment Disputes',
    'Quality & Defects',
    'Termination Issues'
  ],
  
  // Detailed Bio
  detailedBio: `With some 40 years experience in the construction industry Bob's background is as a Chartered Quantity Surveyor.

He has been employed by large and medium sized contracting organisations, Local Authorities and professional quantity surveying firms. His experience covers a range of issues that regularly occur within the construction industry.

As a quantity surveyor he is familiar with the measurement and valuation of construction works and the problems that can be encountered. He is also experienced in the evaluation of loss and expense claims and extensions of times.

Since 1992 Bob has worked for Henry Cooper Consultants where he deals with contractual disputes and provides expertise on contractual matters. He has a working knowledge of the main standard forms of contract and sub-contract within the construction, civil engineering and process engineering industries.

Bob regularly acts as an adjudicator and as of March 2019 has been appointed over 280 times. The disputes decided by him have included issues of valuation, loss and expense, extensions of time and contract terms. Bob was the Adjudicator in Samuel Thomas Construction Ltd –v- Anon [2000] (TCC unreported) and Westminster Building Company Limited –v- Andrew Beckingham [2004] EWHC 138 (TCC).`
};

export default function AdjudicatorProfile() {
  const member = robertAmes;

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
                      <Scale className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Adjudications: {member.cases}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Building className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Location: {member.location}</span>
                    </div>
                  </div>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <div className="text-xl font-bold text-[#152543]">40+</div>
                      <div className="text-xs text-gray-500">Years</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-[#152543]">280+</div>
                      <div className="text-xs text-gray-500">Cases</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-[#152543]">4</div>
                      <div className="text-xs text-gray-500">Bodies</div>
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
                <h2 className="text-2xl font-bold text-[#152543] mb-4">Professional Profile</h2>
                <p className="text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </div>
              
              {/* Qualifications Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Professional Qualifications */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Award className="w-5 h-5 text-blue-600 mr-2" />
                    Professional Qualifications
                  </h3>
                  <ul className="space-y-2">
                    {member.professionalQualifications.map((qual, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mr-3 shadow-sm">
                          <span className="text-blue-600 font-bold">{qual.charAt(0)}</span>
                        </div>
                        <span className="font-medium">{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Professional Bodies */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Users className="w-5 h-5 text-green-600 mr-2" />
                    Professional Bodies
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {member.professionalBodies.map((body, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-green-600 mr-2"></div>
                        <span className="text-gray-700 text-sm">{body}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Experience Areas */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 text-[#C9A227] mr-2" />
                  Key Areas of Expertise
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.experienceAreas.map((area, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-sm font-medium"
                    >
                      {area}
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
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Detailed Bio & History */}
            <div>
              {/* Detailed Bio */}
              <div className="bg-white rounded-xl p-8 border border-gray-200 mb-6">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Career Background
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Employment History */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Building className="w-6 h-6 text-[#C9A227] mr-2" />
                  Employment Background
                </h3>
                <div className="space-y-3">
                  {member.employmentHistory.map((employer, index) => (
                    <div key={index} className="flex items-center text-white/90">
                      <CheckCircle className="w-4 h-4 text-[#C9A227] mr-3" />
                      <span>{employer}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Right Column - Expertise & Cases */}
            <div className="space-y-6">
              {/* Contract Knowledge */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Scale className="w-6 h-6 text-[#C9A227] mr-2" />
                  Contract Knowledge
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {member.contractKnowledge.map((contract, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span className="text-gray-700 text-sm">{contract}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Dispute Types Handled */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <TrendingUp className="w-6 h-6 text-[#C9A227] mr-2" />
                  Dispute Types Handled
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.disputeTypes.map((type, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Reported Cases */}
              <div className="bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-xl p-8 border border-[#C9A227]/30">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#152543] mr-2" />
                  Reported Cases
                </h3>
                <div className="space-y-4">
                  {member.reportedCases.map((caseItem, index) => (
                    <div key={index} className="bg-white/80 rounded-lg p-4">
                      <div className="text-sm font-medium text-[#152543] mb-1">
                        Case {index + 1}
                      </div>
                      <div className="text-gray-600 text-sm font-mono">
                        {caseItem}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Sectors & Milestones */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Industry Experience & Milestones</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Industry Sectors */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
              <h3 className="text-xl font-bold text-[#152543] mb-6 flex items-center">
                <Building className="w-6 h-6 text-blue-600 mr-2" />
                Industry Sectors
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {member.industrySectors.map((sector, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mr-3 shadow-sm">
                      <span className="text-blue-600 font-bold">{index + 1}</span>
                    </div>
                    <span className="font-medium text-gray-700">{sector}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Career Milestones */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8">
              <h3 className="text-xl font-bold text-[#152543] mb-6 flex items-center">
                <Clock className="w-6 h-6 text-green-600 mr-2" />
                Career Milestones
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-3 h-3 rounded-full bg-green-600 mt-1.5 mr-3"></div>
                  <div>
                    <div className="font-bold text-gray-800">40+ Years</div>
                    <div className="text-sm text-gray-600">Construction Industry Experience</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 rounded-full bg-green-600 mt-1.5 mr-3"></div>
                  <div>
                    <div className="font-bold text-gray-800">Since 1992</div>
                    <div className="text-sm text-gray-600">Henry Cooper Consultants</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 rounded-full bg-green-600 mt-1.5 mr-3"></div>
                  <div>
                    <div className="font-bold text-gray-800">280+ Appointments</div>
                    <div className="text-sm text-gray-600">Adjudication Cases (as of March 2019)</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 rounded-full bg-green-600 mt-1.5 mr-3"></div>
                  <div>
                    <div className="font-bold text-gray-800">Multiple</div>
                    <div className="text-sm text-gray-600">Reported TCC Cases</div>
                  </div>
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
                <Scale className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Request Robert Ames as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With over 40 years of QS experience and 280+ adjudications, Robert brings unparalleled expertise in quantity surveying disputes and contractual matters.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="text-center p-4 bg-white/10 rounded-lg">
                  <div className="text-2xl font-bold text-white">40+</div>
                  <div className="text-white/70 text-sm">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-lg">
                  <div className="text-2xl font-bold text-white">280+</div>
                  <div className="text-white/70 text-sm">Adjudications</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Robert Ames
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: Quantity Surveying, Valuation Disputes, Loss & Expense Claims, Contract Interpretation</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}