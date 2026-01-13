import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

export const useKeyboardListener = () => {
  const { 
    setCharacter, 
    triggerAnimation, 
    learningMode, 
    position, 
    moveCharacter, 
    setJumping, 
    setShaking 
  } = useAppStore();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      
      // Handle movement
      if (['ARROWUP', 'ARROWDOWN', 'ARROWLEFT', 'ARROWRIGHT'].includes(key)) {
        event.preventDefault(); // Prevent scrolling
        const step = 10; // Movement step size (percentage)
        const limit = 40; // Boundary limit
        let { x, y } = position;
        let blocked = false;

        switch (key) {
          case 'ARROWUP':
            if (y > -limit) y -= step; else blocked = true;
            break;
          case 'ARROWDOWN':
            if (y < limit) y += step; else blocked = true;
            break;
          case 'ARROWLEFT':
            if (x > -limit) x -= step; else blocked = true;
            break;
          case 'ARROWRIGHT':
            if (x < limit) x += step; else blocked = true;
            break;
        }

        if (blocked) {
          setShaking(true);
          setTimeout(() => setShaking(false), 500);
        } else {
          moveCharacter(x, y);
        }
        return;
      }

      // Handle jump
      if (key === ' ') {
        event.preventDefault();
        // If at top edge, shake instead of jump? Or just jump.
        // Let's shake if at top edge.
        if (position.y <= -40) {
           setShaking(true);
           setTimeout(() => setShaking(false), 500);
        } else {
           setJumping(true);
           setTimeout(() => setJumping(false), 500);
        }
        return;
      }

      let type: 'letter' | 'number' | null = null;
      // ... rest of the code

      // Check if it's a letter (A-Z)
      if (/^[A-Z]$/.test(key)) {
        type = 'letter';
      }
      // Check if it's a number (0-9)
      else if (/^[0-9]$/.test(key)) {
        type = 'number';
      }

      if (type) {
        // Filter based on learning mode
        if (learningMode === 'letters' && type !== 'letter') return;
        if (learningMode === 'numbers' && type !== 'number') return;

        setCharacter(key, type);
        triggerAnimation();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [learningMode, setCharacter, triggerAnimation, position, moveCharacter, setJumping, setShaking]);
};