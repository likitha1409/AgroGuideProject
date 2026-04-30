import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Target, Eye, Award, Lightbulb, Leaf, Users, Star } from 'lucide-react';

const AboutUs = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Lightbulb,
      title: t('about.innovation'),
      description: t('about.innovation.desc'),
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
    },
    {
      icon: Leaf,
      title: t('about.sustainability'),
      description: t('about.sustainability.desc'),
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    },
    {
      icon: Users,
      title: t('about.community'),
      description: t('about.community.desc'),
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    },
    {
      icon: Award,
      title: t('about.excellence'),
      description: t('about.excellence.desc'),
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
    }
  ];

  const teamMembers = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "https://ui-avatars.com/api/?name=Rajesh+Kumar&size=200&background=10b981&color=fff",
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    },
    {
      name: "Priya Sharma",
      role: "CTO",
      image: "https://ui-avatars.com/api/?name=Priya+Sharma&size=200&background=3b82f6&color=fff",
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    },
    {
      name: "Arun Reddy",
      role: "Head of AI",
      image: "https://ui-avatars.com/api/?name=Arun+Reddy&size=200&background=8b5cf6&color=fff",
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
    },
    {
      name: "Lakshmi Iyer",
      role: "Community Manager",
      image: "https://ui-avatars.com/api/?name=Lakshmi+Iyer&size=200&background=ec4899&color=fff",
      gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f0fdf4 0%, #eff6ff 100%)', position: 'relative', overflow: 'hidden' }}>
      {/* Animated Background Orbs */}
      <motion.div
        style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity }}
      />
      <motion.div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 18, repeat: Infinity }}
      />

      {/* Main Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        {/* Hero Section */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '5rem' }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            style={{
              fontSize: '3.5rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              background: 'linear-gradient(90deg, #059669 0%, #3b82f6 50%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('about.title')}
          </motion.h1>
          <motion.p
            style={{
              fontSize: '1.5rem',
              color: '#6b7280',
              maxWidth: '800px',
              margin: '0 auto'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {t('about.subtitle')}
          </motion.p>
        </motion.div>

        {/* Mission & Vision */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '5rem' }}>
          <motion.div
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '1.5rem',
              padding: '3rem',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              position: 'relative',
              overflow: 'hidden'
            }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.03, y: -10 }}
          >
            <motion.div
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                padding: '1rem',
                borderRadius: '1rem',
                display: 'inline-block',
                marginBottom: '1.5rem'
              }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Target style={{ width: '2.5rem', height: '2.5rem', color: 'white' }} />
            </motion.div>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#059669', marginBottom: '1rem' }}>
              {t('about.mission.title')}
            </h3>
            <p style={{ color: '#4b5563', fontSize: '1.125rem', lineHeight: 1.7 }}>
              {t('about.mission.desc')}
            </p>
          </motion.div>

          <motion.div
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '1.5rem',
              padding: '3rem',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              position: 'relative',
              overflow: 'hidden'
            }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.03, y: -10 }}
          >
            <motion.div
              style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                padding: '1rem',
                borderRadius: '1rem',
                display: 'inline-block',
                marginBottom: '1.5rem'
              }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Eye style={{ width: '2.5rem', height: '2.5rem', color: 'white' }} />
            </motion.div>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6', marginBottom: '1rem' }}>
              {t('about.vision.title')}
            </h3>
            <p style={{ color: '#4b5563', fontSize: '1.125rem', lineHeight: 1.7 }}>
              {t('about.vision.desc')}
            </p>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          style={{ marginBottom: '5rem' }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '3rem',
            background: 'linear-gradient(90deg, #059669 0%, #3b82f6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {t('about.values.title')}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                style={{
                  background: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '1rem',
                  padding: '2rem',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <motion.div
                  style={{
                    background: value.gradient,
                    padding: '1rem',
                    borderRadius: '0.75rem',
                    display: 'inline-block',
                    marginBottom: '1rem'
                  }}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                >
                  <value.icon style={{ width: '2rem', height: '2rem', color: 'white' }} />
                </motion.div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>
                  {value.title}
                </h4>
                <p style={{ color: '#6b7280', lineHeight: 1.6 }}>
                  {value.description}
                </p>
                <motion.div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: value.gradient,
                    opacity: 0,
                    borderRadius: '1rem'
                  }}
                  whileHover={{ opacity: 0.1 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              marginBottom: '0.5rem',
              background: 'linear-gradient(90deg, #059669 0%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {t('about.team.title')}
            </h2>
            <p style={{ fontSize: '1.125rem', color: '#6b7280' }}>
              {t('about.team.subtitle')}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '1.5rem',
                  padding: '2rem',
                  boxShadow: '0 15px 40px rgba(0, 0, 0, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.8 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <motion.div
                  style={{
                    position: 'relative',
                    width: '150px',
                    height: '150px',
                    margin: '0 auto 1.5rem'
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  <motion.div
                    style={{
                      position: 'absolute',
                      inset: -5,
                      background: member.gradient,
                      borderRadius: '50%',
                      filter: 'blur(15px)',
                      opacity: 0.6
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      border: '4px solid white',
                      position: 'relative',
                      zIndex: 10
                    }}
                  />
                  <motion.div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      background: member.gradient,
                      padding: '0.5rem',
                      borderRadius: '50%',
                      border: '3px solid white',
                      zIndex: 20
                    }}
                    whileHover={{ scale: 1.3 }}
                  >
                    <Star style={{ width: '1.25rem', height: '1.25rem', color: 'white', fill: 'white' }} />
                  </motion.div>
                </motion.div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>
                  {member.name}
                </h4>
                <p style={{
                  fontSize: '1rem',
                  background: member.gradient,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontWeight: '600'
                }}>
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;
