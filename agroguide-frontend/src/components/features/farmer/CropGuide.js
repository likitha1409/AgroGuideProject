import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Leaf, ArrowLeft, Download, Loader, CheckCircle, 
  AlertCircle, Info, Sprout, Droplet, TestTube 
} from 'lucide-react';
import { aiService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const CropGuide = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    soil_type: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    ph: ''
  });

  const soilTypes = [
    { value: 'Alluvial', label: 'Alluvial (River Delta)', description: 'Fertile, found in river deltas' },
    { value: 'Black', label: 'Black Soil (Regur)', description: 'Rich in calcium, ideal for cotton' },
    { value: 'Red', label: 'Red Soil', description: 'Iron-rich, good for groundnut' },
    { value: 'Laterite', label: 'Laterite', description: 'Coastal regions, good drainage' },
    { value: 'Desert', label: 'Desert/Sandy', description: 'Low fertility, needs irrigation' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const validateForm = () => {
    if (!formData.soil_type) {
      setError('Please select a soil type');
      return false;
    }
    
    const nitrogen = parseFloat(formData.nitrogen);
    const phosphorus = parseFloat(formData.phosphorus);
    const potassium = parseFloat(formData.potassium);
    const ph = parseFloat(formData.ph);

    if (!nitrogen || nitrogen < 0 || nitrogen > 1000) {
      setError('Nitrogen value must be between 0 and 1000 mg/kg');
      return false;
    }
    
    if (!phosphorus || phosphorus < 0 || phosphorus > 200) {
      setError('Phosphorus value must be between 0 and 200 mg/kg');
      return false;
    }
    
    if (!potassium || potassium < 0 || potassium > 500) {
      setError('Potassium value must be between 0 and 500 mg/kg');
      return false;
    }
    
    if (!ph || ph < 3 || ph > 10) {
      setError('pH value must be between 3 and 10');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const data = {
        soil_type: formData.soil_type,
        nitrogen: parseFloat(formData.nitrogen),
        phosphorus: parseFloat(formData.phosphorus),
        potassium: parseFloat(formData.potassium),
        ph: parseFloat(formData.ph)
      };

      await aiService.getCropGuide(data);
      setSuccess(true);
      
      // Reset form after successful download
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
      
    } catch (err) {
      console.error('Error generating crop guide:', err);
      setError(err.response?.data?.error || 'Failed to generate crop guide. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      soil_type: '',
      nitrogen: '',
      phosphorus: '',
      potassium: '',
      ph: ''
    });
    setError(null);
    setSuccess(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate('/farmer')}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ArrowLeft size={24} />
              </button>
              <Sprout className="text-green-600" size={32} />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">AI Crop Guide</h1>
                <p className="text-sm text-gray-600">Get personalized crop recommendations</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          {/* Info Banner */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
            <div className="flex items-center space-x-3">
              <Leaf size={32} />
              <div>
                <h2 className="text-xl font-bold">How It Works</h2>
                <p className="text-sm text-green-50">
                  Enter your soil test results → AI analyzes your data → Get crop recommendation with detailed cultivation guide
                </p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Success Message */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 flex items-center space-x-3 p-4 bg-green-50 border border-green-200 rounded-lg"
                >
                  <CheckCircle className="text-green-600" size={24} />
                  <div>
                    <p className="font-semibold text-green-800">Crop Guide Downloaded Successfully!</p>
                    <p className="text-sm text-green-700">Check your downloads folder for the PDF report.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 flex items-center space-x-3 p-4 bg-red-50 border border-red-200 rounded-lg"
                >
                  <AlertCircle className="text-red-600" size={24} />
                  <p className="text-red-800">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Soil Type Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Soil Type *
                </label>
                <select
                  name="soil_type"
                  value={formData.soil_type}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
                  required
                >
                  <option value="">Select your soil type</option>
                  {soilTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label} - {type.description}
                    </option>
                  ))}
                </select>
              </div>

              {/* NPK Values */}
              <div className="grid md:grid-cols-3 gap-6">
                {/* Nitrogen */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <TestTube className="mr-2 text-blue-600" size={16} />
                    Nitrogen (N) *
                  </label>
                  <input
                    type="number"
                    name="nitrogen"
                    value={formData.nitrogen}
                    onChange={handleChange}
                    placeholder="e.g., 280.5"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">mg/kg or ppm</p>
                </div>

                {/* Phosphorus */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <TestTube className="mr-2 text-orange-600" size={16} />
                    Phosphorus (P) *
                  </label>
                  <input
                    type="number"
                    name="phosphorus"
                    value={formData.phosphorus}
                    onChange={handleChange}
                    placeholder="e.g., 45.2"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">mg/kg or ppm</p>
                </div>

                {/* Potassium */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <TestTube className="mr-2 text-purple-600" size={16} />
                    Potassium (K) *
                  </label>
                  <input
                    type="number"
                    name="potassium"
                    value={formData.potassium}
                    onChange={handleChange}
                    placeholder="e.g., 210.8"
                    step="0.1"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">mg/kg or ppm</p>
                </div>
              </div>

              {/* pH Value */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                  <Droplet className="mr-2 text-cyan-600" size={16} />
                  Soil pH *
                </label>
                <input
                  type="number"
                  name="ph"
                  value={formData.ph}
                  onChange={handleChange}
                  placeholder="e.g., 6.8"
                  step="0.1"
                  min="3"
                  max="10"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">pH scale: 3.0 - 10.0 (Neutral = 7.0)</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 min-w-[200px] px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <Loader className="animate-spin" size={20} />
                      <span>Generating Guide...</span>
                    </>
                  ) : (
                    <>
                      <Download size={20} />
                      <span>Get Crop Recommendation</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Reset Form
                </button>
              </div>
            </form>

            {/* Info Cards */}
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              {/* NPK Guide */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <Info className="mr-2" size={20} />
                  NPK Value Guide
                </h3>
                <div className="space-y-2 text-sm text-blue-800">
                  <div>
                    <p className="font-medium">Nitrogen (N):</p>
                    <p>Low: &lt;280 | Medium: 280-560 | High: &gt;560 mg/kg</p>
                  </div>
                  <div>
                    <p className="font-medium">Phosphorus (P):</p>
                    <p>Low: &lt;10 | Medium: 10-25 | High: &gt;25 mg/kg</p>
                  </div>
                  <div>
                    <p className="font-medium">Potassium (K):</p>
                    <p>Low: &lt;110 | Medium: 110-280 | High: &gt;280 mg/kg</p>
                  </div>
                </div>
              </div>

              {/* pH Guide */}
              <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
                <h3 className="font-semibold text-cyan-900 mb-3 flex items-center">
                  <Droplet className="mr-2" size={20} />
                  pH Interpretation
                </h3>
                <ul className="space-y-2 text-sm text-cyan-800">
                  <li>• <strong>4.5-5.5:</strong> Acidic (Tea, Coffee, Potato)</li>
                  <li>• <strong>5.5-6.5:</strong> Slightly Acidic (Rice, Cotton)</li>
                  <li>• <strong>6.5-7.5:</strong> Neutral (Most crops)</li>
                  <li>• <strong>7.5-8.5:</strong> Alkaline (Wheat, Barley)</li>
                </ul>
              </div>
            </div>

            {/* How to Get Soil Test */}
            <div className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-6">
              <h3 className="font-semibold text-green-900 mb-3 flex items-center">
                <Sprout className="mr-2" size={20} />
                How to Get Your Soil Tested
              </h3>
              <ul className="space-y-2 text-sm text-green-800">
                <li>• Visit your nearest Krishi Vigyan Kendra (KVK)</li>
                <li>• Contact local agricultural department office</li>
                <li>• Use home soil testing kits (available online)</li>
                <li>• Private soil testing labs in your district</li>
                <li>• Typical cost: ₹50-200 for basic NPK test</li>
                <li>• Results usually available in 3-7 days</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* What You'll Get Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 bg-white rounded-xl shadow-lg p-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-4">What You'll Receive</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
              <Leaf className="mx-auto text-green-600 mb-3" size={40} />
              <h4 className="font-semibold text-gray-800 mb-2">Crop Recommendation</h4>
              <p className="text-sm text-gray-600">AI-powered suggestion for the best crop suited to your soil</p>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
              <TestTube className="mx-auto text-blue-600 mb-3" size={40} />
              <h4 className="font-semibold text-gray-800 mb-2">Week-by-Week Guide</h4>
              <p className="text-sm text-gray-600">Detailed cultivation steps from sowing to harvest</p>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
              <Download className="mx-auto text-purple-600 mb-3" size={40} />
              <h4 className="font-semibold text-gray-800 mb-2">PDF Download</h4>
              <p className="text-sm text-gray-600">Printable guide for offline reference in your field</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CropGuide;
