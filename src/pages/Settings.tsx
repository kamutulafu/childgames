import { Link } from 'react-router-dom';
import { ArrowLeft, Volume2, Keyboard } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const Settings = () => {
  const { volume, learningMode, setVolume, setMode } = useAppStore();

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      {/* Header */}
      <div className="max-w-2xl mx-auto flex items-center mb-12">
        <Link 
          to="/"
          className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all text-slate-700 mr-6"
        >
          <ArrowLeft size={28} />
        </Link>
        <h1 className="text-4xl font-bold text-slate-800">设置</h1>
      </div>

      <div className="max-w-2xl mx-auto space-y-8">
        {/* Volume Control */}
        <section className="bg-white p-8 rounded-3xl shadow-lg">
          <div className="flex items-center gap-4 mb-6">
            <Volume2 size={32} className="text-kid-blue" />
            <h2 className="text-2xl font-bold text-slate-700">音量</h2>
          </div>
          <div className="flex items-center gap-4">
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-4 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-kid-blue"
            />
            <span className="text-xl font-bold text-slate-600 min-w-[3rem]">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </section>

        {/* Learning Mode */}
        <section className="bg-white p-8 rounded-3xl shadow-lg">
          <div className="flex items-center gap-4 mb-6">
            <Keyboard size={32} className="text-kid-green" />
            <h2 className="text-2xl font-bold text-slate-700">学习模式</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setMode('letters')}
              className={`p-6 rounded-2xl border-4 transition-all ${
                learningMode === 'letters' 
                  ? 'border-kid-blue bg-blue-50 text-kid-blue' 
                  : 'border-slate-100 text-slate-500 hover:border-slate-200'
              }`}
            >
              <span className="text-4xl font-bold block mb-2">A-Z</span>
              <span className="font-bold">仅字母</span>
            </button>

            <button
              onClick={() => setMode('numbers')}
              className={`p-6 rounded-2xl border-4 transition-all ${
                learningMode === 'numbers' 
                  ? 'border-kid-green bg-green-50 text-kid-green' 
                  : 'border-slate-100 text-slate-500 hover:border-slate-200'
              }`}
            >
              <span className="text-4xl font-bold block mb-2">0-9</span>
              <span className="font-bold">仅数字</span>
            </button>

            <button
              onClick={() => setMode('mixed')}
              className={`p-6 rounded-2xl border-4 transition-all ${
                learningMode === 'mixed' 
                  ? 'border-kid-purple bg-purple-50 text-kid-purple' 
                  : 'border-slate-100 text-slate-500 hover:border-slate-200'
              }`}
            >
              <span className="text-4xl font-bold block mb-2">ALL</span>
              <span className="font-bold">混合模式</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;