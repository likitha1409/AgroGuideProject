import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { Sprout, Languages } from 'lucide-react';

const Navigation = () => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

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

  const navLinks = [
    { key: 'nav.home', label: t('nav.home'), href: '/' },
    { key: 'nav.about', label: t('nav.about'), href: '/about' },
    { key: 'nav.contact', label: t('nav.contact'), href: '/contact' }
  ];

  return (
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
          <Link to="/" style={{ textDecoration: 'none' }}>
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
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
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
                AgriConnect
              </span>
            </motion.div>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {navLinks.map((item, index) => (
              <Link
                key={item.key}
                to={item.href}
                style={{ textDecoration: 'none' }}
              >
                <motion.div
                  style={{
                    color: location.pathname === item.href ? '#059669' : '#374151',
                    fontWeight: '600',
                    fontSize: '1rem',
                    position: 'relative',
                    borderBottom: location.pathname === item.href ? '2px solid #059669' : 'none',
                    paddingBottom: '0.25rem'
                  }}
                  whileHover={{ scale: 1.1, y: -2, color: '#059669' }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.label}
                </motion.div>
              </Link>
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

            <Link to="/register" style={{ textDecoration: 'none' }}>
              <motion.button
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
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
