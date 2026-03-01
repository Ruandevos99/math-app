import { useState, useCallback } from 'react';
import { CameraView } from './components/CameraView';
import { ResultView } from './components/ResultView';
import { solveMathProblem } from './services/gemini';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, Calculator, History, Settings, Star, Camera, GraduationCap } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'home' | 'camera' | 'result'>('home');
  const [explanation, setExplanation] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = useCallback(async (base64Image: string) => {
    setView('result');
    setIsLoading(true);
    setError(null);
    try {
      const result = await solveMathProblem(base64Image);
      setExplanation(result || 'Oh no! I couldn\'t find the answer. Let\'s try again!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong!');
      setExplanation('### Oops!\nI had a little trouble reading that. Can you take a clearer photo for me? 📸');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleBack = useCallback(() => {
    setView('home');
    setExplanation('');
  }, []);

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans selection:bg-blue-200">
      {/* Floating Header */}
      <div className="p-4 md:p-6">
        <header className="max-w-5xl mx-auto bg-white/90 backdrop-blur-md border-2 border-blue-100 rounded-[2.5rem] px-6 py-3 flex items-center justify-between shadow-lg shadow-blue-100/50">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('home')}>
            <motion.div 
              animate={{ 
                y: [0, -5, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 border-2 border-white"
            >
              <GraduationCap className="w-7 h-7 text-white" />
            </motion.div>
            <h1 className="text-2xl font-display font-black text-blue-600 tracking-tight">Math Genius</h1>
          </div>
          
          <nav className="flex items-center gap-2 md:gap-4">
            <button className="p-2 text-blue-300 hover:text-blue-500 transition-colors">
              <History className="w-6 h-6" />
            </button>
            <button className="p-2 text-blue-300 hover:text-blue-500 transition-colors">
              <Settings className="w-6 h-6" />
            </button>
            <div className="h-8 w-[2px] bg-blue-50 mx-1" />
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="flex items-center gap-2 bg-blue-500 px-4 py-2 rounded-full shadow-md border-2 border-white"
            >
              <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <span className="text-sm font-black text-white">24</span>
            </motion.div>
          </nav>
        </header>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col px-4 pb-4 md:px-8 md:pb-8 max-w-5xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {view === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="max-w-md">
                <h2 className="text-6xl font-display font-black text-blue-900 leading-tight">
                  Your AI <span className="text-blue-500">Math Genius</span> is here!
                </h2>
                <p className="text-blue-600/70 mt-6 text-2xl font-bold">
                  I can help you solve any math problem in seconds!
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.95, rotate: -2 }}
                onClick={() => setView('camera')}
                className="px-12 py-8 bg-blue-500 text-white font-display font-black text-3xl rounded-[2.5rem] shadow-[0_12px_0_0_#1d4ed8] hover:shadow-[0_14px_0_0_#1d4ed8] active:shadow-none active:translate-y-2 transition-all border-4 border-white flex items-center gap-4"
              >
                <Camera className="w-10 h-10" />
                START SOLVING!
              </motion.button>
            </motion.div>
          ) : view === 'camera' ? (
            <motion.div
              key="camera"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="text-left">
                  <h2 className="text-4xl font-display font-black text-blue-900">Snap a Photo!</h2>
                  <p className="text-blue-600/70 text-lg font-bold">Point at the problem 📸</p>
                </div>
                <button 
                  onClick={() => setView('home')}
                  className="px-6 py-3 bg-white text-blue-500 font-black rounded-2xl border-2 border-blue-100 shadow-sm hover:bg-blue-50 transition-colors"
                >
                  CLOSE
                </button>
              </div>
              
              <div className="flex-1 relative min-h-[450px] max-w-2xl mx-auto w-full">
                <CameraView onCapture={handleCapture} />
                
                {/* Decorative Elements */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
                  className="absolute -top-6 -left-6 w-16 h-16 bg-yellow-400 rounded-3xl shadow-xl flex items-center justify-center -rotate-12 border-4 border-white"
                >
                  <Calculator className="w-8 h-8 text-white" />
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <ResultView 
              key="result"
              explanation={explanation} 
              onBack={handleBack} 
              isLoading={isLoading} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Subtle Footer */}
      <footer className="py-8 text-center">
        <div className="flex items-center justify-center gap-2 text-blue-300">
          <Sparkles className="w-4 h-4" />
          <p className="text-xs font-black uppercase tracking-[0.3em]">
            Made with Magic & AI
          </p>
          <Sparkles className="w-4 h-4" />
        </div>
      </footer>
    </div>
  );
}
