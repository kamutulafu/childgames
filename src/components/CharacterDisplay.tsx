import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { useMemo } from 'react';

const colors = [
  'text-kid-red',
  'text-kid-yellow',
  'text-kid-blue',
  'text-kid-green',
  'text-kid-purple',
  'text-kid-orange',
];

export const CharacterDisplay = () => {
  const { currentCharacter, animationCount, position, isJumping, isShaking } = useAppStore();

  const randomColor = useMemo(() => {
    return colors[Math.floor(Math.random() * colors.length)];
  }, [currentCharacter, animationCount]);

  if (!currentCharacter) {
    return (
      <div className="flex items-center justify-center h-full">
        <motion.p 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-4xl text-slate-400 font-bold tracking-wider"
        >
          按下任意键开始学习
        </motion.p>
      </div>
    );
  }

  // Animation logic
  const x = isShaking 
    ? [position.x + 'vw', (position.x - 2) + 'vw', (position.x + 2) + 'vw', (position.x - 2) + 'vw', (position.x + 2) + 'vw', position.x + 'vw'] 
    : position.x + 'vw';
  
  const y = isJumping
    ? [position.y + 'vh', (position.y - 20) + 'vh', position.y + 'vh']
    : position.y + 'vh';

  return (
    <div className="flex items-center justify-center h-full w-full overflow-hidden relative z-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCharacter + animationCount}
          initial={{ scale: 0.5, rotate: -45, opacity: 0, x: position.x + 'vw', y: position.y + 'vh' }}
          animate={{ 
            scale: 1, 
            rotate: 0, 
            opacity: 1,
            x,
            y
          }}
          exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.05 } }}
          transition={{ 
            type: "spring", 
            stiffness: 400, 
            damping: 20,
            x: isShaking ? { duration: 0.5 } : { type: "spring", stiffness: 300, damping: 25 },
            y: isJumping ? { duration: 0.5, ease: "easeInOut" } : { type: "spring", stiffness: 300, damping: 25 }
          }}
          className={`font-black text-[10rem] md:text-[15rem] lg:text-[20rem] select-none ${randomColor} drop-shadow-2xl filter`}
        >
          {currentCharacter}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};