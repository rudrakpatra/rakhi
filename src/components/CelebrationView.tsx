import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import {
  Share2,
  Copy,
  Check,
  RefreshCw,
} from 'lucide-react';
import { RakhiDesign } from '../types';
import { triggerFestiveCelebration } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

interface CelebrationViewProps {
  originalWrist: string;
  resultPhoto: string;
  brotherName: string;
  sisterName: string;
  selectedRakhi: RakhiDesign;
  sisterBlessing: string;
  onRestart: () => void;
  sessionId: string;
}

export const CelebrationView: React.FC<CelebrationViewProps> = ({
  resultPhoto,
  brotherName,
  sisterName,
  selectedRakhi,
  onRestart,
  sessionId,
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-celeb-fade', {
        scale: 0.96,
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(1.4)',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleConfetti = () => {
    triggerFestiveCelebration();
    soundEngine.playCelebrationFanfare();
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}?session=${sessionId}&mode=celebration`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    soundEngine.playTempleBell();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `🌸 Happy Raksha Bandhan! ${sisterName || 'Sister'} tied ${selectedRakhi.name} on ${brotherName || 'Brother'}'s wrist! 🪔 View here: ${window.location.href}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div ref={containerRef} className="p-4 space-y-3.5 max-w-md mx-auto">
      {/* 3-4 word Header */}
      <div className="gsap-celeb-fade flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Step 3</span>
          <h2 className="text-xl font-black text-stone-900 leading-tight">
            3. Rakhi tied! 🎉
          </h2>
        </div>
        <span className="text-xs bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full font-bold">
          Celebration
        </span>
      </div>

      {/* Main Festive Photo Card */}
      <div className="gsap-celeb-fade bg-linear-to-br from-amber-50 to-orange-50/60 border-2 border-amber-300 rounded-2xl p-4 shadow-md space-y-3">
        {/* Card Header */}
        <div className="text-center">
          <h3 className="font-extrabold text-stone-900 text-base">
            {sisterName || 'Sister'} ❤️ {brotherName || 'Brother'}
          </h3>
          <span className="text-[11px] font-bold text-red-600">
            Happy Raksha Bandhan 🪔
          </span>
        </div>

        {/* Photo Display */}
        <div className="relative aspect-4/3 rounded-xl overflow-hidden border border-amber-200 shadow-inner">
          <img src={resultPhoto} alt="Rakhi Tied" className="w-full h-full object-cover" />
          <div className="absolute bottom-2 left-2 bg-black/70 px-2 py-0.5 rounded-md text-[10px] font-bold text-amber-200">
            ✨ {selectedRakhi.name}
          </div>
        </div>
      </div>

      {/* Shower Petals Button */}
      <div className="gsap-celeb-fade">
        <button
          onClick={handleConfetti}
          className="w-full py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-xs"
        >
          <span>🌸 Shower flower petals</span>
        </button>
      </div>

      {/* Action Buttons */}
      <div className="gsap-celeb-fade space-y-2 pt-1">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleShareWhatsApp}
            className="py-3 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs active:scale-98"
          >
            <Share2 className="w-4 h-4" />
            <span>Send on WhatsApp</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="py-3 px-3 rounded-xl bg-stone-100 border border-stone-200 text-stone-800 font-bold text-xs flex items-center justify-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Link copied!' : 'Copy card link'}</span>
          </button>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-2.5 rounded-xl bg-transparent text-stone-500 hover:text-stone-800 font-semibold text-xs flex items-center justify-center gap-1"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Tie another Rakhi</span>
        </button>
      </div>
    </div>
  );
};
