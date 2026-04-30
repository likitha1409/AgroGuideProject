// src/components/pages/Contact.js - Contact Page
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navigation from '../common/Navigation';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Headphones
} from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '', type: 'general' });
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: t('contact.phone'),
      details: "+91 98765 43210",
      description: t('contact.phoneHours'),
      color: "bg-blue-500"
    },
    {
      icon: Mail,
      title: t('contact.email'),
      details: "support@agroguide.com",
      description: t('contact.emailSupport'),
      color: "bg-green-500"
    },
    {
      icon: MapPin,
      title: t('contact.location'),
      details: "Agricultural Innovation Hub",
      description: "Hyderabad, Telangana, India",
      color: "bg-purple-500"
    },
    {
      icon: MessageSquare,
      title: t('contact.chat'),
      details: t('contact.chatAvailable'),
      description: t('contact.chatDescription'),
      color: "bg-orange-500"
    }
  ];

  const supportTypes = [
    { value: 'general', label: t('contact.generalInquiry') },
    { value: 'technical', label: t('contact.technicalSupport') },
    { value: 'billing', label: t('contact.billingQuestion') },
    { value: 'partnership', label: t('contact.partnership') },
    { value: 'feedback', label: t('contact.feedback') }
  ];

  const faqs = [
    {
      question: "How accurate is the AI disease detection?",
      answer: "Our AI model has over 95% accuracy rate, trained on thousands of plant images from various conditions and environments."
    },
    {
      question: "How do I rent agricultural land through AgroGuide?",
      answer: "Simply browse available lands, contact the owner through our platform, and complete the rental agreement with our guided process."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major payment methods including UPI, credit/debit cards, net banking, and digital wallets."
    },
    {
      question: "Is there a mobile app available?",
      answer: "Yes! Our mobile app is available for both Android and iOS platforms with full feature access."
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
            {t('contact.title')} <span className="text-green-600">{t('contact.touch')}</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>
      </motion.section>

      {/* Contact Info Cards */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-8 text-center"
              >
                <div className={`w-16 h-16 ${info.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <info.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{info.title}</h3>
                <p className="text-green-600 font-medium mb-2">{info.details}</p>
                <p className="text-gray-600 text-sm">{info.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Form and Map */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-50"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">{t('contact.sendMessage')}</h2>
              
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="text-green-500 mx-auto mb-4" size={48} />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{t('contact.messageSent')}</h3>
                  <p className="text-gray-600 mb-6">{t('contact.thankYou')}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setIsSubmitted(false)}
                    className="btn-primary"
                  >
                    {t('contact.sendAnother')}
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.name')}</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder={t('contact.namePlaceholder')}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.emailLabel')}</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder={t('contact.emailPlaceholder')}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.supportType')}</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="input-field"
                    >
                      {supportTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.subject')}</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder={t('contact.subjectPlaceholder')}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.message')}</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="input-field"
                      placeholder={t('contact.messagePlaceholder')}
                    />
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>{t('contact.sending')}</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>{t('contact.send')}</span>
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>

            {/* Office Info and Hours */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('contact.officeHours')}</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="text-green-600" size={20} />
                    <div>
                      <div className="font-medium text-gray-800">{t('contact.weekdays')}</div>
                      <div className="text-gray-600">9:00 AM - 6:00 PM IST</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="text-green-600" size={20} />
                    <div>
                      <div className="font-medium text-gray-800">{t('contact.saturday')}</div>
                      <div className="text-gray-600">10:00 AM - 4:00 PM IST</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="text-gray-600" size={20} />
                    <div>
                      <div className="font-medium text-gray-800">{t('contact.sunday')}</div>
                      <div className="text-gray-600">{t('contact.closed')}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('contact.emergency')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('contact.emergencyDescription')}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Headphones className="text-red-500" size={20} />
                    <span className="text-gray-800 font-medium">{t('contact.emergencyHotline')}: +91 98765 43211</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="text-red-500" size={20} />
                    <span className="text-gray-800 font-medium">urgent@agroguide.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('contact.faqTitle')}</h2>
            <p className="text-xl text-gray-600">{t('contact.faqSubtitle')}</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-6"
              >
                <h3 className="text-lg font-bold text-gray-800 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">{t('contact.cantFind')}</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Contact;
