import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { AppMode } from '../types';
import { soundEngine } from '../utils/audio';

interface HeaderProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  hasTiedRakhi: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  setMode,
  soundEnabled,
  setSoundEnabled,
  hasTiedRakhi,
}) => {
  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundEngine.enabled = nextState;
    if (nextState) {
      soundEngine.playTempleBell();
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-amber-200/80 px-4 py-2.5 flex items-center justify-between">
      {/* App Logo & Title */}
      <div
        onClick={() => setMode('brother')}
        className="flex items-center gap-2 cursor-pointer select-none"
      >
        <div className="w-8 h-8 rounded-xl bg-linear-to-tr from-amber-500 to-red-600 flex items-center justify-center text-white text-base shadow-sm">
          🪔
        </div>
        <div>
          <h1 className="font-extrabold text-sm text-stone-900 tracking-tight flex items-center gap-1">
            Rakhi AI <span className="text-[10px] font-bold text-red-600 bg-red-50 border border-red-200 px-1 py-0.2 rounded">Virtual</span>
          </h1>
        </div>
      </div>

      {/* Sound Toggle Button */}
      <button
        onClick={toggleSound}
        className="w-8 h-8 rounded-full border border-stone-200 bg-stone-50 flex items-center justify-center text-stone-700 hover:bg-stone-100 transition-colors"
      >
        {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-700" /> : <VolumeX className="w-4 h-4 text-stone-400" />}
      </button>
    </header>
  );
};
