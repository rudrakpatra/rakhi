import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import {
  Sparkles,
  Loader2,
  Flame,
} from 'lucide-react';
import { RakhiDesign, SweetItem } from '../types';
import { RAKHI_DESIGNS } from '../data/rakhiDesigns';
import { ThaliInteraction } from './ThaliInteraction';
import { RakhiSvgPreview } from './RakhiSvgPreview';
import { renderRakhiOnWrist } from '../utils/canvasRenderer';
import { soundEngine } from '../utils/audio';
import { triggerFestiveCelebration } from '../utils/confetti';

interface SisterFlowProps {
  brotherName: string;
  sisterName: string;
  setSisterName: (name: string) => void;
  brotherMessage: string;
  wristPhoto: string;
  selectedRakhi: RakhiDesign;
  setSelectedRakhi: (rakhi: RakhiDesign) => void;
  customRakhiPrompt: string;
  setCustomRakhiPrompt: (prompt: string) => void;
  sisterBlessing: string;
  setSisterBlessing: (blessing: string) => void;
  onRakhiTiedSuccessfully: (resultPhotoUrl: string) => void;
  sessionId: string;
}

export const SisterFlow: React.FC<SisterFlowProps> = ({
  brotherName,
  sisterName,
  wristPhoto,
  selectedRakhi,
  setSelectedRakhi,
  onRakhiTiedSuccessfully,
  sessionId,
}) => {
  const [isTying, setIsTying] = useState<boolean>(false);
  const [activeTool, setActiveTool] = useState<'none' | 'aarti' | 'tilak' | 'sweet'>('none');
  const [aartiDone, setAartiDone] = useState<boolean>(false);
  const [tilakDone, setTilakDone] = useState<boolean>(false);
  const [sweetFed, setSweetFed] = useState<SweetItem | null>(null);
  const [isAartiWaving, setIsAartiWaving] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const flameRef = useRef<HTMLDivElement | null>(null);
  const aartiAnimRef = useRef<number | null>(null);

  // GSAP animation entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-sister-fade', {
        y: 14,
        opacity: 0,
        duration: 0.4,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Aarti motion using harmonic circular wave
  const handlePerformAarti = () => {
    setIsAartiWaving(true);
    soundEngine.playAartiChime();

    const startTime = performance.now();
    const duration = 4000;

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const t = elapsed / 1000;

      if (elapsed < duration) {
        if (flameRef.current) {
          const x = 70 * Math.sin(2.4 * t) + 18 * Math.sin(4.8 * t + 0.5);
          const y = 50 * Math.cos(2.4 * t + 0.3) + 12 * Math.sin(5.6 * t);
          const rotation = Math.sin(3.5 * t) * 15;
          const scale = 1 + 0.12 * Math.sin(6 * t);

          gsap.set(flameRef.current, {
            x,
            y,
            rotation,
            scale,
          });
        }
        aartiAnimRef.current = requestAnimationFrame(animate);
      } else {
        setIsAartiWaving(false);
        setAartiDone(true);
        soundEngine.playTempleBell();
        if (flameRef.current) {
          gsap.to(flameRef.current, {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.4,
            ease: 'power2.out',
          });
        }
      }
    };

    if (aartiAnimRef.current) {
      cancelAnimationFrame(aartiAnimRef.current);
    }
    aartiAnimRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    return () => {
      if (aartiAnimRef.current) {
        cancelAnimationFrame(aartiAnimRef.current);
      }
    };
  }, []);

  const handleApplyTilak = () => {
    setTilakDone(true);
    soundEngine.playTilakSound();
  };

  const handleFeedSweet = (sweet: SweetItem) => {
    setSweetFed(sweet);
    soundEngine.playSweetSound();
  };

  const handleTieRakhi = async () => {
    if (!wristPhoto || isTying) return;
    setIsTying(true);
    soundEngine.playConchTone();

    try {
      // 1. Generate faithful pixel-perfect Rakhi render
      const finalPhoto = await renderRakhiOnWrist(wristPhoto, selectedRakhi, {
        tilakApplied: tilakDone,
      });

      // 2. Persist session
      fetch('/api/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: sessionId,
          wristPhoto,
          resultPhoto: finalPhoto,
          rakhiName: selectedRakhi.name,
          sisterName: sisterName || 'Sister',
        }),
      }).catch(() => {});

      soundEngine.playTieChime();
      triggerFestiveCelebration();
      soundEngine.playCelebrationFanfare();
      onRakhiTiedSuccessfully(finalPhoto);
    } catch (err) {
      console.error(err);
      alert('Please try again.');
    } finally {
      setIsTying(false);
    }
  };

  return (
    <div ref={containerRef} className="p-4 space-y-3.5 max-w-md mx-auto">
      {/* 3-4 word Header */}
      <div className="gsap-sister-fade flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">Step 2</span>
          <h2 className="text-xl font-black text-stone-900 leading-tight">
            2. Pick & tie Rakhi
          </h2>
        </div>
        <span className="text-xs bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full font-bold">
          {brotherName || 'Brother'}'s wrist
        </span>
      </div>

      {/* Wrist Preview Viewport */}
      <div className="gsap-sister-fade relative aspect-4/3 w-full bg-stone-950 rounded-2xl overflow-hidden shadow-md border border-stone-800 flex items-center justify-center">
        {wristPhoto ? (
          <img src={wristPhoto} alt="Wrist" className="w-full h-full object-cover" />
        ) : (
          <div className="p-6 text-center text-stone-400">
            <p className="text-xs font-bold">No wrist photo yet</p>
          </div>
        )}

        {/* Sin/Cos Aarti Flame Wave Motion Overlay */}
        {isAartiWaving && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
            <div className="absolute inset-0 bg-radial from-amber-400/35 via-orange-500/15 to-transparent animate-pulse" />

            <div ref={flameRef} className="relative flex flex-col items-center drop-shadow-[0_0_16px_rgba(245,158,11,0.9)]">
              <div className="w-12 h-12 rounded-full bg-linear-to-t from-orange-600 via-amber-400 to-yellow-200 flex items-center justify-center border-2 border-white shadow-xl">
                <Flame className="w-7 h-7 text-red-600 fill-yellow-200 animate-bounce" />
              </div>
              <span className="text-[9px] font-black text-amber-200 bg-black/60 px-1.5 py-0.5 rounded-full mt-1">
                Aarti 🪔
              </span>
            </div>
          </div>
        )}

        {/* Tilak Indicator */}
        {tilakDone && (
          <div className="absolute top-[28%] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10">
            <div className="w-5 h-5 rounded-full bg-red-600 border border-amber-300 shadow-md flex items-center justify-center text-[8px] text-white font-bold">
              🔴
            </div>
          </div>
        )}

        {/* Sweet Fed Toast */}
        {sweetFed && (
          <div className="absolute top-2 right-2 bg-white/95 px-2.5 py-1 rounded-xl text-stone-900 text-xs font-bold shadow-md flex items-center gap-1 z-10">
            <span>{sweetFed.emoji}</span>
            <span>{sweetFed.name} fed</span>
          </div>
        )}

        {/* Ghost Preview of Selected Rakhi */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="opacity-90 drop-shadow-md">
            <RakhiSvgPreview rakhi={selectedRakhi} size={220} />
          </div>
        </div>

        {/* Tying Loader Overlay */}
        {isTying && (
          <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center p-4 text-white text-center z-30">
            <Loader2 className="w-8 h-8 text-amber-400 animate-spin mb-2" />
            <h4 className="font-extrabold text-sm text-amber-200">Tying Rakhi on wrist...</h4>
            <p className="text-[11px] text-stone-300 mt-1">Weaving sacred threads</p>
          </div>
        )}
      </div>

      {/* Puja Thali Blessings */}
      <div className="gsap-sister-fade">
        <ThaliInteraction
          onPerformAarti={handlePerformAarti}
          onSelectTilak={handleApplyTilak}
          onFeedSweet={handleFeedSweet}
          aartiDone={aartiDone}
          tilakDone={tilakDone}
          sweetFed={sweetFed}
          activeTool={activeTool}
          setActiveTool={setActiveTool}
        />
      </div>

      {/* 3 Rakhis in a clean 3-column grid without scrolling */}
      <div className="gsap-sister-fade space-y-1.5">
        <span className="text-[11px] font-bold text-stone-700">Choose 1 of 3 Rakhis:</span>
        <div className="grid grid-cols-3 gap-2 select-none">
          {RAKHI_DESIGNS.map((rakhi) => {
            const isSelected = selectedRakhi.id === rakhi.id;
            return (
              <button
                key={rakhi.id}
                onClick={() => {
                  setSelectedRakhi(rakhi);
                  soundEngine.playTieChime();
                }}
                className={`p-2 rounded-2xl border flex flex-col items-center text-center transition-all ${
                  isSelected
                    ? 'bg-amber-100/90 border-amber-500 ring-2 ring-amber-400 shadow-sm'
                    : 'bg-white border-stone-200 hover:border-amber-300 active:scale-95'
                }`}
              >
                <RakhiSvgPreview rakhi={rakhi} size={64} />
                <span className="text-[10px] font-black text-stone-900 mt-1 truncate w-full">
                  {rakhi.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Big Action Button: 4 WORDS */}
      <div className="gsap-sister-fade pt-1">
        <button
          onClick={handleTieRakhi}
          disabled={!wristPhoto || isTying}
          className={`w-full py-3.5 px-4 rounded-2xl font-black text-sm shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all ${
            wristPhoto && !isTying
              ? 'bg-linear-to-r from-red-600 via-orange-500 to-amber-500 text-white'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Tap to tie Rakhi</span>
        </button>
      </div>
    </div>
  );
};
