import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaChartLine, FaUser, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const headerVariants = {
    initial: {
      backgroundColor: 'rgba(15, 23, 42, 0)',
      boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
    },
    scrolled: {
      backgroundColor: 'rgba(15, 23, 42, 0.95)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
    },
  };

  const menuItems = [
    { id: 1, text: 'Accueil', icon: null },
    { id: 2, text: 'Pronostics', icon: FaTrophy },
    { id: 3, text: 'Statistiques', icon: FaChartLine },
    { id: 4, text: 'Abonnements', icon: null },
  ];

  return (
    <motion.header
      className="fixed w-full z-50 transition-all duration-300"
      initial="initial"
      animate={isScrolled ? 'scrolled' : 'initial'}
      variants={headerVariants}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="mr-2"
              >
                <FaTrophy className="text-[#40E0D0] text-2xl" />
              </motion.div>
              <span className="font-bold text-2xl bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-transparent bg-clip-text">
                TennisProno<span className="text-[#7B1FA2]">AI</span>
              </span>
            </div>
          </motion.div>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <motion.a
                key={item.id}
                href="#"
                className="text-gray-300 hover:text-white flex items-center group relative"
                whileHover={{ scale: 1.05 }}
              >
                {item.icon && <item.icon className="mr-1 text-sm" />}
                {item.text}
                <motion.div 
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#40E0D0] to-[#007BFF] group-hover:w-full"
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-6 py-2 rounded-full flex items-center"
            >
              <FaUser className="mr-2" />
              Connexion
            </motion.button>
          </div>

          {/* Menu Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-white focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <FaTimes className="text-2xl" />
              ) : (
                <FaBars className="text-2xl" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-[#0F172A] md:hidden"
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href="#"
                  className="text-gray-300 hover:text-white flex items-center py-2 border-b border-gray-800"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.icon && <item.icon className="mr-2" />}
                  {item.text}
                </a>
              ))}
              <button
                className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-6 py-3 rounded-full flex items-center justify-center mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaUser className="mr-2" />
                Connexion
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
