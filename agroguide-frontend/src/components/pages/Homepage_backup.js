import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Lock, Phone, Sprout, Users2, TrendingUp, Zap, Globe } from 'lucide-react';

const Homepage = () => {
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone_number: '',
    role: 'farmer'
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    console.log('Registration data:', formData);
    // TODO: Connect to Django API
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sprout className="text-green-600" size={32} />
              </motion.div>
              <span className="text-2xl font-bold text-gray-800">
                AgriConnect
              </span>
            </motion.div>
            
            <motion.div 
              className="hidden md:flex space-x-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <a 
                href="#home" 
                className="text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                Home
              </a>
              <a 
                href="#about" 
                className="text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                About Us
              </a>
              <a 
                href="#contact" 
                className="text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                Contact Us
              </a>
              <motion.div
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Globe className="text-gray-500" size={20} />
              </motion.div>
            </motion.div>
            
            <motion.button 
              onClick={() => setShowRegisterForm(true)}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-all font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Register
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center max-w-6xl">
          <motion.h1 
            className="text-6xl md:text-7xl font-bold text-green-600 mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Welcome to AgriConnect
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 mb-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Connecting farmers, landowners, sellers, and machine owners
          </motion.p>
          
          <motion.p 
            className="text-lg text-gray-600 mb-16 max-w-5xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Our platform empowers agricultural communities by providing seamless connections between key stakeholders. 
            Whether you need land, equipment, or agricultural products, we make it simple and efficient.
          </motion.p>
          
          {/* Feature Cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {/* Smart Farming Card */}
            <motion.div 
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all group"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="bg-green-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6"
                whileHover={{ rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <Sprout className="text-white" size={32} />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Smart Farming</h3>
            </motion.div>

            {/* Community Card */}
            <motion.div 
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all group"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="bg-blue-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6"
                whileHover={{ rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <Users2 className="text-white" size={32} />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Community</h3>
            </motion.div>

            {/* Growth Card */}
            <motion.div 
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all group"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="bg-orange-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6"
                whileHover={{ rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <TrendingUp className="text-white" size={32} />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Growth</h3>
            </motion.div>

            {/* Efficiency Card */}
            <motion.div 
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all group"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="bg-yellow-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6"
                whileHover={{ rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                <Zap className="text-white" size={32} />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Efficiency</h3>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About AgriConnect</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              AgriConnect is a revolutionary platform that connects farmers, landowners, 
              machine owners, and sellers in one comprehensive ecosystem. We leverage 
              AI technology to provide smart farming solutions and create a thriving 
              agricultural community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "AI-Powered Solutions",
                description: "Advanced disease diagnosis and crop guidance using machine learning",
                icon: "🤖",
                color: "from-green-50 to-emerald-50",
                delay: 0.1
              },
              {
                title: "Community Marketplace",
                description: "Connect with other farmers, rent equipment, and trade crops",
                icon: "🌾",
                color: "from-blue-50 to-cyan-50",
                delay: 0.2
              },
              {
                title: "Smart Agriculture",
                description: "Modern tools and insights to increase productivity and reduce costs",
                icon: "⚡",
                color: "from-purple-50 to-pink-50",
                delay: 0.3
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className={`bg-gradient-to-br ${feature.color} p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all transform hover:scale-105`}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay, duration: 0.8 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.1)"
                }}
              >
                <motion.div 
                  className="text-4xl mb-4"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
        {/* Background Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-green-100 rounded-full animate-float opacity-50"></div>
        <div className="absolute bottom-20 left-20 w-16 h-16 bg-blue-100 rounded-full animate-pulse opacity-50"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center mb-16 animate-fadeInUp"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6 animate-shimmer">
              About <span className="text-green-600 animate-glow">AgroGuide</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              AgroGuide is a revolutionary platform that connects farmers, landowners, 
              machine owners, and sellers in one comprehensive ecosystem. We leverage 
              AI technology to provide smart farming solutions and create a thriving 
              agricultural community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "AI-Powered Solutions",
                description: "Advanced disease diagnosis and crop guidance using machine learning",
                icon: "🤖",
                color: "from-green-50 to-emerald-50",
                delay: 0.1
              },
              {
                title: "Community Marketplace",
                description: "Connect with other farmers, rent equipment, and trade crops",
                icon: "🌾",
                color: "from-blue-50 to-cyan-50",
                delay: 0.2
              },
              {
                title: "Smart Agriculture",
                description: "Modern tools and insights to increase productivity and reduce costs",
                icon: "⚡",
                color: "from-purple-50 to-pink-50",
                delay: 0.3
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className={`bg-gradient-to-br ${feature.color} p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all transform hover:scale-105 animate-slideInUp`}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay, duration: 0.8 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.1)"
                }}
              >
                <motion.div 
                  className="text-4xl mb-4 animate-bounce"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 animate-shimmer">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section 
        id="contact" 
        className="py-20 bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-24 h-24 bg-green-500/10 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-green-400/10 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-green-300/5 rounded-full animate-float animate-delay-300"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h2 
            className="text-4xl font-bold text-white mb-6 animate-shimmer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Contact <span className="text-green-400 animate-glow">Us</span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-10 animate-fadeInUp animate-delay-200"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Get in touch with our team for support or questions
          </motion.p>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <motion.div 
              className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105 animate-slideInLeft"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: "0 20px 50px rgba(74, 222, 128, 0.2)"
              }}
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <Mail className="mx-auto mb-4 text-green-400 animate-glow" size={48} />
              </motion.div>
              <h3 className="text-white font-semibold mb-2 text-lg animate-shimmer">Email</h3>
              <p className="text-gray-300">support@agroguide.com</p>
            </motion.div>
            
            <motion.div 
              className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105 animate-fadeInUp animate-delay-400"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: "0 20px 50px rgba(74, 222, 128, 0.2)"
              }}
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <Phone className="mx-auto mb-4 text-green-400 animate-glow" size={48} />
              </motion.div>
              <h3 className="text-white font-semibold mb-2 text-lg animate-shimmer">Phone</h3>
              <p className="text-gray-300">+91 9876543210</p>
            </motion.div>
            
            <motion.div 
              className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all transform hover:scale-105 animate-slideInRight"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.8 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: "0 20px 50px rgba(74, 222, 128, 0.2)"
              }}
            >
              <motion.div
                animate={{ 
                  y: [0, -8, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 3.5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <Users className="mx-auto mb-4 text-green-400 animate-glow" size={48} />
              </motion.div>
              <h3 className="text-white font-semibold mb-2 text-lg animate-shimmer">Community</h3>
              <p className="text-gray-300">Join our farmer community</p>
            </motion.div>
          </motion.div>
          
          {/* Call to Action */}
          <motion.div 
            className="mt-12 animate-fadeInUp animate-delay-600"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <motion.button 
              onClick={() => setShowRegisterForm(true)}
              className="bg-green-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-600 transition-all transform hover:scale-110 shadow-lg animate-pulse hover:glow"
              whileHover={{ 
                scale: 1.1,
                y: -5,
                boxShadow: "0 15px 40px rgba(74, 222, 128, 0.5)"
              }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                y: [0, -5, 0],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Join AgroGuide Today
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Registration Modal */}
      <AnimatePresence>
        {showRegisterForm && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeInUp"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowRegisterForm(false)}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn relative overflow-hidden"
              initial={{ scale: 0.5, opacity: 0, y: 100 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, y: 100 }}
              transition={{ 
                type: "spring", 
                bounce: 0.3, 
                duration: 0.6 
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 via-blue-50/30 to-emerald-50/50 animate-gradientMove"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <motion.h2 
                    className="text-2xl font-bold text-gray-900 animate-shimmer"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    Join <span className="text-green-600 animate-glow">AgroGuide</span>
                  </motion.h2>
                  <motion.button 
                    onClick={() => setShowRegisterForm(false)}
                    className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-all transform hover:scale-110 hover:rotate-90"
                    initial={{ opacity: 0, rotate: 180 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                <form onSubmit={handleRegister} className="space-y-6">
                  {/* Username Field */}
                  <motion.div 
                    className="relative animate-slideInLeft"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    <motion.div
                      className="absolute left-3 top-3 text-gray-400"
                      animate={{ 
                        scale: [1, 1.1, 1],
                        color: ["#9CA3AF", "#10B981", "#9CA3AF"]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <User size={20} />
                    </motion.div>
                    <input
                      type="text"
                      name="username"
                      placeholder="Username"
                      value={formData.username}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all transform focus:scale-105 hover:shadow-lg"
                      required
                    />
                  </motion.div>

                  {/* Email Field */}
                  <motion.div 
                    className="relative animate-slideInRight"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <motion.div
                      className="absolute left-3 top-3 text-gray-400"
                      animate={{ 
                        y: [0, -3, 0],
                        color: ["#9CA3AF", "#3B82F6", "#9CA3AF"]
                      }}
                      transition={{ 
                        duration: 2.5, 
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                    >
                      <Mail size={20} />
                    </motion.div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all transform focus:scale-105 hover:shadow-lg"
                      required
                    />
                  </motion.div>

                  {/* Password Field */}
                  <motion.div 
                    className="relative animate-slideInLeft"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  >
                    <motion.div
                      className="absolute left-3 top-3 text-gray-400"
                      animate={{ 
                        rotate: [0, 10, 0],
                        color: ["#9CA3AF", "#EF4444", "#9CA3AF"]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                      }}
                    >
                      <Lock size={20} />
                    </motion.div>
                  <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type="password"
                      name="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all transform focus:scale-105 hover:shadow-lg"
                      required
                    />
                  </motion.div>

                  {/* Phone Field */}
                  <motion.div 
                    className="relative animate-slideInRight"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                  >
                    <motion.div
                      className="absolute left-3 top-3 text-gray-400"
                      animate={{ 
                        scale: [1, 1.2, 1],
                        color: ["#9CA3AF", "#8B5CF6", "#9CA3AF"]
                      }}
                      transition={{ 
                        duration: 2.8, 
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1.5
                      }}
                    >
                      <Phone size={20} />
                    </motion.div>
                    <input
                      type="tel"
                      name="phone_number"
                      placeholder="Phone Number"
                      value={formData.phone_number}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all transform focus:scale-105 hover:shadow-lg"
                      required
                    />
                  </motion.div>

                  {/* Role Selection */}
                  <motion.div
                    className="animate-fadeInUp"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2 animate-shimmer">
                      Select Your Role
                    </label>
                    <motion.select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all transform focus:scale-105 hover:shadow-lg animate-glow"
                      required
                      whileFocus={{ scale: 1.02 }}
                    >
                      <option value="farmer">Farmer</option>
                      <option value="land_owner">Land Owner</option>
                      <option value="machine_owner">Machine Owner</option>
                      <option value="seller">Seller</option>
                    </motion.select>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition-all transform hover:scale-105 animate-pulse hover:glow"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                    whileHover={{ 
                      scale: 1.05,
                      y: -2,
                      boxShadow: "0 10px 30px rgba(16, 185, 129, 0.4)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.span
                      animate={{ 
                        scale: [1, 1.02, 1],
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      Create Account
                    </motion.span>
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Homepage;