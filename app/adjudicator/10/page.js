'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Building, Calendar, CheckCircle, FileText, Globe, GraduationCap, MapPin, Users, Gavel, Scale, BookOpen, Shield, Target } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import PeterAeberli from '../../../public/images/PeterAeberli.jpg'

// Peter Aeberli Profile Data
const peterAeberli = {
  id: 10,
  name: 'Peter Aeberli',
  role: 'Architect, Barrister & Chartered Arbitrator',
  image: PeterAeberli,
  nationality: 'Canadian (UK Resident)',
  experience: '30+ Years',
  cases: 'Extensive International',
  location: 'London, UK',
  
  // Profile Highlights
  highlights: [
    'Architect & Barrister dual qualified',
    'Chartered Arbitrator',
    'ICC Commission of Arbitration member',
    'Crossrail Adjudication Panel',
    'London 2012 Olympics Panel',
    'FIDIC President\'s list of dispute adjudicators'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'BA (Oxon) - Oxford University',
    'MA (Edin) - Edinburgh University',
    'Dip Arch - Architecture',
    'Scholarship at Hertford College, Oxford'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'RIBA (Architect)',
    'ARIAS',
    'FCIArb',
    'Accredited Adjudicator',
    'Accredited Mediation Advocate',
    'Chartered Arbitrator'
  ],
  
  // Professional Bodies & Panels
  professionalBodies: [
    'Crossrail Panel of Adjudicators',
    'ICC Commission of Arbitration',
    'Major Project Adjudication Group',
    'Swiss Arbitration Association',
    'Society of Construction Arbitrators (Arbitrator Member)',
    'CIArb (including NHBC)',
    'CIOB',
    'Construction Confederation',
    'CEDR',
    'AICA',
    'RIBA',
    'RICS',
    'ICE',
    'Law Society'
  ],
  
  // High-Profile Project Panels
  projectPanels: [
    'London 2012 Olympic Games Adjudication Panel',
    'Crossrail Project Panel',
    'BAA Terminal 5 Adjudication Panel',
    'FIDIC President\'s List of Dispute Adjudicators',
    'ICC Canadian National Committee Panel',
    'ICDR (AAA) International Arbitrators Panel',
    'International Institute for Conflict Prevention & Resolution Roster',
    'Engineers\' Ireland Panel of Arbitrators'
  ],
  
  // Areas of Expertise
  expertise: [
    'International Commercial Arbitration',
    'Construction Arbitration',
    'FIDIC Dispute Boards',
    'Complex Multi-Party Disputes',
    'Professional Negligence',
    'Technical Defects (Structural, Cladding, Roofing)',
    'Delay & Programming Analysis',
    'Disruption & Delay Costs',
    'Environmental & Nuclear Issues',
    'Interim & Final Account Valuation',
    'Commercial Agency Agreements',
    'Development & Partnering Agreements'
  ],
  
  // Contract Types Experience
  contracts: [
    'FIDIC Contracts',
    'ICC Arbitration Rules',
    'JCT Contracts (Former Joint Secretary)',
    'NEC Contracts',
    'Bespoke International Contracts'
  ],
  
  // Project Experience
  projectTypes: [
    'Hospital & Healthcare Projects',
    'Retail Developments',
    'Military Installations',
    'Infrastructure Projects',
    'International Construction',
    'Complex Engineering Projects'
  ],
  
  // Committee & Academic Roles
  roles: [
    'Drafter - Construction Industry Model Arbitration Rules',
    'Government Consultant - Scheme for Construction Contracts',
    'ICC Commission Task Force - Reducing Time/Costs in Arbitration',
    'Visiting Senior Lecturer - Kings College London',
    'Course Director - MSc Construction Law & Arbitration',
    'Visiting Lecturer - Building Construction (Oxford Brooks)',
    'Speaker - BPP Professional Education',
    'Speaker - Chartered Institute of Arbitrators'
  ],
  
  // Detailed Professional Background
  detailedBio: `Peter Aeberli is a Canadian citizen, resident in the United Kingdom. He is duly qualified as Architect and Barrister and is an experienced arbitrator, mediator and adjudicator. Apart from his work as a barrister, his focus is dispute resolution principally, but not solely, in the construction industry. He has handled two and multi-party disputes. He is available for and has received appointments as arbitrator, adjudicator and/or mediator by party agreement and from bodies such as the CIArb (including NHBC), the CIOB, the Construction Confederation, CEDR, AICA, the RIBA, the RICS, the ICE, the ICC and the Law Society. He is listed as an adjudicator on high value and prestigious projects including the London 2012 Adjudication Panel, Crossrail and BAA Terminal 5. He is listed on numerous panels including the FIDIC President's list of dispute adjudicators, the ICC Canadian National Committee Panel of International Commercial Arbitrators, the ICDR (American Arbitration Association) panel of international arbitrators, the International Institute for Conflict Prevention & Resolution (USA) Roster of arbitrators and mediators and Engineers' Ireland panel of arbitrators.

Prior to reading law as a scholar at Hertford College, Oxford, Peter was a project architect with the Building Design Partnership, a large multi-disciplinary consultancy, and gained experience and understanding of the different skills, both professional and contracting, needed to realise complex construction projects, including hospitals, retail development and military installations. He has a good understanding of building technology being, for a number of years, a visiting lecturer in building construction at what is now Oxford Brooks University and starting a degree in Chemistry and Physics before changing to Architecture. He was, for a number of years in the mid 1990s a Joint Secretary of the Joint Contracts Tribunal (JCT).

Peter has served on committees concerned with arbitration, mediation and adjudication. He was one of the drafters of the Construction Industry Model Arbitration Rules and was involved in consultations with the Government on the Scheme for Construction Contracts. He is a member of the ICC Commission on Arbitration and was a member of the Commission Task Force on Reducing Time/Costs in complex arbitrations. He speaks on arbitration, international arbitration, and adjudication for organisations such as BPP Professional Education and the Chartered Institute of Arbitrators. He is a visiting senior lecturer at Kings College, London and course director for the dispute resolution module of the MSc in Construction Law and arbitration.

Peter is an arbitrator member of the Society of Construction Arbitrators and a member of the Swiss Arbitration Association.`,
  
  // Dispute Types Handled
  disputeTypes: [
    'Legal Issues & Contract Interpretation',
    'Development and Partnering Agreements',
    'Technical Issues (Paint, Roofing, Cladding, Structural Defects)',
    'Environmental & Nuclear Issues',
    'Professional Negligence Claims',
    'Delay & Programming Issues',
    'Disruption & Delay Costs Analysis',
    'Interim & Final Account Valuation Disputes',
    'Commercial Agency Agreement Disputes',
    'International Disputes (ICC Arbitration)',
    'FIDIC Dispute Board Matters'
  ]
};

export default function PeterAeberliProfile() {
  const member = peterAeberli;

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
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100 mb-6">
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
                      <Globe className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Nationality: {member.nationality}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Experience: {member.experience}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Briefcase className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Focus: International Dispute Resolution</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Based: {member.location}</span>
                    </div>
                  </div>
                  
                  {/* Profile Highlights */}
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-lg font-bold text-[#152543] mb-3">Distinguished Panels</h4>
                    <ul className="space-y-2">
                      {member.highlights.slice(0, 4).map((highlight, index) => (
                        <li key={index} className="flex items-start text-gray-600 text-sm">
                          <Award className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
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
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-[#152543]">International Profile</h2>
                  <div className="flex items-center space-x-2">
                    <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">ICC</div>
                    <div className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">FIDIC</div>
                    <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">RIBA</div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Dual-qualified Architect and Barrister specializing in international construction arbitration and dispute resolution with appointments on prestigious global projects including London 2012 Olympics, Crossrail, and BAA Terminal 5.
                </p>
              </div>
              
              {/* Qualifications Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Academic Qualifications */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <GraduationCap className="w-5 h-5 text-blue-600 mr-2" />
                    Academic Background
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
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Scale className="w-5 h-5 text-green-600 mr-2" />
                    Dual Qualifications
                  </h3>
                  <ul className="space-y-2">
                    {member.professionalQualifications.slice(0, 4).map((qual, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-green-600 mr-3"></div>
                        <span className="text-sm">{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Key Panel Memberships */}
                <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Shield className="w-5 h-5 text-purple-600 mr-2" />
                    Key Appointments
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <div className="w-2 h-2 rounded-full bg-purple-600 mr-3"></div>
                      <span className="text-sm">ICC Commission of Arbitration</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <div className="w-2 h-2 rounded-full bg-purple-600 mr-3"></div>
                      <span className="text-sm">FIDIC President's List</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <div className="w-2 h-2 rounded-full bg-purple-600 mr-3"></div>
                      <span className="text-sm">Society of Construction Arbitrators</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* International Experience Section */}
      <section className="py-12 bg-gradient-to-b from-blue-50/30 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Left Column - International Panels */}
            <div>
              <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                <Globe className="w-6 h-6 text-blue-600 mr-2" />
                International Panel Memberships
              </h3>
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="space-y-4">
                  {member.projectPanels.map((panel, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{panel}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Right Column - Professional Bodies */}
            <div>
              <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                <Users className="w-6 h-6 text-[#C9A227] mr-2" />
                Professional Body Appointments
              </h3>
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex flex-wrap gap-3">
                  {member.professionalBodies.map((body, index) => (
                    <span 
                      key={index}
                      className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                    >
                      {body}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Committee & Academic Roles */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8">
            <h3 className="text-xl font-bold text-[#152543] mb-6 flex items-center">
              <BookOpen className="w-6 h-6 text-blue-700 mr-2" />
              Committee & Academic Contributions
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {member.roles.map((role, index) => (
                <div key={index} className="flex items-start bg-white/80 rounded-lg p-4">
                  <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise & Dispute Types */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Areas of Expertise & Dispute Types</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Expertise Areas */}
            <div>
              <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                <Target className="w-6 h-6 text-[#C9A227] mr-2" />
                Specialized Expertise
              </h3>
              <div className="space-y-4">
                {member.expertise.map((item, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 flex items-center justify-center mr-4 flex-shrink-0">
                      <Scale className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right Column - Dispute Types */}
            <div>
              <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                <Gavel className="w-6 h-6 text-red-600 mr-2" />
                Dispute Types Handled
              </h3>
              <div className="space-y-3">
                {member.disputeTypes.map((dispute, index) => (
                  <div key={index} className="flex items-start p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-200 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-red-600 text-xs font-bold">{index + 1}</span>
                    </div>
                    <span className="text-gray-700 text-sm">{dispute}</span>
                  </div>
                ))}
              </div>
              
              {/* Contract Experience */}
              <div className="mt-8 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6">
                <h4 className="text-lg font-bold text-[#152543] mb-4">Contract Experience</h4>
                <div className="flex flex-wrap gap-3">
                  {member.contracts.map((contract, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-white text-gray-800 rounded-full text-sm font-medium border border-gray-300"
                    >
                      {contract}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Profile Cases */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">High-Profile Project Experience</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                project: 'London 2012 Olympic Games',
                role: 'Adjudication Panel Member',
                description: 'Appointed to the exclusive panel handling construction disputes for the Olympic infrastructure projects.',
                year: '2008-2012',
                value: 'Multi-billion £',
                icon: <Award className="w-6 h-6 text-yellow-600" />
              },
              {
                project: 'Crossrail Project',
                role: 'Adjudication Panel',
                description: 'Panel adjudicator for Europe\'s largest construction project, handling complex tunneling and station disputes.',
                year: '2009-Present',
                value: '£15B+',
                icon: <Building className="w-6 h-6 text-blue-600" />
              },
              {
                project: 'BAA Terminal 5',
                role: 'Adjudication Panel',
                description: 'Dispute resolution for the flagship terminal project at Heathrow Airport.',
                year: '2003-2008',
                value: '£4.3B',
                icon: <Building className="w-6 h-6 text-green-600" />
              },
              {
                project: 'FIDIC International',
                role: 'President\'s List Adjudicator',
                description: 'Appointed to FIDIC\'s premier list for international infrastructure dispute resolution.',
                year: '2005-Present',
                value: 'Global',
                icon: <Globe className="w-6 h-6 text-purple-600" />
              },
              {
                project: 'ICC International Arbitration',
                role: 'Commission Member',
                description: 'Member of ICC Commission on Arbitration, shaping international arbitration rules.',
                year: '2010-Present',
                value: 'International',
                icon: <Scale className="w-6 h-6 text-red-600" />
              },
              {
                project: 'Academic Contributions',
                role: 'Kings College London',
                description: 'Visiting senior lecturer and course director for MSc Construction Law & Arbitration.',
                year: '2008-Present',
                value: 'Education',
                icon: <BookOpen className="w-6 h-6 text-indigo-600" />
              }
            ].map((project, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center mr-4">
                    {project.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#152543]">{project.project}</h4>
                    <div className="text-sm text-gray-500">{project.role}</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{project.year}</span>
                  <span className="font-medium text-[#152543]">{project.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center mb-6">
                <Gavel className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Request Peter Aeberli for International Disputes
              </h3>
              <p className="text-white/80 mb-6">
                With dual qualifications as Architect and Barrister, and extensive ICC and FIDIC experience, Peter is uniquely positioned for complex international construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Peter Aeberli
                </Link>
                
                <Link 
                  href="/contact" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  Discuss International Cases
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: ICC Arbitration • FIDIC Dispute Boards • International Projects • High-Value Disputes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}