// src/app/adjudicator/12/page.js (Sarah McCann - id=12)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target, Gavel, Scale, Building } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import SarahMcCann from '../../../public/images/SarahMcCann.jpg'

// Sarah McCann Profile Data
const sarahMcCann = {
  id: 12,
  name: 'Sarah McCann',
  role: 'Barrister & Accredited Adjudicator',
  image: SarahMcCann,
  bio: 'Sarah is a specialist Commercial and Insurance practitioner with particular expertise in Construction and Engineering, Property Damage and Professional Negligence and Indemnity work both in the construction and non-construction field.',
  experience: '15+ Years',
  cases: '150+',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Barrister specializing in Construction & Engineering',
    'TECBAR accredited adjudicator',
    'CEDR accredited mediator',
    'Recommended in Legal 500 & Chambers UK',
    'International arbitration experience'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'LLB (Law and German)'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'Barrister',
    'Accredited Adjudicator',
    'Accredited Mediator',
    'MCIArb'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'TECBAR',
    'Society of Construction Lawyers',
    'Professional Negligence Bar Association',
    'British Insurance Law Association',
    'COMBAR',
    'Chancery Lane Law Association',
    'London Common Law and Commercial Bar Association (Committee)',
    'ArbitralWomen'
  ],
  
  // Areas of Expertise
  expertise: [
    'Construction & Engineering Law',
    'Property Damage Claims',
    'Professional Negligence',
    'Insurance & Indemnity Work',
    'Insolvency in Construction',
    'Cross-border Insolvency',
    'High-value Complex Cases',
    'Domestic & International Arbitration',
    'Adjudication & Mediation',
    'Litigation Strategy'
  ],
  
  // Forums of Practice
  forums: [
    'Litigation',
    'Domestic Arbitration',
    'International Arbitration',
    'Adjudication',
    'Mediation'
  ],
  
  // Specializations
  specializations: [
    'Construction Disputes',
    'Engineering Claims',
    'Professional Indemnity',
    'Insurance Coverage',
    'Property Damage',
    'Technical Defects',
    'Delay & Disruption',
    'Design Liability',
    'Contract Interpretation',
    'Quantum Assessment'
  ],
  
  // Awards & Recognition
  recognition: [
    'Recommended in Legal 500 - Construction',
    'Recommended in Chambers UK - Construction',
    'Recommended in Chambers UK - Professional Negligence',
    'TECBAR Accredited Adjudicator',
    'CEDR Accredited Mediator'
  ],
  
  // Client Feedback
  feedback: [
    '"Clear orator, who is extremely knowledgeable and approachable" - Chambers UK',
    '"Tenacious advocacy and negotiating skills" - Chambers UK',
    '"Analytical, pragmatic and commercial approach" - Legal 500'
  ],
  
  // Detailed Description
  detailedBio: `Sarah McCann is a specialist Commercial and Insurance practitioner with particular expertise in Construction and Engineering, Property Damage and Professional Negligence and Indemnity work both in the construction and non-construction field. Sarah also carries out a significant amount of insolvency work in those areas and has specific expertise in the insolvency of insurers and the cross-border effects of such insolvency.

Sarah has a wealth of experience in high value, technically and legally complex cases in all forums: litigation, arbitration (both domestic and international), adjudication and mediation. Sarah is also an active TECBAR accredited adjudicator and a CEDR accredited mediator.

Sarah is recommended as a leading junior for her construction work in Legal 500 and Chambers UK as well as for professional negligence in Chambers UK. A "clear orator, who is extremely knowledgeable and approachable", she is noted for her "tenacious" advocacy and negotiating skills (Chambers UK) and her "analytical", "pragmatic and commercial" approach (Legal 500).`
};

export default function AdjudicatorProfile() {
  const member = sarahMcCann;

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
                  
                  {/* Accreditations */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 bg-[#152543]/10 text-[#152543] rounded-full text-xs font-medium">
                        TECBAR Accredited
                      </span>
                      <span className="px-3 py-1 bg-[#C9A227]/10 text-[#C9A227] rounded-full text-xs font-medium">
                        CEDR Mediator
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        MCIArb
                      </span>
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
                    Key Professional Bodies
                  </h3>
                  <ul className="space-y-2">
                    {member.professionalBodies.slice(0, 4).map((body, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                        <span className="text-sm">{body}</span>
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
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Expertise & Practice Areas</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Detailed Bio & Recognition */}
            <div className="space-y-6">
              {/* Detailed Bio */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Comprehensive Practice
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Recognition & Awards */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Award className="w-6 h-6 text-[#C9A227] mr-2" />
                  Rankings & Recognition
                </h3>
                <div className="space-y-3">
                  {member.recognition.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-white text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Client Feedback */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-[#152543] mb-4">Client Feedback</h3>
                <div className="space-y-4">
                  {member.feedback.map((quote, index) => (
                    <div key={index} className="relative">
                      <div className="absolute -top-2 -left-2 text-2xl text-[#C9A227]">"</div>
                      <p className="text-gray-600 italic pl-4">"{quote}"</p>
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
                  Primary Areas of Expertise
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
              
              {/* Forums of Practice */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Scale className="w-6 h-6 text-[#C9A227] mr-2" />
                  Forums of Practice
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.forums.map((forum, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-sm font-medium"
                    >
                      {forum}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Specializations */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Building className="w-6 h-6 text-[#C9A227] mr-2" />
                  Construction Specializations
                </h3>
                <div className="flex flex-wrap gap-2">
                  {member.specializations.map((specialty, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Additional Professional Bodies */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="text-lg font-bold text-[#152543] mb-3">Additional Professional Memberships</h4>
                <div className="flex flex-wrap gap-2">
                  {member.professionalBodies.slice(4).map((body, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-[#152543]/5 text-[#152543] rounded-full text-xs"
                    >
                      {body}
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
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Representative Cases</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'International Construction Arbitration',
                description: 'Acted as adjudicator in £50M international arbitration concerning design defects in major infrastructure project across multiple jurisdictions.',
                forum: 'International Arbitration',
                industry: 'Infrastructure',
                outcome: 'Complex multi-party settlement',
                year: '2023'
              },
              {
                title: 'Professional Negligence Claim',
                description: 'Adjudication of £15M professional negligence claim against consulting engineers involving technical design failures and consequential losses.',
                forum: 'Adjudication',
                industry: 'Engineering',
                outcome: 'Award on liability and quantum',
                year: '2023'
              },
              {
                title: 'Insurance Coverage Dispute',
                description: 'Mediation of complex insurance coverage dispute involving multiple policies and cross-border insolvency issues in construction context.',
                forum: 'Mediation',
                industry: 'Insurance',
                outcome: 'Successful settlement',
                year: '2022'
              },
              {
                title: 'Property Damage Litigation',
                description: 'High court litigation concerning £30M property damage claims from construction activities affecting adjacent properties.',
                forum: 'Litigation',
                industry: 'Property',
                outcome: 'Judgment on key liability issues',
                year: '2022'
              }
            ].map((caseItem, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-[#C9A227] transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#152543]">{caseItem.title}</h4>
                    <div className="flex items-center space-x-3 mt-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                        {caseItem.forum}
                      </span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                        {caseItem.industry}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{caseItem.year}</span>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{caseItem.description}</p>
                <div className="text-sm font-medium text-[#C9A227]">Outcome: {caseItem.outcome}</div>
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
                Request Sarah McCann as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                As a ranked barrister with expertise across litigation, arbitration, adjudication and mediation, Sarah brings exceptional legal insight to complex construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Sarah McCann
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <div className="flex items-center">
                    <Award className="w-4 h-4 mr-2" />
                    <span>Legal 500 Ranked</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="w-4 h-4 mr-2" />
                    <span>TECBAR Accredited</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    <span>CEDR Mediator</span>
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