import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube,
  FaTrophy,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: "Pronostics",
      links: [
        { text: "Tennis ATP", url: "#" },
        { text: "Tennis WTA", url: "#" },
        { text: "Grand Chelem", url: "#" },
        { text: "Tournois ATP 1000", url: "#" },
        { text: "Tournois ITF", url: "#" }
      ]
    },
    {
      title: "Services",
      links: [
        { text: "Abonnements", url: "#" },
        { text: "Analyse IA", url: "#" },
        { text: "Statistiques", url: "#" },
        { text: "API de données", url: "#" },
        { text: "Formation", url: "#" }
      ]
    },
    {
      title: "À propos",
      links: [
        { text: "Notre équipe", url: "#" },
        { text: "Technologie", url: "#" },
        { text: "Témoignages", url: "#" },
        { text: "Blog", url: "#" },
        { text: "Carrières", url: "#" }
      ]
    },
    {
      title: "Support",
      links: [
        { text: "Centre d'aide", url: "#" },
        { text: "Contact", url: "#" },
        { text: "FAQ", url: "#" },
        { text: "Termes & Conditions", url: "#" },
        { text: "Confidentialité", url: "#" }
      ]
    }
  ];
  
  const socialLinks = [
    { icon: FaFacebookF, url: "#", color: "#1877F2", label: "Facebook" },
    { icon: FaTwitter, url: "#", color: "#1DA1F2", label: "Twitter" },
    { icon: FaInstagram, url: "#", color: "#E4405F", label: "Instagram" },
    { icon: FaLinkedinIn, url: "#", color: "#0A66C2", label: "LinkedIn" },
    { icon: FaYoutube, url: "#", color: "#FF0000", label: "YouTube" }
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <footer className="bg-[#0F172A] pt-20 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 pb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="lg:col-span-2"
            variants={itemVariants}
          >
            <div className="flex items-center mb-6">
              <FaTrophy className="text-[#40E0D0] text-2xl mr-2" />
              <span className="font-bold text-2xl bg-gradient-to-r from-[#40E0D0] to-[#007BFF] text-transparent bg-clip-text">
                TennisProno<span className="text-[#7B1FA2]">AI</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Plateforme leader de pronostics sportifs pour le tennis, propulsée par l'intelligence artificielle et l'analyse de données en temps réel.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <FaEnvelope className="text-[#40E0D0] mr-3" />
                <span className="text-gray-300">contact@tennispronoai.fr</span>
              </div>
              <div className="flex items-center">
                <FaPhoneAlt className="text-[#40E0D0] mr-3" />
                <span className="text-gray-300">+33 (0)1 23 45 67 89</span>
              </div>
              <div className="flex items-start">
                <FaMapMarkerAlt className="text-[#40E0D0] mr-3 mt-1" />
                <span className="text-gray-300">
                  12 Avenue de l'Innovation<br />
                  75008 Paris, France
                </span>
              </div>
            </div>
          </motion.div>
          
          {footerLinks.map((section, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
            >
              <h3 className="text-white font-semibold mb-6">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.url}
                      className="text-gray-400 hover:text-[#40E0D0] transition-colors duration-300 relative group flex items-center"
                    >
                      <span className="absolute -left-3 top-1/2 transform -translate-y-1/2 w-0 h-0 bg-[#40E0D0] rounded-full group-hover:w-1 group-hover:h-1 transition-all duration-300"></span>
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center py-8 border-t border-gray-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 md:mb-0">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} TennisPronoAI. Tous droits réservés.
            </p>
          </div>
          
          <div className="flex space-x-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors duration-300"
                whileHover={{ 
                  scale: 1.1,
                  backgroundColor: social.color
                }}
              >
                <social.icon className="text-gray-300" />
              </motion.a>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          className="py-6 text-center text-gray-500 text-xs"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>
            Avertissement : Les paris sportifs comportent des risques. Jouez de façon responsable. Ce site est destiné à un public majeur (+18 ans).
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
