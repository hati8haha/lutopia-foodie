import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FoodMap from './components/FoodMap';
import About from './components/About';
import PollResults from './components/PollResults';
import Footer from './components/Footer';

function App() {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="min-h-screen bg-earth-50 relative overflow-hidden">
      {/* Main Map Experience */}
      <FoodMap />

      {/* Floating Navigation */}
      <div className="absolute top-6 right-6 z-[1000] flex gap-4">
        <button
          onClick={() => setShowAbout(!showAbout)}
          className="bg-white/90 backdrop-blur text-earth-900 px-6 py-2 rounded-full font-medium shadow-lg hover:bg-white transition-all"
        >
          關於烏托邦
        </button>
      </div>

      {/* About Overlay */}
      <AnimatePresence>
        {showAbout && (
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute inset-0 z-[2000] bg-[#1C1917] overflow-y-auto"
          >
            {/* Noise Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay fixed" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

            <div className="relative min-h-screen z-10">
              <motion.button
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: -180 }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ delay: 0.3 }}
                onClick={() => setShowAbout(false)}
                className="fixed top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-50 border border-white/10 shadow-lg"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </motion.button>
              <About />
              <PollResults />
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
