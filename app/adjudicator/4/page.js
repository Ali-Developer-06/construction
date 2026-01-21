// src/app/adjudicator/4/page.js (John Riches - ID 4)
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Award, Briefcase, CheckCircle, FileText, GraduationCap, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import JohnRiches from '../../../public/images/JohnRiches.jpg'

const johnRiches = {
  id: 4,
  name: 'John Riches',
  image: JohnRiches,
  role: 'Chartered Surveyor & Adjudicator',
  experience: 'Extensive Experience',
  cases: 'Numerous',
  location: 'UK',
  
  // Profile Highlights
  highlights: [
    'FRICS - Fellow of Royal Institution of Chartered Surveyors',
    'FCInstCES - Fellow of Chartered Institution of Civil Engineering Surveyors',
    'FCIOB - Fellow of Chartered Institute of Building',
    'FCIArb - Fellow of Chartered Institute of Arbitrators',
    'MAE - Member of Academy of Experts'
  ],
  
  // Professional Qualifications
  professionalQualifications: [
    'FRICS',
    'FCInstCES',
    'FCIOB',
    'FCIArb',
    'MAE'
  ],
  
  // Professional Bodies
  professionalBodies: [
    'RICS',
    'TeCSA',
    'RIBA',
    'Adjudication.co.uk'
  ]
};

export default function JohnRichesProfile() {
  const member = johnRiches;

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
                      <Briefcase className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Experience: {member.experience}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <CheckCircle className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Cases: {member.cases}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="w-5 h-5 text-[#C9A227] mr-3" />
                      <span>Location: {member.location}</span>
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
              {/* Profile Highlights */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#152543] mb-4">Profile Highlights</h2>
                <ul className="space-y-3">
                  {member.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start text-gray-600">
                      <CheckCircle className="w-5 h-5 text-[#C9A227] mr-3 mt-0.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Qualifications Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Professional Qualifications */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Award className="w-5 h-5 text-blue-600 mr-2" />
                    Professional Qualifications
                  </h3>
                  <div className="space-y-2">
                    {member.professionalQualifications.map((qual, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-blue-600 mr-3"></div>
                        <span className="text-gray-700 font-medium">{qual}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Professional Bodies */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-[#152543] mb-4 flex items-center">
                    <Users className="w-5 h-5 text-green-600 mr-2" />
                    Professional Bodies
                  </h3>
                  <div className="space-y-2">
                    {member.professionalBodies.map((body, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-green-600 mr-3"></div>
                        <span className="text-gray-700 font-medium">{body}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Professional Summary */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-[#152543] mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-[#C9A227] mr-2" />
                  Professional Standing
                </h3>
                <p className="text-gray-600">
                  {member.name} holds multiple prestigious fellowships and memberships in leading professional 
                  institutions related to construction, surveying, and dispute resolution. His qualifications 
                  demonstrate extensive expertise and recognition within the industry.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Qualifications Detail Section */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#152543] mb-8">Qualifications & Memberships</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Professional Qualifications Detail */}
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-[#152543] mb-6 flex items-center">
                <Award className="w-6 h-6 text-[#C9A227] mr-2" />
                Professional Qualifications Explained
              </h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-bold text-blue-800 text-lg mb-1">FRICS</div>
                  <div className="text-blue-600 text-sm">Fellow of Royal Institution of Chartered Surveyors</div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-bold text-blue-800 text-lg mb-1">FCInstCES</div>
                  <div className="text-blue-600 text-sm">Fellow of Chartered Institution of Civil Engineering Surveyors</div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-bold text-blue-800 text-lg mb-1">FCIOB</div>
                  <div className="text-blue-600 text-sm">Fellow of Chartered Institute of Building</div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-bold text-blue-800 text-lg mb-1">FCIArb</div>
                  <div className="text-blue-600 text-sm">Fellow of Chartered Institute of Arbitrators</div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-bold text-blue-800 text-lg mb-1">MAE</div>
                  <div className="text-blue-600 text-sm">Member of Academy of Experts</div>
                </div>
              </div>
            </div>
            
            {/* Professional Bodies Detail */}
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-[#152543] mb-6 flex items-center">
                <Users className="w-6 h-6 text-[#C9A227] mr-2" />
                Professional Bodies Membership
              </h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="font-bold text-green-800 text-lg mb-1">RICS</div>
                  <div className="text-green-600 text-sm">Royal Institution of Chartered Surveyors</div>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="font-bold text-green-800 text-lg mb-1">TeCSA</div>
                  <div className="text-green-600 text-sm">Technology and Construction Solicitors' Association</div>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="font-bold text-green-800 text-lg mb-1">RIBA</div>
                  <div className="text-green-600 text-sm">Royal Institute of British Architects</div>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="font-bold text-green-800 text-lg mb-1">Adjudication.co.uk</div>
                  <div className="text-green-600 text-sm">Adjudication Nominating Body</div>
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
                Request John Riches as Adjudicator
              </h3>
              <p className="text-white/80 mb-6">
                With multiple fellowships in leading professional institutions, John brings extensive 
                expertise and industry recognition to complex construction disputes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate John Riches
                </Link>
                
                <Link 
                  href="/adjudicator" 
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all inline-flex items-center justify-center border border-white/20"
                >
                  View All Panelists
                </Link>
              </div>
              
              <div className="mt-8 text-white/60 text-sm">
                <p>Specializes in: Chartered Surveying, Professional Standards, Industry Best Practices</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}