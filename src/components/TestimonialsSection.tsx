import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

interface Testimonial {
  id: number;
  name: string;
  avatar: string;
  role: string;
  content: string;
  rating: number;
  date: string;
}

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Thomas Dubois",
      avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      role: "Parieur régulier depuis 3 ans",
      content: "Les pronostics de TennisPronoAI ont transformé ma façon de parier. La précision des analyses et les informations détaillées sur chaque joueur m'ont permis d'augmenter significativement mes gains. Un outil indispensable pour tout parieur sérieux.",
      rating: 5,
      date: "14/05/2025"
    },
    {
      id: 2,
      name: "Sophie Lefevre",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      role: "Passionnée de tennis",
      content: "En tant que grande fan de tennis, j'apprécie particulièrement la profondeur des analyses proposées. Au-delà des simples pronostics, c'est une véritable mine d'informations pour comprendre les dynamiques des matchs et des tournois.",
      rating: 4,
      date: "02/06/2025"
    },
    {
      id: 3,
      name: "Laurent Martin",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      role: "Utilisateur premium depuis 6 mois",
      content: "L'abonnement premium vaut chaque centime. Les alertes en temps réel et l'accès aux analyses avancées m'ont permis de repérer des opportunités que j'aurais manquées autrement. Mon ROI a augmenté de 28% depuis que j'utilise le service.",
      rating: 5,
      date: "19/07/2025"
    }
  ];

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 8000);
    
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const testimonialVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.5,
        ease: "easeIn"
      }
    })
  };
  
  return (
    <div className="py-12">
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#40E0D0] via-white to-[#007BFF] text-transparent bg-clip-text">
          Ce qu'en disent nos utilisateurs
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Découvrez les témoignages de nos abonnés qui ont transformé leur approche des paris sportifs 
          grâce à nos analyses IA.
        </p>
      </motion.div>

      <div className="relative max-w-4xl mx-auto px-4">
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-4 z-10 hidden md:block">
          <motion.button
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full bg-gray-800/70 flex items-center justify-center text-white hover:bg-gray-700/70"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaArrowLeft />
          </motion.button>
        </div>
        
        <div className="h-[400px] md:h-[350px] relative overflow-hidden">
          <motion.div 
            key={activeIndex}
            custom={direction}
            variants={testimonialVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
          >
            <div className="bg-gradient-to-br from-gray-900 to-[#1a2940] rounded-2xl p-8 border border-gray-800 h-full">
              <div className="flex flex-col h-full">
                <div className="mb-6 relative">
                  <FaQuoteLeft className="text-[#40E0D0]/20 text-4xl absolute -top-2 -left-2" />
                  <p className="text-lg text-gray-300 relative z-10 italic">
                    "{testimonials[activeIndex].content}"
                  </p>
                </div>
                
                <div className="mt-auto">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                        <img 
                          src={testimonials[activeIndex].avatar} 
                          alt={testimonials[activeIndex].name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">{testimonials[activeIndex].name}</h4>
                        <p className="text-sm text-gray-400">{testimonials[activeIndex].role}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end">
                      <div className="flex items-center mb-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={i < testimonials[activeIndex].rating ? "text-yellow-400" : "text-gray-600"}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">{testimonials[activeIndex].date}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-4 z-10 hidden md:block">
          <motion.button
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full bg-gray-800/70 flex items-center justify-center text-white hover:bg-gray-700/70"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaArrowRight />
          </motion.button>
        </div>
        
        {/* Mobile controls */}
        <div className="flex justify-center mt-6 md:hidden space-x-4">
          <motion.button
            onClick={prevTestimonial}
            className="w-10 h-10 rounded-full bg-gray-800/70 flex items-center justify-center text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaArrowLeft />
          </motion.button>
          <motion.button
            onClick={nextTestimonial}
            className="w-10 h-10 rounded-full bg-gray-800/70 flex items-center justify-center text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaArrowRight />
          </motion.button>
        </div>
      </div>
      
      <div className="flex justify-center mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > activeIndex ? 1 : -1);
              setActiveIndex(index);
            }}
            className={`w-2 h-2 rounded-full mx-1 transition-all ${
              index === activeIndex ? 'bg-[#40E0D0] w-6' : 'bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;
