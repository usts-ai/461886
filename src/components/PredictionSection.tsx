import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheckCircle, FaChartLine, FaCalendarAlt } from 'react-icons/fa';

interface Prediction {
  id: number;
  event: string;
  players: {
    player1: string;
    player2: string;
    player1Img: string;
    player2Img: string;
    player1Rank: number;
    player2Rank: number;
  };
  date: string;
  tournament: string;
  surface: string;
  prediction: {
    winner: 'player1' | 'player2';
    confidence: number;
    odds: number;
  };
  stats: {
    player1: {
      winRate: number;
      recentForm: string;
      surfaceWinRate: number;
    };
    player2: {
      winRate: number;
      recentForm: string;
      surfaceWinRate: number;
    };
  };
}

const PredictionSection: React.FC = () => {
  const [selectedPrediction, setSelectedPrediction] = useState<number>(0);
  
  const predictions: Prediction[] = [
    {
      id: 1,
      event: "Roland Garros 2025 - Quart de Finale",
      players: {
        player1: "Raphaël Nardel",
        player2: "Alexandre Sevérine",
        player1Img: "https://images.unsplash.com/photo-1560012057-4d9a4a07dcff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
        player2Img: "https://images.unsplash.com/photo-1590117157717-4c9e9b618bb8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
        player1Rank: 1,
        player2Rank: 5
      },
      date: "12 juin 2025",
      tournament: "Roland Garros",
      surface: "Terre battue",
      prediction: {
        winner: 'player1',
        confidence: 78,
        odds: 1.45
      },
      stats: {
        player1: {
          winRate: 83,
          recentForm: "VVVVD",
          surfaceWinRate: 92
        },
        player2: {
          winRate: 76,
          recentForm: "VDVVV",
          surfaceWinRate: 68
        }
      }
    },
    {
      id: 2,
      event: "Wimbledon 2025 - Demi-Finale",
      players: {
        player1: "Michel Dubois",
        player2: "Laurent Fournier",
        player1Img: "https://images.unsplash.com/photo-1594211909513-2a35780f4a3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
        player2Img: "https://images.unsplash.com/photo-1614503508860-3a3553709882?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
        player1Rank: 3,
        player2Rank: 2
      },
      date: "8 juillet 2025",
      tournament: "Wimbledon",
      surface: "Gazon",
      prediction: {
        winner: 'player2',
        confidence: 65,
        odds: 1.85
      },
      stats: {
        player1: {
          winRate: 79,
          recentForm: "VVDVV",
          surfaceWinRate: 72
        },
        player2: {
          winRate: 81,
          recentForm: "VVVVV",
          surfaceWinRate: 84
        }
      }
    },
    {
      id: 3,
      event: "Open d'Australie 2025 - Finale",
      players: {
        player1: "Pierre Langlois",
        player2: "Nicolas Mercier",
        player1Img: "https://images.unsplash.com/photo-1582896911227-c966f6638fb8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
        player2Img: "https://images.unsplash.com/photo-1632765854612-9d3e452b5b47?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
        player1Rank: 7,
        player2Rank: 4
      },
      date: "28 janvier 2025",
      tournament: "Open d'Australie",
      surface: "Dur",
      prediction: {
        winner: 'player1',
        confidence: 59,
        odds: 2.10
      },
      stats: {
        player1: {
          winRate: 75,
          recentForm: "VVDVD",
          surfaceWinRate: 80
        },
        player2: {
          winRate: 73,
          recentForm: "VDDVV",
          surfaceWinRate: 72
        }
      }
    }
  ];
  
  const cardVariants = {
    inactive: { scale: 0.95, opacity: 0.7 },
    active: { scale: 1, opacity: 1 }
  };
  
  const detailsVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3 }
    }
  };

  const prediction = predictions[selectedPrediction];
  const winner = prediction.prediction.winner === 'player1' ? prediction.players.player1 : prediction.players.player2;
  const winnerImg = prediction.prediction.winner === 'player1' ? prediction.players.player1Img : prediction.players.player2Img;

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#40E0D0] via-white to-[#007BFF] text-transparent bg-clip-text"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Pronostics Tennis IA
        </motion.h2>
        <motion.p 
          className="text-gray-300 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Nos algorithmes d'intelligence artificielle analysent plus de 50 variables par match 
          pour vous fournir les pronostics les plus précis du marché.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {predictions.map((pred, index) => (
          <motion.div
            key={pred.id}
            variants={cardVariants}
            initial="inactive"
            animate={selectedPrediction === index ? "active" : "inactive"}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedPrediction(index)}
            className={`rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
              selectedPrediction === index 
                ? 'border-2 border-[#40E0D0] bg-gradient-to-br from-[#0F172A] to-[#1E293B]' 
                : 'border border-gray-800 bg-gray-900/50'
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent z-10" />
              <div className="h-36 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1594211910270-9345c3aab35c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt={pred.tournament}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
                <div className="flex items-center text-xs text-gray-300 mb-1">
                  <FaCalendarAlt className="mr-1" /> {pred.date}
                </div>
                <h3 className="font-bold text-lg">{pred.event}</h3>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                    <img 
                      src={pred.players.player1Img} 
                      alt={pred.players.player1}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium">{pred.players.player1}</p>
                    <span className="text-xs text-gray-400">Rang {pred.players.player1Rank}</span>
                  </div>
                </div>
                <span className="text-sm font-semibold">VS</span>
                <div className="flex items-center">
                  <div>
                    <p className="font-medium text-right">{pred.players.player2}</p>
                    <span className="text-xs text-gray-400">Rang {pred.players.player2Rank}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full overflow-hidden ml-3">
                    <img 
                      src={pred.players.player2Img} 
                      alt={pred.players.player2}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800/30 p-3 rounded-xl">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-300">Vainqueur prédit</span>
                  <span className="text-sm font-semibold text-white">
                    {pred.prediction.winner === 'player1' ? pred.players.player1 : pred.players.player2}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-300">Confiance</span>
                  <span className={`text-sm font-semibold ${
                    pred.prediction.confidence > 75 ? 'text-green-400' : 
                    pred.prediction.confidence > 60 ? 'text-yellow-400' : 'text-orange-400'
                  }`}>
                    {pred.prediction.confidence}%
                  </span>
                </div>
              </div>
              
              {selectedPrediction === index && (
                <motion.div 
                  className="mt-4 flex justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-[#40E0D0] text-sm font-medium flex items-center">
                    Voir l'analyse complète <FaArrowRight className="ml-1" />
                  </span>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        className="bg-gradient-to-br from-gray-900 to-[#0F172A] rounded-2xl p-6 border border-gray-800 shadow-xl"
        variants={detailsVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <motion.div variants={itemVariants} className="mb-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <span className="w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center mr-2 text-sm">
                  <FaChartLine />
                </span>
                Analyse détaillée
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Joueur</span>
                    <span className="font-medium">{prediction.players.player1}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Taux de victoires</span>
                    <span className="font-medium">{prediction.stats.player1.winRate}%</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Forme récente</span>
                    <span className="font-medium">{prediction.stats.player1.recentForm}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Victoires sur {prediction.surface}</span>
                    <span className="font-medium">{prediction.stats.player1.surfaceWinRate}%</span>
                  </div>
                </div>
                
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Joueur</span>
                    <span className="font-medium">{prediction.players.player2}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Taux de victoires</span>
                    <span className="font-medium">{prediction.stats.player2.winRate}%</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Forme récente</span>
                    <span className="font-medium">{prediction.stats.player2.recentForm}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Victoires sur {prediction.surface}</span>
                    <span className="font-medium">{prediction.stats.player2.surfaceWinRate}%</span>
                  </div>
                </div>
              </div>
              
              <motion.div 
                variants={itemVariants}
                className="bg-gradient-to-r from-[#007BFF]/10 to-[#40E0D0]/10 rounded-xl p-4 border border-[#40E0D0]/20"
              >
                <h4 className="font-medium mb-2 text-[#40E0D0]">Analyse IA</h4>
                <p className="text-gray-300 text-sm">
                  Notre algorithme prédit une victoire de {winner} avec une confiance de {prediction.prediction.confidence}%. 
                  {prediction.prediction.confidence > 75 ? (
                    " Les statistiques montrent une supériorité nette sur cette surface et une forme récente exceptionnelle."
                  ) : prediction.prediction.confidence > 60 ? (
                    " Bien que le match s'annonce disputé, les données historiques et la forme actuelle penchent en sa faveur."
                  ) : (
                    " Ce match s'annonce très serré, mais l'analyse des confrontations précédentes et du jeu sur cette surface donne un léger avantage."
                  )}
                </p>
              </motion.div>
            </motion.div>
          </div>
          
          <motion.div variants={itemVariants} className="bg-white/5 rounded-xl p-4">
            <h4 className="font-semibold mb-4 flex items-center text-[#40E0D0]">
              <FaCheckCircle className="mr-2" />
              Prédiction finale
            </h4>
            
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#40E0D0]">
                <img 
                  src={winnerImg} 
                  alt={winner}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-semibold">{winner}</p>
                <div className="flex items-center">
                  <div className="w-full bg-gray-700 rounded-full h-2.5 mr-2">
                    <div 
                      className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] h-2.5 rounded-full" 
                      style={{ width: `${prediction.prediction.confidence}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[#40E0D0]">
                    {prediction.prediction.confidence}%
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-400">Cote suggérée</span>
                <span className="font-bold text-white">{prediction.prediction.odds.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-400">ROI potentiel</span>
                <span className="font-bold text-green-400">+{(((prediction.prediction.odds - 1) * prediction.prediction.confidence / 100) * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Tournoi</span>
                <span className="font-medium text-white">{prediction.tournament}</span>
              </div>
            </div>
            
            <motion.button
              className="w-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-3 rounded-lg font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Accéder au pronostic complet
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default PredictionSection;
