import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { useKeyboardListener } from '../hooks/useKeyboardListener';

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export const RescueGame = () => {
  const { currentCharacter, incrementScore, score, setGameMode, volume } = useAppStore();
  const { playSound } = useVoicePlayer();
  // Ensure keyboard listener is active
  useKeyboardListener();
  
  const [targetChar, setTargetChar] = useState<string | null>(null);
  const [status, setStatus] = useState<'preparing' | 'playing' | 'success' | 'failed'>('preparing');
  const [countDown, setCountDown] = useState(3);
  const [helpMessageVisible, setHelpMessageVisible] = useState(false);
  const lastHelpSoundTime = useRef(0);

  // Initial countdown
  useEffect(() => {
    if (status === 'preparing') {
      const timer = setInterval(() => {
        setCountDown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setStatus('playing');
            startNewRound();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [status]);

  const startNewRound = useCallback(() => {
    const char = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
    setTargetChar(char);
    setStatus('playing');
    setHelpMessageVisible(false);
    lastHelpSoundTime.current = 0;
  }, []);

  // Game Logic
  useEffect(() => {
    if (status !== 'playing' || !targetChar) return;

    if (currentCharacter === targetChar) {
      // Success!
      setStatus('success');
      playSound("谢谢你");
      incrementScore();
      setTimeout(() => {
        startNewRound();
      }, 2000);
    }
  }, [currentCharacter, targetChar, status, incrementScore, playSound, startNewRound]);

  // Handle failure logic
  useEffect(() => {
    if (status === 'failed') {
       playSound("哎呀，跑掉了");
       setTimeout(() => {
         startNewRound();
       }, 2000);
    }
  }, [status, playSound, startNewRound]);

  // Help sound loop
  useEffect(() => {
    if (status !== 'playing') return;

    const interval = setInterval(() => {
      const now = Date.now();
      if (now - lastHelpSoundTime.current > 4000) {
        setHelpMessageVisible(true);
        // Play sound using the shared player logic via playSound if we exposed voice setting, 
        // but here we just reuse the simple one for now or invoke playSound("救救我").
        // Actually, playSound cancels previous sound, which is fine.
        playSound("救救我");
        
        lastHelpSoundTime.current = now;
        
        // Hide bubble after 2s
        setTimeout(() => setHelpMessageVisible(false), 2000);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [status, playSound]);

  if (status === 'preparing') {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-white z-50">
        <motion.div
          key={countDown}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1.5, opacity: 1 }}
          exit={{ scale: 2, opacity: 0 }}
          className="text-9xl font-black text-kid-blue"
        >
          {countDown > 0 ? countDown : "GO!"}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-sky-100">
      {/* Score and Back Button */}
      <div className="absolute top-4 left-4 z-50 flex items-center gap-4">
        <button 
          onClick={() => setGameMode(null)}
          className="bg-white px-6 py-2 rounded-full font-bold text-slate-600 shadow-md hover:scale-105 transition"
        >
          退出
        </button>
        <div className="bg-white px-6 py-2 rounded-full font-bold text-kid-orange shadow-md">
          成功解救: {score}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {targetChar && status === 'playing' && (
          <motion.div
            key={targetChar} // Reset animation on new char
            initial={{ x: '-10vw', y: '40vh' }}
            animate={{ x: '110vw' }}
            transition={{ duration: 15, ease: "linear" }}
            onAnimationComplete={() => {
                // If animation completes, it means missed
                if (status === 'playing') {
                    setStatus('failed');
                }
            }}
            className="absolute"
          >
            {/* Character */}
            <div className="relative">
              <div className="text-[10rem] font-black text-slate-700 drop-shadow-xl">
                {targetChar}
              </div>
              
              {/* Help Bubble */}
              <AnimatePresence>
                {helpMessageVisible && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-16 -right-16 bg-white px-6 py-3 rounded-2xl rounded-bl-none shadow-lg border-2 border-kid-red whitespace-nowrap"
                  >
                    <p className="text-2xl font-bold text-kid-red">救救我!</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {status === 'success' && (
           <motion.div
             initial={{ scale: 1, y: '40vh', x: '50vw' }} // Simplified center pos for now, ideally current pos
             animate={{ y: '-20vh', rotate: 360, opacity: 0 }}
             transition={{ duration: 1 }}
             className="absolute text-[10rem] font-black text-kid-green drop-shadow-xl left-0 right-0 mx-auto text-center"
           >
             {targetChar}
             <div className="absolute top-0 right-0 text-4xl text-yellow-400">✨</div>
             <div className="absolute bottom-0 left-0 text-4xl text-yellow-400">✨</div>
           </motion.div>
        )}

        {status === 'failed' && (
           <motion.div
             initial={{ scale: 1, y: '40vh', x: '50vw', opacity: 0 }} 
             animate={{ scale: [1, 1.2, 0.8], opacity: 1 }}
             exit={{ opacity: 0 }}
             transition={{ duration: 0.5 }}
             className="absolute left-0 right-0 mx-auto text-center top-1/3 z-50"
           >
             <div className="text-6xl font-black text-slate-500 bg-white px-8 py-6 rounded-3xl shadow-2xl inline-block border-4 border-slate-200">
               🏃 跑掉了...
             </div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
