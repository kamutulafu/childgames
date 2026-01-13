import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  shape: 'circle' | 'square';
}

const colors = [
  'bg-kid-red',
  'bg-kid-yellow',
  'bg-kid-blue',
  'bg-kid-green',
  'bg-kid-purple',
  'bg-kid-orange',
];

export const AnimationEffects = () => {
  const { animationCount } = useAppStore();
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (animationCount === 0) return;

    const newParticles: Particle[] = [];
    // Increase particle count for more fun
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 200 + Math.random() * 300; // Distance to travel
      
      newParticles.push({
        id: Date.now() + i,
        x: Math.cos(angle) * velocity,
        y: Math.sin(angle) * velocity,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.5 ? 'circle' : 'square',
      });
    }

    setParticles(newParticles);
    
    // Cleanup particles after animation
    const timer = setTimeout(() => {
      setParticles([]);
    }, 1000);

    return () => clearTimeout(timer);
  }, [animationCount]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{ x: p.x, y: p.y, scale: [0, 1.5, 0], opacity: 0, rotate: 360 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`absolute top-1/2 left-1/2 w-6 h-6 ${p.color} ${p.shape === 'circle' ? 'rounded-full' : 'rounded-md'}`}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};