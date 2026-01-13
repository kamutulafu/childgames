import { create } from 'zustand';

interface AppState {
  currentCharacter: string | null;
  characterType: 'letter' | 'number' | null;
  volume: number;
  learningMode: 'letters' | 'numbers' | 'mixed';
  animationCount: number;
  position: { x: number; y: number };
  isJumping: boolean;
  isShaking: boolean;
  
  // Game Mode State
  gameMode: 'freeplay' | 'rescue' | null;
  score: number;

  setCharacter: (char: string, type: 'letter' | 'number') => void;
  setVolume: (vol: number) => void;
  setMode: (mode: 'letters' | 'numbers' | 'mixed') => void;
  triggerAnimation: () => void;
  moveCharacter: (x: number, y: number) => void;
  setJumping: (isJumping: boolean) => void;
  setShaking: (isShaking: boolean) => void;
  setGameMode: (mode: 'freeplay' | 'rescue' | null) => void;
  setScore: (score: number) => void;
  incrementScore: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentCharacter: null,
  characterType: null,
  volume: 1, // Default volume 100%
  learningMode: 'mixed',
  animationCount: 0,
  position: { x: 0, y: 0 },
  isJumping: false,
  isShaking: false,
  
  gameMode: null, // Default to null to show selection screen
  score: 0,

  setCharacter: (char, type) => set({ currentCharacter: char, characterType: type }),
  setVolume: (vol) => set({ volume: vol }),
  setMode: (mode) => set({ learningMode: mode }),
  triggerAnimation: () => set((state) => ({ animationCount: state.animationCount + 1 })),
  moveCharacter: (x, y) => set({ position: { x, y } }),
  setJumping: (isJumping) => set({ isJumping }),
  setShaking: (isShaking) => set({ isShaking }),
  setGameMode: (mode) => set({ gameMode: mode }),
  setScore: (score) => set({ score }),
  incrementScore: () => set((state) => ({ score: state.score + 1 })),
}));