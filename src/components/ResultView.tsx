import React from 'react';
import Markdown from 'react-markdown';
import { motion } from 'motion/react';
import { ChevronLeft, Sparkles, BrainCircuit, Star } from 'lucide-react';

interface ResultViewProps {
  explanation: string;
  onBack: () => void;
  isLoading: boolean;
}

export const ResultView: React.FC<ResultViewProps> = ({ explanation, onBack, isLoading }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="flex flex-col h-full bg-white rounded-[3.5rem] overflow-hidden shadow-2xl border-[10px] border-blue-100"
    >
      <div className="flex items-center justify-between p-6 border-b-4 border-blue-50 bg-blue-50/20">
        <motion.button 
          whileHover={{ x: -5 }}
          onClick={onBack}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center gap-2 text-white font-black text-sm border-b-4 border-blue-700 active:border-b-0 active:translate-y-1"
        >
          <ChevronLeft className="w-5 h-5" /> BACK
        </motion.button>
        <div className="flex items-center gap-3 text-blue-600 font-display font-black text-2xl">
          <Sparkles className="w-8 h-8 text-yellow-400 fill-yellow-400" />
          Math Genius
        </div>
        <div className="w-16" /> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-gradient-to-b from-white to-blue-50/30">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full space-y-10">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="w-40 h-40 border-8 border-dashed border-blue-200 rounded-full"
              />
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 15, -15, 0]
                }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative">
                  <BrainCircuit className="w-20 h-20 text-blue-500" />
                  <motion.div 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="absolute -top-4 -right-4"
                  >
                    <Sparkles className="w-8 h-8 text-yellow-400" />
                  </motion.div>
                </div>
              </motion.div>
            </div>
            <div className="text-center max-w-sm">
              <p className="text-3xl font-display font-black text-blue-900">Crunching Numbers!</p>
              <p className="text-blue-500 mt-4 text-lg font-bold">My toon brain is working super fast! 🚀✨</p>
            </div>
          </div>
        ) : (
          <div className="markdown-body max-w-none prose prose-blue prose-xl">
            <Markdown>{explanation}</Markdown>
          </div>
        )}
      </div>
      
      {!isLoading && (
        <div className="p-8 border-t-4 border-blue-50 bg-blue-50/20 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 px-6 py-2 bg-yellow-100 rounded-full border-2 border-yellow-200">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <p className="text-sm font-black text-yellow-700 uppercase tracking-wider">You earned 5 points!</p>
          </div>
          <button 
            onClick={onBack}
            className="w-full py-6 bg-blue-500 hover:bg-blue-600 text-white font-display font-black rounded-[2.5rem] shadow-[0_10px_0_0_#1d4ed8] hover:shadow-[0_12px_0_0_#1d4ed8] active:shadow-none active:translate-y-2 transition-all text-2xl tracking-tight border-4 border-white"
          >
            SOLVE ANOTHER ONE! 🚀🌟
          </button>
        </div>
      )}
    </motion.div>
  );
};



