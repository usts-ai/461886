import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Prédictions Tennis IA",
      subtitle: "Des pronostics d'une précision inégalée",
      image: "https://images.unsplash.com/photo-1622279457486-28f93deb45d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
      title: "Analyses Avancées",
      subtitle: "Basées sur des données sportives en temps réel",
      image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
    },
    {
      title: "Tennis Professionnel",
      subtitle: "Dominez les paris sportifs avec nos algorithmes",
      image: "https://images.unsplash.com/photo-1608547915258-9e560b6a7c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [slides.length]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="relative h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Background slider */}
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: index === currentSlide ? 0.6 : 0,
            scale: index === currentSlide ? 1 : 1.1
          }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: -1 }}
        >
          <div className="absolute inset-0 bg-black opacity-60" />
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      ))}
      
      {/* Foreground content */}
      <motion.div
        className="container mx-auto px-4 z-10 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="relative inline-block mb-6"
          variants={itemVariants}
        >
          <span className="px-4 py-1 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-sm font-semibold text-white rounded-full">
            Propulsé par l'IA
          </span>
        </motion.div>
        
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-[#40E0D0] to-white text-transparent bg-clip-text"
          variants={itemVariants}
        >
          {slides[currentSlide].title}
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto"
          variants={itemVariants}
        >
          {slides[currentSlide].subtitle}
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row justify-center gap-4"
          variants={itemVariants}
        >
          <motion.button
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-4 rounded-full font-medium text-lg hover:shadow-lg hover:shadow-[#40E0D0]/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Découvrir nos pronostics
          </motion.button>
          <motion.button
            className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-white/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Comment ça marche ?
          </motion.button>
        </motion.div>

        <motion.div 
          className="absolute bottom-12 left-0 right-0 flex justify-center space-x-2"
          variants={itemVariants}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full ${
                index === currentSlide ? 'bg-[#40E0D0]' : 'bg-white/30'
              }`}
            />
          ))}
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
      >
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <motion.div 
            className="w-1 h-2 bg-white rounded-full"
            animate={{ 
              y: [0, 8, 0],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
