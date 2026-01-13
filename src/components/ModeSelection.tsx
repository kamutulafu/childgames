import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Keyboard, HandHelping } from 'lucide-react';

export const ModeSelection = () => {
  const { setGameMode } = useAppStore();

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-slate-50 gap-12 relative z-50">
      <h1 className="text-6xl font-black text-slate-800 mb-8 tracking-wider">选择游戏模式</h1>
      
      <div className="flex gap-12">
        {/* Free Play Mode */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setGameMode('freeplay')}
          className="flex flex-col items-center justify-center w-80 h-80 bg-white rounded-[3rem] shadow-2xl border-b-8 border-slate-200 group hover:border-kid-blue transition-colors"
        >
          <div className="w-40 h-40 bg-kid-blue/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-kid-blue/20 transition-colors">
            <Keyboard size={80} className="text-kid-blue" />
          </div>
          <h2 className="text-4xl font-bold text-slate-700 group-hover:text-kid-blue">自由探索</h2>
          <p className="text-slate-400 mt-2 text-xl">认识键盘与字母</p>
        </motion.button>

        {/* Rescue Mode */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setGameMode('rescue')}
          className="flex flex-col items-center justify-center w-80 h-80 bg-white rounded-[3rem] shadow-2xl border-b-8 border-slate-200 group hover:border-kid-red transition-colors"
        >
          <div className="w-40 h-40 bg-kid-red/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-kid-red/20 transition-colors">
            <HandHelping size={80} className="text-kid-red" />
          </div>
          <h2 className="text-4xl font-bold text-slate-700 group-hover:text-kid-red">解救行动</h2>
          <p className="text-slate-400 mt-2 text-xl">帮助字母逃离</p>
        </motion.button>
      </div>
    </div>
  );
};
