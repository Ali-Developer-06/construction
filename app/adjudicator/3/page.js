'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, Calendar, CheckCircle, FileText, Globe, GraduationCap, Mail, MapPin, Phone, Users, BookOpen, Shield, Target, Globe2, Book } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import JaneyMilligan from '../../../public/images/JaneyMilligan.jpg'

// Janey Profile Data
const janeyProfile = {
  id: 3,
  name: 'Janey',
  role: 'Chartered Quantity Surveyor & Adjudicator',
  fullName: 'Janey',
  title: 'Chartered Quantity Surveyor, FRICS, FCIArb',
  image: JaneyMilligan,
  bio: 'Janey is a Chartered Quantity Surveyor and has been involved in the construction industry for over 40 years. She has extensive experience and is a recognised Adjudicator, Arbitrator and RICS accredited Expert Witness with an impressive track record.',
  experience: '40+ Years',
  cases: 'Extensive',
  location: 'Scotland, UK',
  specializations: ['Adjudication', 'Arbitration', 'Expert Witness', 'Construction Law'],
  
  // Profile Highlights
  highlights: [
    '40+ years construction industry experience',
    'Recognised Adjudicator & Arbitrator',
    'RICS Accredited Expert Witness',
    'Masters Degree in Construction Law',
    'Published author on adjudication',
    'International experience (Hong Kong)'
  ],
  
  // Academic Qualifications
  academicQualifications: [
    'LLM (Construction Law) - University of Strathclyde (1997)'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'FRICS',
    'FCIArb',
    'Chartered Quantity Surveyor'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'RICS',
    'CIArb', 
    'Scottish Building',
    'RIBA',
    'PPA',
    'CIOB',
    'CIC',
    'UK Adjudicators',
    'HKIAC'
  ],
  
  // Areas of Expertise
  expertise: [
    'Contract Advice & Administration',
    'Dispute Resolution',
    'Quantum Analysis',
    'Extension of Time Claims',
    'Loss and Expense Claims',
    'Professional Negligence',
    'Expert Witness Services',
    'Construction Contract Claims',
    'Building & Engineering Projects',
    'Renewable Energy Sector'
  ],
  
  // Research & Publications
  publications: [
    'Adjudication trends research since 1998',
    'Publications in construction journals',
    'Conference contributions',
    'Academic research support'
  ],
  
  // Adjudication Experience
  adjudicationExpertise: [
    'Recognised authority in adjudication practice',
    'Research collaboration with Glasgow Caledonian University (until 2012)',
    'Supported by Adjudication Society',
    'Regular conference speaker',
    'Published articles on adjudication'
  ],
  
  // International Experience
  internationalExperience: [
    {
      country: 'Hong Kong',
      role: 'Contract Advice and Dispute Consultancy',
      accreditation: 'Registered Adjudicator on Hong Kong International Arbitration Centre (HKIAC)'
    }
  ],
  
  // Project Experience
  projectTypes: [
    'Major Construction Projects (Scotland)',
    'Complex Building Projects',
    'Engineering Projects',
    'Renewable Energy Projects',
    'Infrastructure Projects'
  ],
  
  // Detailed Description
  detailedBio: `Janey has wide experience in construction contracts specialising in providing contract advice to contractors and consultants in the construction industry, and in dispute resolution in the roles of Adjudicator and Arbitrator. She has been heavily involved in and has advised in a number of major construction projects in Scotland.

Janey qualified with a Masters Degree in Construction Law from the University of Strathclyde in 1997. She has extensive and varied experience in resolving disputes and provides expert evidence in the areas of quantum in relation to construction contract claims for extension of time and loss and expense; contract administration and professional negligence on a variety of complex building, engineering and renewable energy sector projects.

Janey is a recognised authority in adjudication, both in practice and through researching trends in adjudication since 1998 with Glasgow Caledonian University (until 2012) and since then with the support of the Adjudication Society. She has published several articles on the subject and regularly contributes to construction journals and conferences.`
};

export default function JaneyProfile() {
  const member = janeyProfile;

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
                      <Award className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Accreditation: RICS Expert Witness</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Based in: {member.location}</span>
                    </div>
                  </div>
                  
                  {/* Specializations */}
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-lg font-bold text-[#152543] mb-3">Core Specializations</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.specializations.map((spec, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-gradient-to-r from-[#152543]/10 to-[#C9A227]/10 text-[#152543] rounded-full text-xs font-medium"
                        >
                          {spec}
                        </span>
                      ))}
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
                
                {/* Key Professional Bodies */}
                <div className="bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Users className="w-5 h-5 text-[#C9A227] mr-2" />
                    Key Professional Bodies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {member.professionalBodies.slice(0, 6).map((body, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-white/50 text-[#152543] rounded text-xs font-medium"
                      >
                        {body}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Experience Sections */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Expertise & Experience */}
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
              
              {/* Adjudication Research */}
              <div className="bg-gradient-to-r from-[#152543] to-[#1a2f5a] rounded-xl p-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Book className="w-6 h-6 text-[#C9A227] mr-2" />
                  Adjudication Research & Publications
                </h3>
                <ul className="space-y-2">
                  {member.adjudicationExpertise.map((item, index) => (
                    <li key={index} className="flex items-start text-white/90">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Right Column - Detailed Bio & International */}
            <div className="space-y-6">
              {/* Detailed Background */}
              <div className="bg-white rounded-xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Professional Background
                </h3>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {member.detailedBio}
                </div>
              </div>
              
              {/* International Experience */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-200">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <Globe2 className="w-6 h-6 text-blue-600 mr-2" />
                  International Experience
                </h3>
                {member.internationalExperience.map((exp, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center mr-3">
                        <Globe className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-blue-900">{exp.country}</div>
                        <div className="text-blue-700 text-sm">{exp.role}</div>
                      </div>
                    </div>
                    <div className="bg-white/50 rounded-lg p-4">
                      <div className="text-sm text-blue-800 font-medium">{exp.accreditation}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Bodies & Project Experience */}
      <section className="py-12 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Professional Bodies Membership */}
            <div>
              <h2 className="text-2xl font-bold text-[#152543] mb-6">Professional Memberships</h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {member.professionalBodies.map((body, index) => (
                    <div 
                      key={index}
                      className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow"
                    >
                      <div className="font-bold text-[#152543] text-sm">{body}</div>
                      <div className="text-xs text-gray-500 mt-1">Member</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center text-gray-600 text-sm">
                  Active member in 9 professional bodies
                </div>
              </div>
            </div>
            
            {/* Project Experience */}
            <div>
              <h2 className="text-2xl font-bold text-[#152543] mb-6">Project Experience</h2>
              <div className="space-y-4">
                {member.projectTypes.map((project, index) => (
                  <div key={index} className="flex items-center p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200">
                    <div className="w-8 h-8 rounded-full bg-[#C9A227]/20 flex items-center justify-center mr-4">
                      <Briefcase className="w-4 h-4 text-[#C9A227]" />
                    </div>
                    <div className="text-gray-700 font-medium">{project}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications & Recognition */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Publications & Industry Recognition</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#152543]">Academic Research</h3>
                  <p className="text-gray-600 text-sm">Since 1998</p>
                </div>
              </div>
              <ul className="space-y-3">
                {member.publications.map((pub, index) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>{pub}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-[#C9A227]/20 flex items-center justify-center mr-4">
                  <Award className="w-6 h-6 text-[#C9A227]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#152543]">Industry Recognition</h3>
                  <p className="text-gray-600 text-sm">Established Authority</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <Shield className="w-4 h-4 text-[#152543] mr-3" />
                  <span>Recognised authority in adjudication practice</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Users className="w-4 h-4 text-[#152543] mr-3" />
                  <span>Supported by Adjudication Society</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FileText className="w-4 h-4 text-[#152543] mr-3" />
                  <span>Regular contributor to construction journals</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Globe className="w-4 h-4 text-[#152543] mr-3" />
                  <span>International conference speaker</span>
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
                <Award className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Request Janey as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With 40+ years of experience, recognized authority in adjudication, and international expertise, Janey brings unparalleled depth to complex construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate Janey
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: Construction Law, Expert Witness, International Arbitration, and Research</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}