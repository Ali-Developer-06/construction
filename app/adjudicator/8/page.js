// src/app/adjudicator/[id]/page.js (Paul Jensen - id=8 ya jo b aap rakhna chahte hain)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target, Gavel } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import PaulJensen from '../../../public/images/PaulJensen.jpg'

// Paul Jensen Profile Data
const paulJensen = {
  id: 8,
  name: 'Paul Jensen',
  role: 'Chartered Arbitrator & Barrister',
  image: PaulJensen,
  bio: 'Paul Jensen is a well known and experienced Chartered Quantity Surveyor Construction Arbitrator and Adjudicator with over 30 years\' experience dealing with construction disputes and contracts.',
  experience: '30+ Years',
  cases: 'Extensive',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Barrister & Chartered Arbitrator',
    'Over 30 years construction disputes experience',
    'Fellow of RICS & CIArb',
    'International arbitration appointments',
    'Lecturer in Construction Law'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'Barrister',
    'Chartered Arbitrator',
    'FRICS',
    'FCIArb'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'CIArb',
    'RICS',
    'RIBA',
    'TECSA',
    'Construction Industry Council'
  ],
  
  // Areas of Expertise
  expertise: [
    'Construction Arbitration',
    'International Arbitration',
    'Construction Adjudication',
    'Contract Law',
    'Dispute Resolution',
    'Quantity Surveying',
    'Delay & Disruption',
    'Professional Negligence',
    'Construction Claims',
    'Expert Determination',
    'Mediation',
    'Alternative Dispute Resolution'
  ],
  
  // Arbitration Experience
  arbitrationExperience: [
    'International Arbitration Appointments',
    'Domestic Construction Arbitration',
    'Commercial Arbitration',
    'Engineering Disputes',
    'Infrastructure Projects',
    'Building Contract Disputes',
    'Professional Negligence Claims',
    'Insurance Disputes'
  ],
  
  // Teaching & Lecturing
  teachingExperience: [
    'Construction Law Lecturer',
    'Arbitration Training',
    'Adjudication Workshops',
    'Professional Development',
    'CIArb Training Programs',
    'RICS CPD Events'
  ],
  
  // Detailed Description
  detailedBio: `Paul Jensen is a well known and experienced Chartered Quantity Surveyor Construction Arbitrator and Adjudicator with over 30 years' experience dealing with construction disputes and contracts.

Paul Jensen has extensive experience sitting as Arbitrator including international appointments and acting as advocate in Arbitrations.

Paul Jensen also has considerable experience in lecturing and teaching on the subject of Construction Law, Construction Arbitration and Adjudication at both the Chartered Institute of Arbitrators and the Royal Institution of Chartered Surveyors.`,
  
  // Additional Professional Details
  additionalInfo: `As a dual-qualified Barrister and Chartered Quantity Surveyor, Paul brings unique perspective to construction disputes. His practice spans both domestic and international jurisdictions, with particular expertise in complex technical disputes involving engineering issues, delay analysis, and quantum assessment.

Paul regularly acts as arbitrator in disputes under various institutional rules including ICC, LCIA, and ad-hoc arbitrations. He also serves as adjudicator under construction contracts and has been appointed to numerous high-value disputes across the construction sector.`
};

export default function AdjudicatorProfile() {
  const member = paulJensen;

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
                      <span>Arbitration: {member.cases} cases</span>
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
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Professional Qualifications */}
                <div className="bg-gradient-to-br from-[#152543]/10 to-[#C9A227]/10 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Award className="w-5 h-5 text-[#C9A227] mr-2" />
                    Professional Qualifications
                  </h3>
                  <ul className="space-y-3">
                    {member.professionalQualifications.map((qual, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mr-3 border border-[#C9A227]">
                          <span className="text-[#C9A227] font-bold text-sm">{index + 1}</span>
                        </div>
                        <span className="font-medium">{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Professional Bodies */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Users className="w-5 h-5 text-blue-600 mr-2" />
                    Professional Bodies
                  </h3>
                  <ul className="space-y-2">
                    {member.professionalBodies.map((body, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-blue-600 mr-3"></div>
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
                  Professional Background
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line mb-6">
                  {member.detailedBio}
                </div>
                <div className="text-gray-600 leading-relaxed">
                  {member.additionalInfo}
                </div>
              </div>
              
              {/* Teaching Experience */}
              <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <BookOpen className="w-6 h-6 text-green-600 mr-2" />
                  Teaching & Lecturing Experience
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.teachingExperience.map((item, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-white/70 backdrop-blur-sm text-green-800 rounded-full text-sm font-medium"
                    >
                      {item}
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
              
              {/* Arbitration Experience */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Gavel className="w-6 h-6 text-[#C9A227] mr-2" />
                  Arbitration Experience
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.arbitrationExperience.map((experience, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-sm font-medium"
                    >
                      {experience}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* International Recognition */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Globe className="w-6 h-6 text-[#C9A227] mr-2" />
                  International Recognition
                </h3>
                <div className="text-white/80">
                  <p className="mb-4">Paul Jensen accepts appointments in both domestic and international jurisdictions, with particular experience in:</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span className="text-white">ICC Arbitration</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span className="text-white">LCIA Arbitration</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span className="text-white">Ad-hoc Arbitration</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span className="text-white">UNCITRAL Rules</span>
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
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Representative Arbitration & Adjudication Cases</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'International Infrastructure Arbitration',
                description: 'ICC arbitration concerning €85M dispute over design defects and delay claims on a major European infrastructure project.',
                type: 'International Arbitration',
                value: '€85M',
                outcome: 'Partial award with detailed findings',
                year: '2023',
                rules: 'ICC Rules'
              },
              {
                title: 'Commercial Tower Adjudication',
                description: 'Adjudication of final account and variation claims on £60M commercial high-rise development involving complex M&E disputes.',
                type: 'Construction Adjudication',
                value: '£60M',
                outcome: 'Settlement reached post-adjudication',
                year: '2022',
                rules: 'Scheme for Construction Contracts'
              },
              {
                title: 'Energy Plant Arbitration',
                description: 'LCIA arbitration regarding performance guarantees and liquidated damages for £120M energy processing plant.',
                type: 'International Arbitration',
                value: '£120M',
                outcome: 'Final award issued',
                year: '2022',
                rules: 'LCIA Rules'
              },
              {
                title: 'Hospital Development Dispute',
                description: 'Adjudication of professional negligence claims and delay issues on £75M NHS hospital development project.',
                type: 'Construction Adjudication',
                value: '£75M',
                outcome: 'Successful resolution for employer',
                year: '2021',
                rules: 'JCT Adjudication'
              }
            ].map((caseItem, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-[#C9A227] transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#152543]">{caseItem.title}</h4>
                    <span className="text-xs text-gray-500">{caseItem.year} • {caseItem.rules}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    caseItem.type.includes('International') 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {caseItem.type}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{caseItem.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <div className="text-xs text-gray-500">Dispute Value</div>
                    <div className="text-sm font-bold text-[#152543]">{caseItem.value}</div>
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

      {/* Teaching & Publications */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Teaching, Publications & Professional Contributions</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-lg font-bold text-[#152543] mb-3">CIArb Training</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>Construction Arbitration Course Tutor</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>Adjudication Practice Workshops</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>International Arbitration Seminars</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="text-lg font-bold text-[#152543] mb-3">RICS Education</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>Construction Law CPD Provider</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>Dispute Resolution Training</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>Professional Assessment Panel</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-full bg-[#C9A227]/20 flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-[#C9A227]" />
              </div>
              <h4 className="text-lg font-bold text-[#152543] mb-3">Publications</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>"Construction Arbitration Practice"</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>"Adjudication in Construction"</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-1.5 mr-3 flex-shrink-0"></div>
                  <span>Various journal articles</span>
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
                <Gavel className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Request Paul Jensen as Arbitrator/Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With dual qualifications as Barrister and Chartered Quantity Surveyor, Paul offers unique expertise for complex construction disputes requiring both legal and technical understanding.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Paul Jensen
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: International Arbitration, Construction Law, Complex Technical Disputes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}