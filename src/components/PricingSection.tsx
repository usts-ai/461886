import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaTimes, FaBolt } from 'react-icons/fa';

interface PlanFeature {
  id: number;
  text: string;
  included: boolean | { starter: boolean; pro: boolean; premium: boolean };
}

const PricingSection: React.FC = () => {
  const [annualBilling, setAnnualBilling] = useState(true);
  
  const features: PlanFeature[] = [
    { 
      id: 1, 
      text: "Pronostics quotidiens",
      included: { starter: true, pro: true, premium: true }
    },
    { 
      id: 2, 
      text: "Analyses statistiques de base",
      included: { starter: true, pro: true, premium: true } 
    },
    { 
      id: 3, 
      text: "Pronostics Grand Chelem uniquement",
      included: { starter: true, pro: false, premium: false }
    },
    { 
      id: 4, 
      text: "Analyses statistiques avancées",
      included: { starter: false, pro: true, premium: true } 
    },
    { 
      id: 5, 
      text: "Alertes pronostics en temps réel",
      included: { starter: false, pro: true, premium: true } 
    },
    { 
      id: 6, 
      text: "Pronostics tous tournois ATP/WTA",
      included: { starter: false, pro: true, premium: true } 
    },
    { 
      id: 7, 
      text: "Pronostics spéciaux à haute valeur",
      included: { starter: false, pro: false, premium: true } 
    },
    { 
      id: 8, 
      text: "Support VIP personnalisé",
      included: { starter: false, pro: false, premium: true } 
    },
    { 
      id: 9, 
      text: "Analyse vidéo hebdomadaire",
      included: { starter: false, pro: false, premium: true } 
    },
  ];
  
  const plans = [
    {
      id: "starter",
      name: "Starter",
      description: "Parfait pour les débutants et les parieurs occasionnels",
      monthlyPrice: 9.99,
      annualPrice: 99.99,
      color: "#40E0D0",
      popular: false
    },
    {
      id: "pro",
      name: "Pro",
      description: "Notre meilleure offre pour les parieurs réguliers",
      monthlyPrice: 19.99,
      annualPrice: 199.99,
      color: "#007BFF",
      popular: true
    },
    {
      id: "premium",
      name: "Premium",
      description: "Pour les parieurs professionnels et experts",
      monthlyPrice: 39.99,
      annualPrice: 399.99,
      color: "#7B1FA2",
      popular: false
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

  const getFeatureStatus = (feature: PlanFeature, planId: string) => {
    if (typeof feature.included === 'boolean') {
      return feature.included;
    }
    return feature.included[planId as keyof typeof feature.included];
  };
  
  const calculateSavings = (monthlyPrice: number, annualPrice: number) => {
    const monthlyCost = monthlyPrice * 12;
    const savings = ((monthlyCost - annualPrice) / monthlyCost * 100).toFixed(0);
    return savings;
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
          Nos formules d'abonnement
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          Choisissez la formule qui correspond le mieux à vos besoins et commencez à transformer 
          votre approche des paris sportifs.
        </p>
        
        <div className="inline-flex items-center bg-gray-800/50 p-1 rounded-full mx-auto">
          <button
            className={`px-6 py-2 rounded-full text-sm transition-all ${
              !annualBilling ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white' : 'text-gray-300'
            }`}
            onClick={() => setAnnualBilling(false)}
          >
            Mensuel
          </button>
          <button
            className={`px-6 py-2 rounded-full text-sm transition-all flex items-center ${
              annualBilling ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white' : 'text-gray-300'
            }`}
            onClick={() => setAnnualBilling(true)}
          >
            <span>Annuel</span>
            <span className="ml-2 text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full">-20%</span>
          </button>
        </div>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {plans.map((plan) => (
          <motion.div
            key={plan.id}
            variants={itemVariants}
            className={`bg-gradient-to-br from-gray-900 to-[#0F172A] rounded-2xl p-6 border ${
              plan.popular 
                ? `border-${plan.color} shadow-lg shadow-${plan.color}/10` 
                : 'border-gray-800'
            } h-full flex flex-col relative overflow-hidden`}
            whileHover={{ 
              y: -5,
              boxShadow: `0 10px 25px -5px ${plan.color}40`
            }}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0">
                <div 
                  className="text-xs font-bold px-3 py-1.5 transform rotate-45 translate-x-8 translate-y-3"
                  style={{ backgroundColor: plan.color }}
                >
                  POPULAIRE
                </div>
              </div>
            )}
            
            <div 
              className="p-2 w-16 h-16 rounded-full mb-6 flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${plan.color}40, ${plan.color}10)`,
                border: `2px solid ${plan.color}70` 
              }}
            >
              <span className="text-2xl font-bold" style={{ color: plan.color }}>
                {plan.name.substring(0, 1)}
              </span>
            </div>
            
            <h3 className="text-2xl font-bold mb-2">
              {plan.name}
            </h3>
            
            <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
            
            <div className="mb-6">
              <div className="flex items-end">
                <span className="text-3xl md:text-4xl font-bold">
                  {annualBilling 
                    ? `${(plan.annualPrice / 12).toFixed(2)}€` 
                    : `${plan.monthlyPrice.toFixed(2)}€`
                  }
                </span>
                <span className="text-gray-400 ml-2 pb-1">/mois</span>
              </div>
              
              {annualBilling && (
                <div className="mt-1 flex items-center">
                  <span className="text-sm text-gray-500 line-through mr-2">
                    {plan.monthlyPrice.toFixed(2)}€/mois
                  </span>
                  <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full flex items-center">
                    <FaBolt className="mr-1" size={10} />
                    Économisez {calculateSavings(plan.monthlyPrice, plan.annualPrice)}%
                  </span>
                </div>
              )}
            </div>
            
            <motion.button
              className="w-full py-3 rounded-lg font-medium mb-8"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              style={{ 
                background: `linear-gradient(90deg, ${plan.color}, ${plan.color}99)`,
                color: '#ffffff'
              }}
            >
              Choisir {plan.name}
            </motion.button>
            
            <div className="flex-1">
              <h4 className="font-medium text-gray-300 mb-3">Ce qui est inclus :</h4>
              <ul className="space-y-2">
                {features.map((feature) => {
                  const included = getFeatureStatus(feature, plan.id);
                  return (
                    <li 
                      key={feature.id}
                      className={`flex items-center text-sm ${
                        included ? 'text-gray-300' : 'text-gray-500'
                      }`}
                    >
                      {included ? (
                        <FaCheck className="mr-2 text-green-400 flex-shrink-0" />
                      ) : (
                        <FaTimes className="mr-2 text-gray-600 flex-shrink-0" />
                      )}
                      <span>{feature.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        className="mt-16 bg-gradient-to-br from-gray-900 to-[#1a2940] rounded-2xl p-8 border border-gray-800 relative overflow-hidden text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#007BFF]/10 blur-2xl"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-[#40E0D0]/10 blur-2xl"></div>
        
        <h3 className="text-xl md:text-2xl font-bold mb-3 relative z-10">Vous avez des questions ?</h3>
        <p className="text-gray-400 max-w-xl mx-auto mb-6 relative z-10">
          Notre équipe est disponible pour vous aider à choisir la formule adaptée à vos besoins et répondre à toutes vos questions.
        </p>
        <motion.button
          className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 rounded-lg font-medium text-lg hover:bg-white/20 relative z-10"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          Contactez-nous
        </motion.button>
      </motion.div>
    </div>
  );
};

export default PricingSection;
