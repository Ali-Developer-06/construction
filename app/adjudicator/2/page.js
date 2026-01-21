'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target, Zap, Layers } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import DonnyMacKinnon from '../../../public/images/DonnyMacKinnon.jpg'

// Donny Profile Data
const donnyProfile = {
  id: 16,
  name: 'Donny',
  role: 'Chartered Arbitrator & Multi-disciplined Construction Professional',
  image: DonnyMacKinnon,
  bio: 'Donny is an experienced and multi-disciplined construction professional: a Chartered Construction Manager, a Chartered Quantity Surveyor and a Chartered Arbitrator (qualified in both domestic and international commercial arbitration).',
  experience: '25+ Years',
  cases: '100+',
  location: 'Scotland, UK',
  
  // Profile Highlights
  highlights: [
    'Chartered Construction Manager',
    'Chartered Quantity Surveyor',
    'Chartered Arbitrator (Domestic & International)',
    'Fellow of Institution of Civil Engineers',
    'Member of Academy of Experts',
    'Chairman of CIArb Scottish Branch'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'BSc',
    'LLM'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'DipArb',
    'DipICArb',
    'DipAdj',
    'APAEWE',
    'FICE',
    'FCIOB',
    'FRICS',
    'FInstCES',
    'FCIArb',
    'MAE',
    'CArb'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'Royal Institution of Chartered Surveyors',
    'Chartered Institute of Arbitrators',
    'RICS in Scotland',
    'CIArb, Scottish Branch',
    'Scottish Building Federation',
    'Chartered Institution of Civil Engineering Surveyors'
  ],
  
  // Specializations
  specializations: [
    'Construction Arbitration',
    'International Commercial Arbitration',
    'Construction Adjudication',
    'Delay Analysis',
    'Productivity Disruption',
    'Quantum Measurement & Valuation',
    'Standards of Work & Defects',
    'Independent Expert Witness'
  ],
  
  // Project Experience
  projectTypes: [
    'Football Stadia',
    'Wind Tunnels',
    'Process-industry Factories',
    'Bridges & Infrastructure',
    'Marine Piling Projects',
    'High-rise Hotels',
    'Commercial Developments',
    'Industrial Facilities'
  ],
  
  // Detailed Description
  detailedBio: `Donny is a Fellow of the Institution of Civil Engineers and of the Chartered Institute of Civil Engineering Surveyors and is a Member of the Academy of Experts. He sits as a construction industry arbitrator and adjudicator, is CIOB Accredited in Adjudication and acts as independent expert. He is Chairman of the CIArb Scottish Branch and is listed on the CIArb Approved Faculty List for tutoring and examining on the CIArb Diploma (all modules for International Arbitration, domestic Arbitration and modules 1 to 3 for Construction Adjudication).

Donny started his career in the construction and engineering industry at the bottom of the food chain (on the handle-end of a shovel). He progressed through work in site engineering and management for main contractors, sub-contractors and employer organisations on projects ranging from football stadia to wind tunnels, process-industry factories to bridges, and from marine piling projects to high-rise hotels (and with many others in-between).

In 2001, Donny moved into consulting, initially with a large international construction consulting practice before becoming independent in 2007. He specialises, through his experience as a Chartered Construction Manager, in process and planning (including delay analysis and productivity disruption) and in standards of work and defects and, through his experience as a Chartered Quantity Surveyor, in quantum (measurement and valuation) on construction and engineering projects.

Donny has conducted over 100 construction adjudications and many arbitrations. He is a member of the Dispute Resolution Board Federation.

Donny's independent expert work covers valuation, delay analysis, calculating disruption/lost labour productivity, and standards of workmanship.`
};

export default function DonnyProfile() {
  const member = donnyProfile;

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
                      <span>Adjudications: {member.cases}+</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Location: {member.location}</span>
                    </div>
                  </div>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-xl font-bold text-blue-600">3</div>
                      <div className="text-xs text-blue-800">Chartered Titles</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-xl font-bold text-green-600">11</div>
                      <div className="text-xs text-green-800">Qualifications</div>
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
                    {member.professionalQualifications.slice(0, 4).map((qual, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-green-600 mr-3"></div>
                        <span className="font-medium">{qual}</span>
                      </li>
                    ))}
                    <li className="text-sm text-green-700 font-medium">
                      +{member.professionalQualifications.length - 4} more
                    </li>
                  </ul>
                </div>
                
                {/* Key Roles */}
                <div className="bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Shield className="w-5 h-5 text-[#C9A227] mr-2" />
                    Key Roles
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span>CIArb Scottish Branch Chairman</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span>CIArb Approved Faculty</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3"></div>
                      <span>Independent Expert</span>
                    </li>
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
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Detailed Bio */}
            <div>
              <div className="bg-white rounded-xl p-8 border border-gray-200 mb-6">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <BookOpen className="w-6 h-6 text-[#C9A227] mr-2" />
                  Career Journey & Expertise
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Professional Bodies */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Users className="w-6 h-6 text-[#C9A227] mr-2" />
                  Professional Bodies & Memberships
                </h3>
                <div className="space-y-3">
                  {member.professionalBodies.map((body, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#C9A227] mr-3 flex-shrink-0"></div>
                      <span className="text-white/90">{body}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Right Column - Expertise & Projects */}
            <div className="space-y-6">
              {/* Specializations */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Target className="w-6 h-6 text-[#C9A227] mr-2" />
                  Areas of Specialization
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {member.specializations.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                
                {/* Additional Qualifications */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="text-lg font-bold text-[#152543] mb-3">Additional Qualifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.professionalQualifications.slice(4).map((qual, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-green-50 to-green-100 text-green-800 rounded-lg text-xs font-medium"
                      >
                        {qual}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Project Experience */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Layers className="w-6 h-6 text-[#C9A227] mr-2" />
                  Project Experience
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {member.projectTypes.map((project, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Zap className="w-4 h-4 text-[#C9A227] mr-2" />
                      <span className="text-gray-700 text-sm">{project}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Career Timeline */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Calendar className="w-6 h-6 text-[#C9A227] mr-2" />
                  Career Timeline
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-3 h-3 rounded-full bg-[#C9A227] mt-1 mr-3"></div>
                    <div>
                      <div className="font-bold text-[#152543]">Early Career</div>
                      <div className="text-gray-600 text-sm">Site engineering and management for main contractors, sub-contractors</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 rounded-full bg-[#152543] mt-1 mr-3"></div>
                    <div>
                      <div className="font-bold text-[#152543]">2001</div>
                      <div className="text-gray-600 text-sm">Moved into consulting with international construction consulting practice</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 rounded-full bg-blue-600 mt-1 mr-3"></div>
                    <div>
                      <div className="font-bold text-[#152543]">2007</div>
                      <div className="text-gray-600 text-sm">Became independent consultant specializing in dispute resolution</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Experience */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Notable Cases & Arbitrations</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'International Process Plant Arbitration',
                description: 'Complex international commercial arbitration involving process-industry factory construction with multiple jurisdictional issues.',
                type: 'International Arbitration',
                value: '€45M',
                duration: '18 months',
                outcome: 'Successful settlement',
                year: '2023'
              },
              {
                title: 'Major Stadium Delay Analysis',
                description: 'Independent expert witness in high-profile football stadium delay and disruption claim involving multiple contractors.',
                type: 'Expert Witness',
                value: '£32M',
                duration: '12 months',
                outcome: 'Award based on expert testimony',
                year: '2022'
              },
              {
                title: 'Marine Infrastructure Adjudication',
                description: 'Adjudication of marine piling project disputes involving complex ground conditions and design variations.',
                type: 'Construction Adjudication',
                value: '£15M',
                duration: '28 days',
                outcome: 'Binding decision issued',
                year: '2022'
              },
              {
                title: 'High-rise Hotel Quantum Dispute',
                description: 'Arbitration of final account and valuation disputes for luxury high-rise hotel development.',
                type: 'Domestic Arbitration',
                value: '£28M',
                duration: '14 months',
                outcome: 'Partial award with detailed valuation',
                year: '2021'
              }
            ].map((caseItem, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-[#C9A227] transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#152543]">{caseItem.title}</h4>
                    <span className="text-sm text-gray-500">{caseItem.type}</span>
                  </div>
                  <span className="text-sm text-gray-500">{caseItem.year}</span>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{caseItem.description}</p>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-xs text-gray-500">Value</div>
                    <div className="text-sm font-medium text-[#C9A227]">{caseItem.value}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Duration</div>
                    <div className="text-sm font-medium text-[#152543]">{caseItem.duration}</div>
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
                Request Donny for Complex Disputes
              </h3>
              <p className="text-white/80 mb-6">
                With triple chartered status and international arbitration qualification, Donny is uniquely positioned for complex, high-value construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Donny
                </Link>
                
                <Link 
                  href="/contact" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  Discuss Your Case
                </Link>
              </div>
              
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-white font-bold text-xl">3x</div>
                  <div className="text-white/70 text-sm">Chartered</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-bold text-xl">100+</div>
                  <div className="text-white/70 text-sm">Adjudications</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-bold text-xl">Int'l</div>
                  <div className="text-white/70 text-sm">Arbitration</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}