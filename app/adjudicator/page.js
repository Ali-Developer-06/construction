// src/app/adjudicator/page.js
'use client';

import { motion } from 'framer-motion';
import { Award, MapPin, Users, BookOpen, Briefcase, GraduationCap, Globe, FileText, ChevronRight, Import } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import hero from '../../asset/hero.png'
import AndrewEssam from '../../public/images/AndrewEssam.jpg'
import DonnyMacKinnon from '../../public/images/DonnyMacKinnon.jpg'
import JaneyMilligan from '../../public/images/JaneyMilligan.jpg'
import JohnRiches from '../../public/images/JohnRiches.jpg'
import MarkDixon from '../../public/images/MarkDixon.jpg'
import NickWalden from '../../public/images/NickWalden.jpg'
import PatrickWaterhouse from '../../public/images/PatrickWaterhouse.jpg'
import PaulJensen from '../../public/images/PaulJensen.jpg'
import PaulLomasClarke from '../../public/images/PaulLomasClarke.jpg'
import PeterAeberli from '../../public/images/PeterAeberli.jpg'
import RobertAmes from '../../public/images/RobertAmes.jpg'
import SarahMcCann from '../../public/images/SarahMcCann.jpg'
import SeanSmylie from '../../public/images/SeanSmylie.jpg'
import SimonMcKenny from '../../public/images/SimonMcKenny.jpg'

// Panel Members Data
const panelMembers = [
  { id: 1, name: 'Andrew Essam', image: AndrewEssam },
  { id: 2, name: 'Donny MacKinnon', image: DonnyMacKinnon },
  { id: 3, name: 'Janey Milligan', image: JaneyMilligan},
  { id: 4, name: 'John Riches', image: JohnRiches },
  { id: 5, name: 'Mark Dixon', image: MarkDixon },
  { id: 6, name: 'Nicholas Walden', image: NickWalden },
  { id: 7, name: 'Patrick Waterhouse', image: PatrickWaterhouse },
  { id: 8, name: 'Paul Jensen', image: PaulJensen },
  { id: 9, name: 'Paul Lomas-Clarke', image: PaulLomasClarke },
  { id: 10, name: 'Peter Aeberli', image: PeterAeberli },
  { id: 11, name: 'Robert Ames', image: RobertAmes },
  { id: 12, name: 'Sarah McCann', image: SarahMcCann },
  { id: 13, name: 'Sean Smylie', image: SeanSmylie },
  { id: 14, name: 'Simon McKenny', image: SimonMcKenny },
];

export default function AdjudicatorPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[80vh] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          }}
        >
          {/* Dark overlay with low opacity */}
          <div className="absolute inset-0 bg-[#152543]/70"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#C9A227]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#152543]/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Quote Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <div className="mb-8">
                <Award className="w-12 h-12 text-[#C9A227] mb-6" />
                <div className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Expert
                  <span className="block text-[#C9A227]">Adjudication Panel</span>
                </div>
              </div>
              
              {/* Quote */}
              <div className="relative">
                <div className="absolute -top-4 -left-4 text-6xl text-[#C9A227]/30">"</div>
                <blockquote className="text-2xl md:text-3xl font-light italic mb-8 leading-relaxed">
                  Our panel's breadth of knowledge and experience allows them to deal with complex issues impartially and decisively.
                </blockquote>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A227] to-[#d4b240] flex items-center justify-center">
                    <span className="text-white font-bold">JB</span>
                  </div>
                  <div>
                    <div className="font-bold text-lg">John Bradley</div>
                    <div className="text-white/70">ConstructionAdjudicators.com</div>
                  </div>
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <div className="text-3xl font-bold text-[#C9A227]">14</div>
                  <div className="text-white/70 text-sm">Expert Panelists</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#C9A227]">25+</div>
                  <div className="text-white/70 text-sm">Years Combined</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#C9A227]">500+</div>
                  <div className="text-white/70 text-sm">Cases Handled</div>
                </div>
              </div>
            </motion.div>
            
            {/* Right Side - Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                {/* Image Container with White Background */}
                <div className="bg-white/30 flex items-center justify-center p-8">
                  <div className="text-center">
                    {/* Add your local image here - example */}
                    <Image 
                      src={hero}
                      width={350}
                      className="object-cover rounded-2xl"
                    />
                    <div className="text-[#152543] text-2xl font-bold">Expert Panel</div>
                    <div className="text-white-600">Leadership & Experience</div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-6 right-6 w-16 h-16 border-2 border-[#C9A227] rounded-full"></div>
                <div className="absolute bottom-6 left-6 w-12 h-12 border border-[#152543]/30 rounded-full"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Our Panel Stats Section */}
      <section className="py-20 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-4">
              About Our Panel
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive expertise and geographic coverage for all your construction adjudication needs
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Stat 1 - Professional Qualifications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center border border-blue-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-blue-600 flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-[#152543] mb-2">65</div>
              <div className="text-lg font-semibold text-blue-800 mb-2">Professional Qualifications</div>
              <p className="text-blue-600 text-sm">On our Panel</p>
            </motion.div>
            
            {/* Stat 2 - Geographic Regions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 text-center border border-green-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-green-600 flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-[#152543] mb-2">12</div>
              <div className="text-lg font-semibold text-green-800 mb-2">Geographic Regions</div>
              <p className="text-green-600 text-sm">Represented by our Adjudicators</p>
            </motion.div>
            
            {/* Stat 3 - Letters & Memberships */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-[#C9A227]/20 to-[#d4b240]/20 rounded-2xl p-8 text-center border border-[#C9A227]/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-[#C9A227] flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-[#152543] mb-2">71</div>
              <div className="text-lg font-semibold text-[#152543] mb-2">Letters & Professional</div>
              <p className="text-[#152543] text-sm">Membership</p>
            </motion.div>
          </div>
          
          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <div className="flex items-start space-x-4">
                <Briefcase className="w-8 h-8 text-[#152543] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-xl font-bold text-[#152543] mb-3">Comprehensive Expertise</h4>
                  <p className="text-gray-600 mb-4">
                    Our panel members hold qualifications across multiple disciplines including law, 
                    engineering, architecture, quantity surveying, and project management. This diverse 
                    expertise ensures we can match the right adjudicator to every specific case.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="font-bold text-[#C9A227]">FCIArb</div>
                      <div className="text-xs text-gray-500">Fellows</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="font-bold text-[#C9A227]">MCIOB</div>
                      <div className="text-xs text-gray-500">Members</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="font-bold text-[#C9A227]">FRICS</div>
                      <div className="text-xs text-gray-500">Fellows</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="font-bold text-[#C9A227]">MICE</div>
                      <div className="text-xs text-gray-500">Members</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Panel Members Grid Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-4 border border-white/30">
              <Users className="w-5 h-5 text-[#C9A227]" />
              <span className="text-[#152543] font-medium">Our Expert Panel</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-4">
              Meet Our Adjudicators
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Click on any panel member to view their detailed profile, qualifications, and experience
            </p>
          </motion.div>
          
          {/* Panel Members Grid - FIXED IMAGE COMPONENT */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {panelMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Link href={`/adjudicator/${member.id}`} className="block">
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                    {/* Member Image */}
                    <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                      <div className="relative w-full h-full">
                        <Image 
                          src={member.image}
                          alt={`${member.name} - ${member.role}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white text-[#152543] px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                          View Profile →
                        </div>
                      </div>
                    </div>
                    
                    {/* Member Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-[#152543] mb-2 group-hover:text-[#C9A227] transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">{member.role}</p>
                      
                      {/* View Profile Button */}
                      <div className="flex items-center text-[#152543] font-medium group-hover:text-[#C9A227] transition-colors">
                        <span>View Profile</span>
                        <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl p-12 lg:p-16 border border-gray-200">
              <h2 className="text-3xl md:text-4xl font-bold text-[#152543] mb-6">
                Need a Specific Adjudicator?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Our panel includes specialists in every area of construction law and dispute resolution. 
                Contact us to discuss which adjudicator would be best suited for your specific case.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/nominate" 
                  className="bg-gradient-to-r from-[#C9A227] to-[#d4b240] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#C9A227]/30 transition-all inline-flex items-center justify-center"
                >
                  Nominate an Adjudicator
                </Link>
                
                <Link 
                  href="/contact" 
                  className="bg-[#152543] text-white px-8 py-4 rounded-lg hover:bg-[#0F1A2F] transition-all inline-flex items-center justify-center border border-[#152543]"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}