import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { FaTrophy, FaChartLine, FaUsers, FaCalendarCheck } from 'react-icons/fa';

interface Stat {
  id: number;
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  color: string;
}

const StatsSection: React.FC = () => {
  const stats: Stat[] = [
    {
      id: 1,
      icon: FaTrophy,
      value: 78,
      suffix: '%',
      label: "Taux de réussite",
      color: "#40E0D0"
    },
    {
      id: 2,
      icon: FaChartLine,
      value: 53,
      suffix: '%',
      label: "ROI moyen",
      color: "#007BFF"
    },
    {
      id: 3,
      icon: FaUsers,
      value: 12,
      suffix: 'K+',
      label: "Utilisateurs actifs",
      color: "#7B1FA2"
    },
    {
      id: 4,
      icon: FaCalendarCheck,
      value: 5000,
      suffix: '+',
      label: "Pronostics / mois",
      color: "#FF6F00"
    }
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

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
    <motion.div 
      ref={ref}
      className="py-12"
      variants={containerVariants}
      initial="hidden"
      animate={controls}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <motion.div
            key={stat.id}
            className="bg-gradient-to-br from-gray-900 to-[#0F172A] rounded-xl p-6 border border-gray-800 transform transition-all duration-300 hover:shadow-lg"
            variants={itemVariants}
            whileHover={{ 
              y: -5, 
              boxShadow: `0 10px 25px -5px ${stat.color}30` 
            }}
          >
            <div className="flex items-center mb-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ 
                  background: `linear-gradient(135deg, ${stat.color}40, ${stat.color}10)`,
                  border: `1px solid ${stat.color}40` 
                }}
              >
                <stat.icon className="text-xl" style={{ color: stat.color }} />
              </div>
            </div>
            
            <div className="relative">
              <motion.h3 
                className="text-3xl md:text-4xl font-bold mb-2 flex items-end"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ 
                  duration: 1,
                  delay: 0.4 + stat.id * 0.1
                }}
              >
                <CountUp 
                  from={0} 
                  to={stat.value} 
                  duration={2.5} 
                  isInView={isInView}
                />
                <span className="text-[#40E0D0]">{stat.suffix}</span>
              </motion.h3>
              <p className="text-gray-400">{stat.label}</p>
              
              <motion.div 
                className="absolute -bottom-4 left-0 h-1 rounded-full"
                style={{ backgroundColor: stat.color }}
                initial={{ width: 0 }}
                animate={isInView ? { width: "70%" } : { width: 0 }}
                transition={{ duration: 1.5, delay: 0.6 + stat.id * 0.1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

interface CountUpProps {
  from: number;
  to: number;
  duration: number;
  isInView: boolean;
}

const CountUp: React.FC<CountUpProps> = ({ from, to, duration, isInView }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    if (!isInView) return;
    
    let start: number | null = null;
    const end = to;
    const startValue = from;
    const totalDuration = duration * 1000;
    
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / totalDuration, 1);
      const current = Math.floor(progress * (end - startValue) + startValue);
      
      if (nodeRef.current) {
        nodeRef.current.innerText = `${current}`;
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [from, to, duration, isInView]);
  
  return <span ref={nodeRef}>{from}</span>;
};

export default StatsSection;
