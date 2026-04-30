// src/components/pages/AITools.js - AI Tools Page
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sprout,
  ArrowLeft,
  Brain,
  Camera,
  TrendingUp,
  CheckCircle,
  BarChart3,
  Cloud
} from 'lucide-react';

const AITools = () => {
  const navigate = useNavigate();

  const aiTools = [
    {
      id: 1,
      title: "Disease Detection",
      description: "Upload plant images to identify diseases and get treatment recommendations",
      icon: Brain,
      color: "bg-red-500",
      features: ["95% Accuracy", "Instant Results", "Treatment Plans"],
      status: "available"
    },
    {
      id: 2,
      title: "Crop Health Monitor",
      description: "Monitor crop health using satellite imagery and AI analysis",
      icon: BarChart3,
      color: "bg-green-500",
      features: ["Satellite Data", "Health Metrics", "Trend Analysis"],
      status: "coming-soon"
    },
    {
      id: 3,
      title: "Weather Prediction",
      description: "AI-powered weather forecasting for better crop planning",
      icon: Cloud,
      color: "bg-blue-500",
      features: ["7-Day Forecast", "Crop-Specific", "Risk Alerts"],
      status: "coming-soon"
    },
    {
      id: 4,
      title: "Yield Optimization",
      description: "Optimize crop yield using machine learning recommendations",
      icon: TrendingUp,
      color: "bg-purple-500",
      features: ["ML Models", "Yield Prediction", "Resource Planning"],
      status: "coming-soon"
    }
  ];

  const handleToolClick = (tool) => {
    if (tool.status === 'available') {
      navigate('/login', { state: { redirectTo: `/farmer/dashboard?tool=${tool.id}` } });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white shadow-lg sticky top-0 z-50"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-green-600 hover:text-green-700"
            >
              <ArrowLeft size={20} />
              <span>Back to Home</span>
            </motion.button>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                <Sprout className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold text-gray-800">AgroGuide AI</span>
            </div>

            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate('/login')}
                className="px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50"
              >
                Login
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate('/register')}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Register
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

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
            AI-Powered <span className="text-green-600">Farming Tools</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Harness the power of artificial intelligence to make smarter farming decisions and increase your crop yield
          </motion.p>
        </div>
      </motion.section>

      {/* AI Tools Grid */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our AI Tools</h2>
            <p className="text-xl text-gray-600">Advanced technology to solve real farming challenges</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aiTools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleToolClick(tool)}
                className={`bg-white rounded-xl shadow-lg border border-gray-200 p-8 relative overflow-hidden ${
                  tool.status === 'available' ? 'cursor-pointer hover:shadow-xl' : 'cursor-not-allowed opacity-75'
                } transition-all`}
              >
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {tool.status === 'available' ? (
                    <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                      <CheckCircle size={14} />
                      <span>Available</span>
                    </div>
                  ) : (
                    <div className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">
                      Coming Soon
                    </div>
                  )}
                </div>

                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 ${tool.color} rounded-full flex items-center justify-center`}>
                    <tool.icon className="text-white" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{tool.title}</h3>
                    <p className="text-gray-600 mb-4">{tool.description}</p>
                    
                    <div className="space-y-2">
                      {tool.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="text-green-500" size={16} />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {tool.status === 'available' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Try Now
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Disease Detection Demo */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-50"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">See AI in Action</h2>
              <p className="text-xl text-gray-600">Upload a plant image to get instant disease analysis</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Disease Detection Demo</h3>
                  <p className="text-gray-600 mb-6">
                    Our AI model can identify diseases from plant leaf images with over 95% accuracy. 
                    Simply upload an image and get instant results with treatment recommendations.
                  </p>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-green-500 transition-colors"
                  >
                    <Camera className="text-gray-400 mx-auto mb-4" size={48} />
                    <p className="text-gray-600 mb-2">Drop an image here or click to browse</p>
                    <p className="text-sm text-gray-500">Supports JPG, PNG, GIF up to 10MB</p>
                  </motion.div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => navigate('/register')}
                    className="w-full mt-6 btn-primary"
                  >
                    Register to Access Full Features
                  </motion.button>
                </div>

                <div className="text-center">
                  <div className="text-8xl mb-6">🔬</div>
                  <div className="bg-green-50 rounded-lg p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Accuracy Rate</span>
                        <span className="text-green-600 font-bold">95.7%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Analysis Time</span>
                        <span className="text-green-600 font-bold">&lt; 3 seconds</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Diseases Detected</span>
                        <span className="text-green-600 font-bold">25+ types</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Treatment Plans</span>
                        <span className="text-green-600 font-bold">Available</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
          <h2 className="text-4xl font-bold mb-6">Ready to Start Smart Farming?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of farmers who are already using AI to increase their yield and reduce crop losses.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Started Free
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/contact')}
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-colors"
            >
              Learn More
            </motion.button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default AITools;