import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaChartBar, FaMobileAlt, FaTrophy, FaDatabase, FaBell } from 'react-icons/fa';

interface Feature {
  id: number;
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

const FeaturesSection: React.FC = () => {
  const features: Feature[] = [
    {
      id: 1,
      icon: FaRobot,
      title: "Intelligence Artificielle",
      description: "Algorithmes avancés qui analysent des milliers de variables pour des prédictions précises.",
      color: "#007BFF"
    },
    {
      id: 2,
      icon: FaChartBar,
      title: "Statistiques Détaillées",
      description: "Analyses approfondies de chaque joueur, surface et tournoi pour une compréhension complète.",
      color: "#40E0D0"
    },
    {
      id: 3,
      icon: FaMobileAlt,
      title: "Accès Mobile",
      description: "Consultez nos pronostics n'importe où, n'importe quand via notre application optimisée.",
      color: "#7B1FA2"
    },
    {
      id: 4,
      icon: FaTrophy,
      title: "Tournois Internationaux",
      description: "Couverture de tous les grands tournois et circuits ATP, WTA et ITF.",
      color: "#FF6F00"
    },
    {
      id: 5,
      icon: FaDatabase,
      title: "Données en Temps Réel",
      description: "Informations mises à jour en continu pour des pronostics toujours pertinents.",
      color: "#4CAF50"
    },
    {
      id: 6,
      icon: FaBell,
      title: "Alertes Personnalisées",
      description: "Notifications pour vos matchs favoris et opportunités de paris à forte valeur.",
      color: "#E60023"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <div className="py-12">
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#40E0D0] via-white to-[#007BFF] text-transparent bg-clip-text">
          Fonctionnalités Avancées
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Notre plateforme utilise les dernières technologies pour vous fournir les analyses 
          les plus précises et les pronostics les plus fiables du marché.
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {features.map((feature) => (
          <motion.div
            key={feature.id}
            variants={itemVariants}
            whileHover={{ 
              y: -5, 
              boxShadow: `0 10px 25px -5px ${feature.color}30` 
            }}
            className="bg-gradient-to-br from-gray-900 to-[#0F172A] rounded-xl p-6 border border-gray-800 h-full"
          >
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
              style={{ 
                background: `linear-gradient(135deg, ${feature.color}40, ${feature.color}10)`,
                border: `1px solid ${feature.color}40` 
              }}
            >
              <feature.icon className="text-xl" style={{ color: feature.color }} />
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400">{feature.description}</p>
            
            <motion.div 
              className="mt-6 w-full h-1 rounded-full overflow-hidden"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
            >
              <div 
                className="h-full w-full rounded-full" 
                style={{ background: `linear-gradient(90deg, ${feature.color}80, ${feature.color}30)` }}
              ></div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        className="mt-16 bg-gradient-to-br from-gray-900 to-[#1a2940] rounded-2xl p-8 border border-[#007BFF]/20 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Background decorative elements */}
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#007BFF]/10 blur-2xl"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-[#40E0D0]/10 blur-2xl"></div>
        
        <div className="flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="mb-6 md:mb-0 md:mr-8">
            <h3 className="text-2xl font-bold mb-3">Prêt à dominer les paris tennistiques ?</h3>
            <p className="text-gray-400 max-w-xl">
              Rejoignez des milliers de parieurs qui utilisent nos analyses IA pour maximiser leurs gains.
            </p>
          </div>
          <motion.button
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-4 rounded-full font-medium text-lg hover:shadow-lg hover:shadow-[#40E0D0]/20 whitespace-nowrap"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Essayer gratuitement
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default FeaturesSection;
