import { Link } from 'react-router-dom';
import { Settings as SettingsIcon } from 'lucide-react';
import { CharacterDisplay } from '../components/CharacterDisplay';
import { AnimationEffects } from '../components/AnimationEffects';
import { ModeSelection } from '../components/ModeSelection';
import { RescueGame } from '../components/RescueGame';
import { useKeyboardListener } from '../hooks/useKeyboardListener';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { useAppStore } from '../store/useAppStore';

const Home = () => {
  // Initialize hooks
  useKeyboardListener();
  useVoicePlayer();
  const { gameMode } = useAppStore();

  if (gameMode === null) {
    return <ModeSelection />;
  }

  if (gameMode === 'rescue') {
    return <RescueGame />;
  }

  return (
    <div className="relative h-screen w-screen bg-slate-50 overflow-hidden flex flex-col">
      {/* Settings Button */}
      <div className="absolute top-4 right-4 z-50">
        <Link 
          to="/settings"
          className="p-4 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 block text-slate-700"
          title="设置"
        >
          <SettingsIcon size={32} />
        </Link>
      </div>

      {/* Main Content */}
      <main className="flex-1 relative">
        <CharacterDisplay />
        <AnimationEffects />
      </main>

      {/* Footer Hint */}
      <div className="absolute bottom-8 left-0 right-0 text-center text-slate-400 text-lg pointer-events-none select-none">
        按键盘任意字母或数字
      </div>
    </div>
  );
};

export default Home;