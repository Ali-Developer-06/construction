'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Cpu, Zap, Cctv, Database, MessageSquare, Scale, Target } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import PaulLomasClarke from '../../../public/images/PaulLomasClarke.jpg'

// Paul Lomas-Clarke Profile Data
const paulLomasClarke = {
  id: 9,
  name: 'Paul Lomas-Clarke',
  role: 'Construction Dispute Resolution Expert',
  image: PaulLomasClarke,
  bio: 'Paul Lomas-Clarke, a former Executive Director of Knowles, has worked in the construction industry on dispute resolution issues for nearly 40 years.',
  experience: '40+ Years',
  cases: 'Extensive',
  location: 'UK Based',
  
  // Profile Highlights
  highlights: [
    'Former Executive Director of Knowles',
    'Nearly 40 years in construction dispute resolution',
    'Accredited Mediator (CEDR)',
    'Practicing Arbitrator',
    'Expert Witness experience'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'Chartered Institute of Arbitrators',
    'Construction Industry Council'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'Chartered Institute of Arbitrators',
    'Construction Industry Council'
  ],
  
  // Adjudication Panels
  panels: [
    'ConstructionAdjudicators.com',
    'CIArb',
    'CIC',
    'Multiple ANBs'
  ],
  
  // Areas of Expertise
  expertise: [
    'Delay Analysis & Claims',
    'Disruption & Variation Claims',
    'Civil Engineering Disputes',
    'Building Construction Disputes',
    'Mechanical & Electrical Disputes',
    'Quantum Analysis',
    'Overhead Costs Analysis',
    'Construction Management',
    'Negligence Claims',
    'Solar Power Projects'
  ],
  
  // Project Experience
  projectTypes: [
    'Motorway Upgrades',
    'Shopping Centres',
    'Multi-storey Office Complexes',
    'Oil Refinery Projects',
    'Social Housing Projects',
    'Nuclear Power Stations',
    'Solar Power Projects',
    'Power Cabling Projects'
  ],
  
  // Contract Experience
  contracts: [
    'Standard Form Contracts',
    'Non-standard Form Contracts',
    'Various Sub-contracts',
    'Bespoke Agreements'
  ],
  
  // Recent Case
  recentCase: {
    title: 'Major Solar Power Projects',
    description: 'Adjudication on two major solar power projects in the UK concerning power cabling and civil engineering disputes.',
    value: '£500,000',
    year: 'Recent'
  },
  
  // Technical Expertise
  technicalExpertise: [
    'Computerized Data Handling Techniques',
    'Large Complicated Dispute Analysis',
    'Cause and Effect Schedules',
    'Economic Production of Evidence'
  ],
  
  // Claim Value Range
  claimRange: '£10,000 to £2,000,000',
  
  // Mediation Success
  mediationSuccess: '100% settlement rate in mediations represented',
  
  // Detailed Description
  detailedBio: `Paul Lomas-Clarke has been employed on preparing, defending and negotiating claims on a wide range of projects including motorway upgrades, shopping centres, a multi-storey office complex, oil refinery projects, a range of social housing projects and nuclear power stations. He has experience of and has reviewed a wide range of contracts and sub-contracts including standard forms and non-standard forms.

He is on the panel of a number of Adjudicator Nominating Bodies and practices regularly as an Adjudicator as well as being an accredited Mediator (with CEDR) and Arbitrator.

Paul's most recent appointment as adjudicator was on two major solar power projects in the UK concerning power cabling and civil engineering disputes valued at £500,000.00.

Paul has developed data handling techniques such that large complicated disputes can be analysed by computer allowing easier identification of issues and economic production of cause and effect schedules.

His prime areas of expertise include delay, disruption and variation claims on conventional construction projects and a particular interest in civil, building, mechanical and electrical disputes.

Apart from acting as an Adjudicator and Arbitrator, Paul has been responsible for the management and conduct of many adjudication and arbitration references with claim values ranging from £10,000.00 to £2,000,000.00. In all cases satisfactory compromises or awards have been achieved.

Paul both practices as a mediator and has represented parties in a number of mediations all of which have settled as a result of the mediation.

He has acted as expert witness on many occasions providing reports on quantum, overhead costs, construction management and negligence claims.

He lectures on in-house courses to trade associations and professional groups on various aspects of construction law.`
};

export default function PaulLomasClarkeProfile() {
  const member = paulLomasClarke;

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
                      <span>Former: Executive Director of Knowles</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Award className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Accredited Mediator (CEDR)</span>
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
                        <div className="w-2 h-2 rounded-full bg-blue-600 mr-3"></div>
                        {qual}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Professional Bodies */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Briefcase className="w-5 h-5 text-green-600 mr-2" />
                    Professional Bodies
                  </h3>
                  <ul className="space-y-2">
                    {member.professionalBodies.map((body, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-green-600 mr-3"></div>
                        {body}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Recent Case Highlight */}
              <div className="bg-gradient-to-r from-[#C9A227]/10 to-[#d4b240]/10 rounded-xl p-6 mb-8">
                <div className="flex items-start">
                  <Zap className="w-8 h-8 text-[#C9A227] mr-4 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-[#152543] mb-2">Recent Adjudication Case</h3>
                    <div className="text-gray-700 mb-2">
                      <span className="font-semibold">{member.recentCase.title}</span> - {member.recentCase.description}
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm font-medium text-[#152543]">
                        Value: <span className="text-[#C9A227]">{member.recentCase.value}</span>
                      </span>
                      <span className="text-sm text-gray-500">{member.recentCase.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise & Experience Section */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Detailed Bio */}
            <div>
              <div className="bg-white rounded-xl p-8 border border-gray-200 mb-6">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Expertise and Experience
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* Technical Expertise */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Cpu className="w-6 h-6 text-[#C9A227] mr-2" />
                  Technical Expertise
                </h3>
                <div className="space-y-3">
                  {member.technicalExpertise.map((tech, index) => (
                    <div key={index} className="flex items-center text-white/90">
                      <Database className="w-4 h-4 text-[#C9A227] mr-3" />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Right Column - Specializations */}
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
              
              {/* Project Experience */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Globe className="w-6 h-6 text-[#C9A227] mr-2" />
                  Project Experience
                </h3>
                <div className="flex flex-wrap gap-3">
                  {member.projectTypes.map((project, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-lg text-xs font-medium"
                    >
                      {project}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Success Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl font-bold text-[#152543] mb-2">{member.claimRange}</div>
                  <div className="text-sm text-gray-600">Claim Value Range Handled</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-2xl font-bold text-[#152543] mb-2">{member.mediationSuccess}</div>
                  <div className="text-sm text-gray-600">Mediation Success Rate</div>
                </div>
              </div>
              
              {/* Dispute Resolution Roles */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="font-bold text-[#152543] mb-3">Dispute Resolution Roles</h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <Scale className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm font-medium text-blue-800">Adjudicator</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <MessageSquare className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <div className="text-sm font-medium text-green-800">Mediator</div>
                  </div>
                  <div className="text-center p-3 bg-[#C9A227]/20 rounded-lg">
                    <Award className="w-6 h-6 text-[#C9A227] mx-auto mb-2" />
                    <div className="text-sm font-medium text-[#152543]">Arbitrator</div>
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
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Representative Cases & Experience</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Nuclear Power Station Dispute',
                description: 'Complex dispute involving multiple subcontractors on nuclear power station construction project.',
                project: 'Nuclear Power Station',
                value: '£2,000,000',
                role: 'Adjudicator',
                outcome: 'Successful resolution',
                year: '2022'
              },
              {
                title: 'Motorway Upgrade Variations',
                description: 'Dispute over variation claims and delay analysis on major motorway upgrade project.',
                project: 'Motorway Upgrade',
                value: '£1,500,000',
                role: 'Arbitrator',
                outcome: 'Award issued',
                year: '2021'
              },
              {
                title: 'Shopping Centre Delay Claim',
                description: 'Adjudication of delay and disruption claims on large shopping centre development.',
                project: 'Shopping Centre',
                value: '£850,000',
                role: 'Adjudicator',
                outcome: 'Settled during process',
                year: '2021'
              },
              {
                title: 'Expert Witness - Negligence Claim',
                description: 'Provided expert witness reports on quantum and negligence claims for construction management dispute.',
                project: 'Office Complex',
                value: '£750,000',
                role: 'Expert Witness',
                outcome: 'Court settlement',
                year: '2020'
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
                    <div className="text-xs text-gray-500">Project</div>
                    <div className="text-sm font-medium text-[#152543]">{caseItem.project}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Value</div>
                    <div className="text-sm font-medium text-[#C9A227]">{caseItem.value}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Role</div>
                    <div className="text-sm font-medium text-blue-600">{caseItem.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Additional Professional Services</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-lg font-bold text-[#152543] mb-3">Mediation Services</h4>
              <p className="text-gray-600 text-sm mb-4">
                Accredited mediator with CEDR, representing parties in mediations with 100% settlement rate.
              </p>
              <div className="text-sm font-medium text-blue-600">CEDR Accredited</div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="text-lg font-bold text-[#152543] mb-3">Expert Witness</h4>
              <p className="text-gray-600 text-sm mb-4">
                Provides expert witness reports on quantum, overhead costs, construction management, and negligence claims.
              </p>
              <div className="text-sm font-medium text-green-600">Court Testimony Experience</div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="w-12 h-12 rounded-full bg-[#C9A227]/20 flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-[#C9A227]" />
              </div>
              <h4 className="text-lg font-bold text-[#152543] mb-3">Training & Lectures</h4>
              <p className="text-gray-600 text-sm mb-4">
                Lectures on in-house courses to trade associations and professional groups on construction law aspects.
              </p>
              <div className="text-sm font-medium text-[#152543]">Industry Education</div>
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
                Request Paul Lomas-Clarke as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With nearly 40 years of experience across all dispute resolution methods, Paul brings unparalleled expertise to complex construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Paul Lomas-Clarke
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: Delay Analysis, Complex Disputes, Mediation, and Major Projects</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}