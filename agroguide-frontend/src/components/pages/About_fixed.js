// src/components/pages/About.js - About Page
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navigation from '../common/Navigation';
import {
  Heart,
  CheckCircle,
  Globe,
  Zap,
  Shield
} from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: Heart,
      title: "Farmer-First",
      description: "Everything we do is designed to help farmers succeed and thrive in modern agriculture"
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Leveraging cutting-edge AI and technology to solve real agricultural challenges"
    },
    {
      icon: Globe,
      title: "Sustainability",
      description: "Promoting eco-friendly farming practices for a sustainable future"
    },
    {
      icon: Shield,
      title: "Trust",
      description: "Building reliable connections between farmers, land owners, and equipment providers"
    }
  ];

  const team = [
    {
      name: "Dr. Rajesh Kumar",
      role: "CEO & Co-Founder",
      image: "👨‍🌾",
      bio: "Agricultural scientist with 20+ years experience in crop management and sustainable farming"
    },
    {
      name: "Priya Sharma",
      role: "CTO & Co-Founder",
      image: "👩‍💼",
      bio: "AI/ML expert specializing in computer vision and agricultural applications"
    },
    {
      name: "Amit Singh",
      role: "Head of Operations",
      image: "👨‍🔧",
      bio: "Former agricultural equipment distributor with deep industry knowledge"
    },
    {
      name: "Dr. Meera Patel",
      role: "Chief Agricultural Officer",
      image: "👩‍🔬",
      bio: "Plant pathologist and crop disease expert with PhD from IIT Delhi"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <Navigation />

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20"
      >
        <div className="container mx-auto px-6 text-center">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl font-bold text-gray-800 mb-6"
          >
            About <span className="text-green-600">AgroGuide</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Empowering farmers with AI-driven solutions and building bridges in the agricultural community
          </motion.p>
        </div>
      </motion.section>

      {/* Mission Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                At AgroGuide, we believe that technology should serve farmers, not the other way around. 
                Our mission is to democratize access to advanced agricultural tools and create a 
                connected ecosystem where farmers, land owners, and equipment providers can thrive together.
              </p>
              <div className="space-y-4">
                {[
                  "AI-powered disease detection for early intervention",
                  "Seamless marketplace for agricultural resources",
                  "Direct connections between stakeholders",
                  "Sustainable farming practice recommendations"
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="text-green-500" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="text-8xl mb-6">🌱</div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">10K+</div>
                    <div className="text-gray-600">Farmers Helped</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">5K+</div>
                    <div className="text-gray-600">Lands Connected</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">98%</div>
                    <div className="text-gray-600">Success Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">24/7</div>
                    <div className="text-gray-600">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Values Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-50"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-8 text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Passionate experts dedicated to agricultural innovation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="p-8 text-center">
                  <div className="text-6xl mb-4">{member.image}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-green-600 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-green-600 text-white"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Whether you're a farmer, land owner, machine owner, or seller, 
            AgroGuide has the tools you need to succeed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Started Today
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/contact')}
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-colors"
            >
              Contact Us
            </motion.button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default About;
