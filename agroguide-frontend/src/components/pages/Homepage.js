import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Sprout, Users2, TrendingUp, Zap, Sparkles, Star, Languages, MessageCircle, X, Send, Bot } from 'lucide-react';

const Homepage = () => {
  const [showModal, setShowModal] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "👋 Welcome to AgroGuide!\n\nI'm your virtual farming assistant. I can help you with:\n\n🌾 Crop guides & cultivation tips\n🤖 AI disease diagnosis\n🛒 Marketplace info\n🚜 Machinery rental\n🏞️ Land rental\n📊 Dashboard features\n💰 Pricing & registration\n\nHow can I assist you today?", sender: 'bot' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' }
  ];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setShowLangMenu(false);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputMessage.trim() === '') return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user'
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot'
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (message) => {
    const msg = message.toLowerCase();
    
    // Greetings
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "👋 Hello! Welcome to AgroGuide - Your complete agricultural companion! I can help you with:\n• 🌾 Crop Management & Guides\n• 🤖 AI Disease Diagnosis\n• 🛒 Marketplace (Seeds, Products)\n• 🚜 Machinery Rental\n• 🏞️ Land Rental\n• 📊 Dashboard Features\n\nWhat would you like to explore?";
    } 
    
    // Crop Guide
    else if (msg.includes('crop guide') || msg.includes('crop management') || msg.includes('my crops')) {
      return "🌾 **Crop Guide Features:**\n\n✅ Browse 50+ crop varieties with detailed guides\n✅ Get season-specific planting recommendations\n✅ Learn about soil requirements & climate conditions\n✅ Access cultivation techniques & best practices\n✅ View expected yield & profit estimates\n✅ Save favorite crops to 'My Crops' dashboard\n\nWant to know about a specific crop like wheat, rice, or vegetables?";
    }
    
    // AI Disease Diagnosis
    else if (msg.includes('disease') || msg.includes('diagnosis') || msg.includes('ai') || msg.includes('plant health')) {
      return "🤖 **AI-Powered Disease Diagnosis:**\n\n📸 Upload a photo of your affected plant\n🔍 Our AI analyzes the image instantly\n🎯 Get accurate disease identification\n💊 Receive treatment recommendations\n📋 Access disease prevention tips\n📱 Available 24/7 on your dashboard\n\nOur AI has been trained on thousands of plant diseases. Just snap and upload!";
    }
    
    // Marketplace
    else if (msg.includes('marketplace') || msg.includes('shop') || msg.includes('buy products')) {
      return "🛒 **Marketplace Features:**\n\n**For Buyers (Farmers):**\n• Browse seeds, fertilizers, pesticides\n• Filter by category, price, location\n• Place orders directly from sellers\n• Track order status in real-time\n• Secure payment options\n\n**For Sellers:**\n• List your products with photos\n• Set prices & manage inventory\n• Receive orders on your dashboard\n• Admin approval ensures quality\n• Track sales & revenue\n\nReady to start buying or selling?";
    }
    
    // Selling Products
    else if (msg.includes('sell') || msg.includes('list product') || msg.includes('become seller')) {
      return "💼 **Selling on AgroGuide:**\n\n1️⃣ Register as a 'Seller'\n2️⃣ Add products with:\n   • Product name & description\n   • Price & available quantity\n   • High-quality photos\n   • Contact information\n3️⃣ Wait for admin approval (24-48 hrs)\n4️⃣ Your products go live!\n5️⃣ Manage orders from your dashboard\n\n📊 Features: Inventory tracking, order management, sales analytics\n\nWant to know about commission rates?";
    }
    
    // Land Rental
    else if (msg.includes('land') || msg.includes('rent land') || msg.includes('lease')) {
      return "🏞️ **Land Rental System:**\n\n**For Landowners:**\n• List your agricultural land\n• Specify location, size (acres), soil type\n• Set rental price & lease duration\n• Add amenities (water, electricity, road access)\n• Review farmer requests\n• Accept/reject rental requests\n\n**For Farmers:**\n• Search available land by location\n• Filter by size, price, facilities\n• View land details & photos\n• Submit rental requests\n• Track request status\n\n🔒 Secure agreements & transparent process!";
    }
    
    // Machinery Rental
    else if (msg.includes('machine') || msg.includes('equipment') || msg.includes('tractor') || msg.includes('machinery')) {
      return "🚜 **Machinery Rental Service:**\n\n**Available Equipment:**\n• Tractors (various HP models)\n• Harvesters & Combines\n• Plowing & Tilling equipment\n• Irrigation systems\n• Sprayers & Planters\n\n**For Machine Owners:**\n• List your machinery\n• Set hourly/daily rates\n• Specify availability & location\n• Receive & manage rental requests\n• Track your equipment earnings\n\n**For Farmers:**\n• Search by equipment type\n• Compare rates & availability\n• Book machinery online\n• Pay securely through platform\n\nNeed a specific machine?";
    }
    
    // Dashboard Features
    else if (msg.includes('dashboard') || msg.includes('features') || msg.includes('account')) {
      return "📊 **Dashboard Features by Role:**\n\n**Farmer Dashboard:**\n• My Crops - Save & track crops\n• Marketplace - Browse & order products\n• My Orders - Track purchases\n• Disease Diagnosis - Upload images\n• Land Requests - Find & rent land\n• Machine Rentals - Book equipment\n\n**Seller Dashboard:**\n• My Products - Manage inventory\n• Pending Products - Awaiting approval\n• Orders - Track customer orders\n\n**Landowner & Machine Owner:**\n• Manage listings\n• Review rental requests\n• Accept/reject requests\n• Track earnings\n\nEach role gets a customized dashboard!";
    }
    
    // Crops
    else if (msg.includes('wheat') || msg.includes('rice') || msg.includes('corn') || msg.includes('cotton')) {
      return "🌾 **Major Crops on AgroGuide:**\n\n• **Cereals:** Wheat, Rice, Corn, Barley, Millets\n• **Pulses:** Lentils, Chickpeas, Beans, Peas\n• **Cash Crops:** Cotton, Sugarcane, Tobacco\n• **Vegetables:** Tomato, Potato, Onion, Cabbage\n• **Fruits:** Mango, Banana, Apple, Grapes\n• **Oilseeds:** Sunflower, Mustard, Groundnut\n\nEach crop guide includes:\n✅ Best season for planting\n✅ Soil & climate requirements\n✅ Irrigation needs\n✅ Fertilizer recommendations\n✅ Pest management\n✅ Harvesting time\n✅ Market price trends\n\nWhich crop interests you?";
    }
    
    // Pricing
    else if (msg.includes('price') || msg.includes('cost') || msg.includes('fee') || msg.includes('commission')) {
      return "💰 **AgroGuide Pricing:**\n\n✅ **FREE Features:**\n• Platform registration\n• Crop guides & information\n• AI disease diagnosis\n• Browse marketplace\n• Dashboard access\n\n💳 **Commission on Transactions:**\n• Marketplace sales: 5% commission\n• Land rental bookings: 3% commission\n• Machinery rental: 4% commission\n\n🎁 **Special Offer:** First 3 months - Zero commission for new sellers!\n\nNo hidden charges. You only pay when you earn!";
    }
    
    // Registration
    else if (msg.includes('register') || msg.includes('signup') || msg.includes('join') || msg.includes('sign up')) {
      return "📝 **How to Register on AgroGuide:**\n\n1️⃣ Click 'Get Started' button\n2️⃣ Fill registration form:\n   • Full name\n   • Email address\n   • Phone number\n   • Password\n3️⃣ Select your role:\n   🌾 Farmer\n   🏞️ Landowner\n   💼 Seller\n   🚜 Machine Owner\n4️⃣ Verify your email\n5️⃣ Complete your profile\n6️⃣ Start using AgroGuide!\n\n⚡ Registration takes less than 2 minutes!\n\nMultiple roles? You can select multiple options!";
    }
    
    // Help & Support
    else if (msg.includes('help') || msg.includes('support') || msg.includes('contact')) {
      return "🆘 **Get Help & Support:**\n\n📧 Email: support@agroguide.com\n📞 Phone: +91 9876543210\n⏰ Support Hours: Mon-Sat, 9 AM - 6 PM IST\n\n💬 **Live Chat:** Available on your dashboard after login\n📚 **Help Center:** Detailed guides & FAQs\n🎥 **Video Tutorials:** Step-by-step guides\n\n**Emergency Agriculture Issues:**\n🚨 24/7 Hotline: +91 1800-AGRO-HELP\n\nI'm also here to answer your questions! What do you need help with?";
    }
    
    // Weather
    else if (msg.includes('weather') || msg.includes('forecast') || msg.includes('climate')) {
      return "⛅ **Weather & Climate Features:**\n\n📍 Location-based weather forecasts\n🌡️ Temperature & humidity tracking\n🌧️ Rainfall predictions\n💨 Wind speed & direction\n📅 7-day weather forecast\n🌾 Crop-specific weather alerts\n\n**Smart Recommendations:**\n• Best planting dates\n• Irrigation scheduling\n• Pest outbreak warnings\n• Harvest time suggestions\n\nWeather data helps you make informed farming decisions!";
    }
    
    // Languages
    else if (msg.includes('language') || msg.includes('hindi') || msg.includes('telugu') || msg.includes('tamil')) {
      return "🌍 **Multi-Language Support:**\n\n✅ English\n✅ हिंदी (Hindi)\n✅ తెలుగు (Telugu)\n✅ தமிழ் (Tamil)\n\nChange language anytime from:\n• Homepage (top navigation)\n• Dashboard settings\n• Mobile app menu\n\nAll crop guides, disease info, and marketplace content available in your preferred language!\n\nWhich language do you prefer?";
    }
    
    // Orders
    else if (msg.includes('order') || msg.includes('purchase') || msg.includes('track order')) {
      return "📦 **Order Management:**\n\n**Placing Orders:**\n1. Browse marketplace products\n2. Select quantity & click 'Order Now'\n3. Review order details\n4. Confirm order\n5. Track status in 'My Orders'\n\n**Order Status:**\n⏳ Pending - Awaiting seller confirmation\n📦 Confirmed - Being prepared\n🚚 Shipped - On the way\n✅ Delivered - Completed\n❌ Cancelled - Refund initiated\n\n**Seller Order Management:**\n• View incoming orders\n• Update order status\n• Manage inventory\n• Track sales\n\nNeed help with a specific order?";
    }
    
    // Thank you / Bye
    else if (msg.includes('thank') || msg.includes('thanks') || msg.includes('bye') || msg.includes('goodbye')) {
      return "🙏 You're welcome! Happy to help!\n\nRemember:\n✅ Register to access all features\n✅ Explore crop guides for free\n✅ Join our farming community\n✅ Start selling or renting today\n\n🌱 AgroGuide - Growing Together!\n\nCome back anytime. Have a great day! 🌞";
    }
    
    // Default response
    else {
      return "🤔 I'd love to help! I can provide information about:\n\n• 🌾 **Crop Guides** - Planting & cultivation tips\n• 🤖 **AI Disease Diagnosis** - Plant health analysis\n• 🛒 **Marketplace** - Buy/sell agricultural products\n• 🚜 **Machinery Rental** - Farm equipment\n• 🏞️ **Land Rental** - Find or list agricultural land\n• 📊 **Dashboard Features** - Account management\n• 💰 **Pricing & Fees** - Platform costs\n• 📝 **Registration** - How to join\n• 🆘 **Support** - Get help\n\nPlease ask about any of these topics, or type your question!";
    }
  };

  const features = [
    {
      icon: Sprout,
      title: t('feature.smartFarming.title'),
      description: t('feature.smartFarming.desc'),
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
      iconColor: "text-green-600"
    },
    {
      icon: Users2,
      title: t('feature.community.title'),
      description: t('feature.community.desc'),
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      iconColor: "text-blue-600"
    },
    {
      icon: TrendingUp,
      title: t('feature.growth.title'),
      description: t('feature.growth.desc'),
      color: "from-orange-500 to-red-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-red-50",
      iconColor: "text-orange-600"
    },
    {
      icon: Zap,
      title: t('feature.efficiency.title'),
      description: t('feature.efficiency.desc'),
      color: "from-yellow-500 to-amber-600",
      bgColor: "bg-gradient-to-br from-yellow-50 to-amber-50",
      iconColor: "text-yellow-600"
    }
  ];

  // Floating particle animation
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 20,
    size: 1 + Math.random() * 3
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-20 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 100, 0],
          y: [0, 50, 0],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-400 to-pink-500 rounded-full opacity-20 blur-3xl"
        animate={{
          scale: [1, 1.4, 1],
          x: [0, -80, 0],
          y: [0, -50, 0],
          rotate: [360, 180, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-15 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [-100, 100, -100],
          y: [-50, 50, -50]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full opacity-40"
          style={{ 
            left: `${particle.x}%`, 
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: particle.id % 3 === 0 
              ? 'linear-gradient(135deg, #10b981, #3b82f6)'
              : particle.id % 3 === 1
              ? 'linear-gradient(135deg, #f59e0b, #ef4444)'
              : 'linear-gradient(135deg, #8b5cf6, #ec4899)'
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, 30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Glassmorphism Navigation */}
      <motion.nav
        style={{
          position: 'relative',
          zIndex: 50,
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1rem 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <motion.div
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  padding: '0.5rem',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)'
                }}
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                whileHover={{ 
                  rotate: 360,
                  scale: 1.2,
                  boxShadow: '0 8px 25px rgba(16, 185, 129, 0.6)'
                }}
              >
                <Sprout style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
              </motion.div>
              <span style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                background: 'linear-gradient(90deg, #059669 0%, #3b82f6 50%, #9333ea 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                AgroGuide
              </span>
            </motion.div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              {[
                { key: 'nav.home', label: t('nav.home'), href: '/' },
                { key: 'nav.about', label: t('nav.about'), href: '/about' },
                { key: 'nav.contact', label: t('nav.contact'), href: '/contact' }
              ].map((item, index) => (
                <motion.a
                  key={item.key}
                  href={item.href}
                  style={{
                    color: '#374151',
                    fontWeight: '600',
                    fontSize: '1rem',
                    textDecoration: 'none',
                    position: 'relative'
                  }}
                  whileHover={{ scale: 1.1, y: -2, color: '#059669' }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {/* Language Switcher */}
              <div style={{ position: 'relative' }}>
                <motion.button
                  onClick={() => setShowLangMenu(!showLangMenu)}
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Languages style={{ width: '1.25rem', height: '1.25rem', color: '#4b5563' }} />
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#4b5563' }}>
                    {languages.find(l => l.code === i18n.language)?.flag || '🌐'}
                  </span>
                </motion.button>

                <AnimatePresence>
                  {showLangMenu && (
                    <motion.div
                      style={{
                        position: 'absolute',
                        top: '100%',
                        right: 0,
                        marginTop: '0.5rem',
                        background: 'white',
                        borderRadius: '0.75rem',
                        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                        padding: '0.5rem',
                        minWidth: '10rem',
                        zIndex: 100
                      }}
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      {languages.map((lang) => (
                        <motion.button
                          key={lang.code}
                          onClick={() => changeLanguage(lang.code)}
                          style={{
                            width: '100%',
                            padding: '0.75rem 1rem',
                            textAlign: 'left',
                            border: 'none',
                            background: i18n.language === lang.code ? 'linear-gradient(90deg, #10b981, #059669)' : 'transparent',
                            color: i18n.language === lang.code ? 'white' : '#374151',
                            borderRadius: '0.5rem',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                          whileHover={{ 
                            background: i18n.language === lang.code ? 'linear-gradient(90deg, #10b981, #059669)' : '#f3f4f6',
                            scale: 1.02
                          }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <span style={{ fontSize: '1.25rem' }}>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.button
                onClick={() => setShowModal(true)}
                style={{
                  background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '0.5rem',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                whileHover={{ scale: 1.05, boxShadow: '0 8px 25px rgba(16, 185, 129, 0.6)' }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
                    pointerEvents: 'none'
                  }}
                  animate={{ x: [-200, 200] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span style={{ position: 'relative', zIndex: 10 }}>{t('nav.register')}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main style={{ position: 'relative', zIndex: 10, maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        {/* Hero Section */}
        <motion.section
          style={{ textAlign: 'center', marginBottom: '5rem' }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.div
            style={{ display: 'inline-block', marginBottom: '1.5rem' }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <div style={{ position: 'relative' }}>
              <motion.div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
                  borderRadius: '50%',
                  filter: 'blur(40px)',
                  opacity: 0.4
                }}
                animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 10, repeat: Infinity }}
              />
              <Sparkles style={{ width: '5rem', height: '5rem', color: '#059669', position: 'relative', zIndex: 10 }} />
            </div>
          </motion.div>

          <motion.h1
            style={{
              fontSize: '4rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              lineHeight: 1.2
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.span
              style={{
                background: 'linear-gradient(90deg, #059669 0%, #3b82f6 50%, #9333ea 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                display: 'inline-block'
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                backgroundPosition: { duration: 5, repeat: Infinity },
                scale: { duration: 2, repeat: Infinity }
              }}
            >
              Welcome to
            </motion.span>
            <br />
            <motion.span
              style={{
                background: 'linear-gradient(90deg, #9333ea 0%, #ec4899 50%, #ef4444 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                display: 'inline-block'
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                backgroundPosition: { duration: 5, repeat: Infinity, delay: 0.5 },
                scale: { duration: 2.5, repeat: Infinity }
              }}
              whileHover={{ 
                scale: 1.1,
                rotate: [0, 2, -2, 0],
                transition: { duration: 0.5 }
              }}
            >
              AgroGuide
            </motion.span>
          </motion.h1>

          <motion.p
            style={{
              fontSize: '1.25rem',
              color: '#6b7280',
              maxWidth: '48rem',
              margin: '0 auto 2rem',
              lineHeight: 1.7
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {t('home.subtitle')}
          </motion.p>

          <motion.div
            style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.button
              style={{
                background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '0.75rem',
                fontWeight: '700',
                fontSize: '1.125rem',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 20px 50px rgba(16, 185, 129, 0.4)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              whileHover={{ 
                scale: 1.08, 
                y: -8, 
                boxShadow: '0 30px 70px rgba(16, 185, 129, 0.7)',
                background: 'linear-gradient(90deg, #059669 0%, #10b981 100%)'
              }}
              whileTap={{ scale: 0.92 }}
              animate={{
                boxShadow: [
                  '0 20px 50px rgba(16, 185, 129, 0.4)',
                  '0 25px 60px rgba(16, 185, 129, 0.5)',
                  '0 20px 50px rgba(16, 185, 129, 0.4)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                  pointerEvents: 'none'
                }}
                animate={{ x: [-300, 300] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles style={{ width: '1.25rem', height: '1.25rem', position: 'relative', zIndex: 10 }} />
              </motion.div>
              <span style={{ position: 'relative', zIndex: 10 }}>{t('home.getStarted')}</span>
            </motion.button>

            <motion.button
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                color: '#059669',
                padding: '1rem 2rem',
                borderRadius: '0.75rem',
                fontWeight: '700',
                fontSize: '1.125rem',
                border: '2px solid #10b981',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
              }}
              whileHover={{ 
                scale: 1.08, 
                y: -8, 
                borderColor: '#059669',
                boxShadow: '0 15px 40px rgba(16, 185, 129, 0.3)',
                background: 'rgba(16, 185, 129, 0.1)'
              }}
              whileTap={{ scale: 0.92 }}
              animate={{
                borderColor: ['#10b981', '#059669', '#10b981']
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {t('home.learnMore')}
            </motion.button>
          </motion.div>
        </motion.section>

        {/* Features Grid */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <motion.h2
            style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: '3rem',
              background: 'linear-gradient(90deg, #059669 0%, #3b82f6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ 
              scale: [1, 1.05, 1],
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            {t('home.features')}
          </motion.h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                style={{
                  background: feature.bgColor.includes('green') 
                    ? 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
                    : feature.bgColor.includes('blue')
                    ? 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)'
                    : feature.bgColor.includes('orange')
                    ? 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)'
                    : 'linear-gradient(135deg, #fefce8 0%, #fef9c3 100%)',
                  borderRadius: '1rem',
                  padding: '2rem',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  backdropFilter: 'blur(10px)'
                }}
                initial={{ opacity: 0, y: 50, scale: 0.9, rotateY: -30 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 1 + index * 0.15,
                  type: "spring",
                  bounce: 0.4
                }}
                whileInView={{
                  y: [0, -10, 0],
                  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
                whileHover={{
                  scale: 1.08,
                  y: -15,
                  rotateY: 5,
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Shimmer Effect */}
                <motion.div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
                    pointerEvents: 'none'
                  }}
                  initial={{ x: -200 }}
                  whileHover={{ x: 200 }}
                  transition={{ duration: 0.6 }}
                />

                {/* Floating Star */}
                <motion.div
                  style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Star style={{ width: '1rem', height: '1rem', color: '#fbbf24', fill: '#fbbf24' }} />
                </motion.div>

                <motion.div
                  style={{
                    color: feature.iconColor.includes('green') ? '#059669'
                      : feature.iconColor.includes('blue') ? '#3b82f6'
                      : feature.iconColor.includes('orange') ? '#f97316'
                      : '#eab308',
                    marginBottom: '1.5rem',
                    position: 'relative',
                    display: 'inline-block'
                  }}
                  animate={{
                    scale: [1, 1.15, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  whileHover={{ 
                    scale: 1.4, 
                    rotate: 360,
                    transition: { duration: 0.5 }
                  }}
                >
                  <motion.div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: feature.color.includes('green')
                        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                        : feature.color.includes('blue')
                        ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                        : feature.color.includes('orange')
                        ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
                        : 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
                      borderRadius: '50%',
                      filter: 'blur(20px)',
                      opacity: 0.4
                    }}
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <feature.icon style={{ width: '3rem', height: '3rem', position: 'relative', zIndex: 10 }} />
                </motion.div>

                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: '#1f2937',
                  marginBottom: '0.75rem',
                  position: 'relative',
                  zIndex: 10
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  color: '#6b7280',
                  lineHeight: 1.6,
                  position: 'relative',
                  zIndex: 10
                }}>
                  {feature.description}
                </p>

                {/* Gradient Border on Hover */}
                <motion.div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: feature.color.includes('green')
                      ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                      : feature.color.includes('blue')
                      ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                      : feature.color.includes('orange')
                      ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
                      : 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
                    opacity: 0,
                    borderRadius: '1rem',
                    pointerEvents: 'none'
                  }}
                  whileHover={{ opacity: 0.2 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      {/* Registration Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
              initial={{ scale: 0.5, rotateX: 90, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.5, rotateX: -90, opacity: 0 }}
              transition={{ type: "spring", damping: 15 }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500"
                animate={{ x: [-500, 500] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              <div className="text-center mb-6">
                <motion.div
                  className="inline-block bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-2xl mb-4"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sprout className="w-8 h-8 text-white" />
                </motion.div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  {t('modal.title')}
                </h2>
                <p className="text-gray-600 mt-2">{t('modal.subtitle')}</p>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600 text-center mb-6">
                  Choose how you want to get started with AgroGuide
                </p>

                <motion.button
                  onClick={() => {
                    setShowModal(false);
                    navigate('/register');
                  }}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ x: [-300, 300] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="relative z-10">📝 {t('modal.createAccount')}</span>
                </motion.button>

                <motion.button
                  onClick={() => {
                    setShowModal(false);
                    navigate('/login');
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ x: [-300, 300] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  />
                  <span className="relative z-10">🔐 Sign In to Existing Account</span>
                </motion.button>

                <div className="text-center mt-4">
                  <p className="text-sm text-gray-500">
                    New users can register with their role (Farmer, Land Owner, Machine Owner, or Seller)
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chatbot Button */}
      <AnimatePresence>
        {!showChatbot && (
          <motion.button
            onClick={() => setShowChatbot(true)}
            style={{
              position: 'fixed',
              bottom: '2rem',
              right: '2rem',
              zIndex: 100,
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            whileHover={{ 
              scale: 1.1, 
              boxShadow: '0 12px 32px rgba(16, 185, 129, 0.6)',
              rotate: 360 
            }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MessageCircle size={28} />
            </motion.div>
            <motion.div
              style={{
                position: 'absolute',
                top: '0',
                right: '0',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#ef4444',
                border: '2px solid white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                fontWeight: 'bold'
              }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              !
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chatbot Window */}
      <AnimatePresence>
        {showChatbot && (
          <motion.div
            style={{
              position: 'fixed',
              bottom: '2rem',
              right: '2rem',
              zIndex: 100,
              width: '380px',
              height: '550px',
              borderRadius: '1rem',
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.5)'
            }}
            initial={{ scale: 0, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 100 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            {/* Chatbot Header */}
            <motion.div
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                padding: '1.25rem',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <motion.div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Bot size={24} />
                </motion.div>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>AgroGuide Bot</div>
                  <motion.div 
                    style={{ fontSize: '0.75rem', opacity: 0.9 }}
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Online • Always here to help
                  </motion.div>
                </div>
              </div>
              <motion.button
                onClick={() => setShowChatbot(false)}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}
                whileHover={{ background: 'rgba(255, 255, 255, 0.3)', rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} />
              </motion.button>
            </motion.div>

            {/* Messages Container */}
            <div
              style={{
                flex: 1,
                padding: '1rem',
                overflowY: 'auto',
                background: 'linear-gradient(to bottom, #f9fafb, #ffffff)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}
            >
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  style={{
                    display: 'flex',
                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start'
                  }}
                >
                  <motion.div
                    style={{
                      maxWidth: '75%',
                      padding: '0.75rem 1rem',
                      borderRadius: message.sender === 'user' ? '1rem 1rem 0 1rem' : '1rem 1rem 1rem 0',
                      background: message.sender === 'user' 
                        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                        : 'rgba(243, 244, 246, 1)',
                      color: message.sender === 'user' ? 'white' : '#1f2937',
                      boxShadow: message.sender === 'user' 
                        ? '0 4px 12px rgba(16, 185, 129, 0.3)'
                        : '0 2px 8px rgba(0, 0, 0, 0.05)',
                      fontSize: '0.9rem',
                      lineHeight: '1.5',
                      whiteSpace: 'pre-wrap',
                      wordWrap: 'break-word'
                    }}
                    whileHover={{ scale: 1.02 }}
                  >
                    {message.text}
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <motion.form
              onSubmit={handleSendMessage}
              style={{
                padding: '1rem',
                background: 'white',
                borderTop: '1px solid #e5e7eb',
                display: 'flex',
                gap: '0.5rem',
                boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.05)'
              }}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message..."
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: '2px solid #e5e7eb',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#10b981'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <motion.button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  border: 'none',
                  borderRadius: '0.5rem',
                  width: '48px',
                  height: '48px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 6px 16px rgba(16, 185, 129, 0.4)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={20} />
              </motion.button>
            </motion.form>

            {/* Quick Actions */}
            <motion.div
              style={{
                padding: '0.75rem 1rem',
                background: '#f9fafb',
                borderTop: '1px solid #e5e7eb',
                display: 'flex',
                gap: '0.5rem',
                flexWrap: 'wrap',
                fontSize: '0.75rem'
              }}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {['Crop Guide', 'AI Disease Diagnosis', 'Marketplace', 'Machinery Rental', 'Dashboard Features', 'Pricing'].map((action, index) => (
                <motion.button
                  key={action}
                  onClick={() => {
                    setInputMessage(action);
                    handleSendMessage({ preventDefault: () => {} });
                  }}
                  style={{
                    padding: '0.4rem 0.75rem',
                    borderRadius: '1rem',
                    border: '1px solid #10b981',
                    background: 'white',
                    color: '#059669',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                    fontWeight: '500'
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ 
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    color: 'white',
                    scale: 1.05
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {action}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Homepage;
