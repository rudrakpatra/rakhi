import React from 'react';
import { Flame } from 'lucide-react';
import { RASGULLA_SWEET } from '../data/rakhiDesigns';
import { SweetItem } from '../types';

interface ThaliInteractionProps {
  onPerformAarti: () => void;
  onSelectTilak: () => void;
  onFeedSweet: (sweet: SweetItem) => void;
  aartiDone: boolean;
  tilakDone: boolean;
  sweetFed: SweetItem | null;
  activeTool: 'none' | 'aarti' | 'tilak' | 'sweet';
  setActiveTool: (tool: 'none' | 'aarti' | 'tilak' | 'sweet') => void;
}

export const ThaliInteraction: React.FC<ThaliInteractionProps> = ({
  onPerformAarti,
  onSelectTilak,
  onFeedSweet,
  aartiDone,
  tilakDone,
  sweetFed,
  activeTool,
  setActiveTool,
}) => {
  const handleRasgullaClick = () => {
    setActiveTool(activeTool === 'sweet' ? 'none' : 'sweet');
    onFeedSweet(RASGULLA_SWEET);
  };

  return (
    <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-2.5 space-y-2">
      <div className="flex items-center justify-between px-1">
        <span className="text-[11px] font-bold text-amber-950 flex items-center gap-1">
          🪔 Sister blessings
        </span>
        <span className="text-[10px] text-amber-700 font-medium">Puja thali</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {/* 1. Aarti */}
        <button
          onClick={() => {
            setActiveTool(activeTool === 'aarti' ? 'none' : 'aarti');
            onPerformAarti();
          }}
          className={`p-2.5 rounded-xl border flex flex-col items-center justify-center transition-all ${
            aartiDone
              ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
              : 'bg-white border-amber-200 text-stone-800'
          }`}
        >
          <Flame className={`w-5 h-5 mb-0.5 ${aartiDone ? 'text-orange-500 fill-orange-400' : 'text-amber-500'}`} />
          <span className="text-[11px] font-bold">Wave Aarti</span>
        </button>

        {/* 2. Tilak */}
        <button
          onClick={() => {
            setActiveTool(activeTool === 'tilak' ? 'none' : 'tilak');
            onSelectTilak();
          }}
          className={`p-2.5 rounded-xl border flex flex-col items-center justify-center transition-all ${
            tilakDone
              ? 'bg-rose-100 border-rose-300 text-rose-950 font-bold'
              : 'bg-white border-rose-200 text-stone-800'
          }`}
        >
          <div className="w-5 h-5 rounded-full bg-red-600 border border-amber-300 flex items-center justify-center text-[8px] text-white font-bold mb-0.5 shadow-xs">
            🔴
          </div>
          <span className="text-[11px] font-bold">Put Tilak</span>
        </button>

        {/* 3. Feed Rasgulla */}
        <button
          onClick={handleRasgullaClick}
          className={`p-2.5 rounded-xl border flex flex-col items-center justify-center transition-all ${
            sweetFed
              ? 'bg-orange-100 border-orange-300 text-orange-950 font-bold'
              : 'bg-white border-amber-200 text-stone-800'
          }`}
        >
          <span className="text-base mb-0.5">⚪</span>
          <span className="text-[11px] font-bold">{sweetFed ? 'Rasgulla fed' : 'Feed Rasgulla'}</span>
        </button>
      </div>
    </div>
  );
};
