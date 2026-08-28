import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Header } from './components/Header';
import { BrotherFlow } from './components/BrotherFlow';
import { SisterFlow } from './components/SisterFlow';
import { CelebrationView } from './components/CelebrationView';
import { RAKHI_DESIGNS, SISTER_BLESSING_TEMPLATES } from './data/rakhiDesigns';
import { SAMPLE_WRISTS } from './data/sampleWrists';
import { AppMode, RakhiDesign } from './types';
import { Send, Heart, Gift } from 'lucide-react';

export default function App() {
  const [mode, setMode] = useState<AppMode>('brother');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [sessionId, setSessionId] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('session') || `rakhi_${Math.random().toString(36).substring(2, 9)}`;
  });

  const [brotherName, setBrotherName] = useState<string>('Aarav');
  const [sisterName, setSisterName] = useState<string>('Ananya');
  const [brotherMessage, setBrotherMessage] = useState<string>('Happy Rakhi!');

  const [wristPhoto, setWristPhoto] = useState<string>(SAMPLE_WRISTS[0].url);
  const [selectedRakhi, setSelectedRakhi] = useState<RakhiDesign>(RAKHI_DESIGNS[0]);
  const [customRakhiPrompt, setCustomRakhiPrompt] = useState<string>('');
  const [sisterBlessing, setSisterBlessing] = useState<string>(SISTER_BLESSING_TEMPLATES[0]);

  const [resultPhoto, setResultPhoto] = useState<string>('');
  const [hasTiedRakhi, setHasTiedRakhi] = useState<boolean>(false);

  const screenContainerRef = useRef<HTMLDivElement | null>(null);

  // GSAP screen transition on mode change
  useEffect(() => {
    if (screenContainerRef.current) {
      gsap.fromTo(
        screenContainerRef.current,
        { opacity: 0.2, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
  }, [mode]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialMode = params.get('mode') as AppMode;
    const initialSession = params.get('session');

    if (initialMode && ['brother', 'sister', 'celebration'].includes(initialMode)) {
      setMode(initialMode);
    }

    if (initialSession) {
      setSessionId(initialSession);
      fetch(`/api/session/${initialSession}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && data.session) {
            const s = data.session;
            if (s.brotherName) setBrotherName(s.brotherName);
            if (s.sisterName) setSisterName(s.sisterName);
            if (s.brotherMessage) setBrotherMessage(s.brotherMessage);
            if (s.wristPhoto) setWristPhoto(s.wristPhoto);
            if (s.resultPhoto) {
              setResultPhoto(s.resultPhoto);
              setHasTiedRakhi(true);
            }
          }
        })
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (wristPhoto && sessionId) {
      fetch('/api/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: sessionId,
          brotherName,
          sisterName,
          wristPhoto,
          brotherMessage,
        }),
      }).catch(() => {});
    }
  }, [sessionId, brotherName, sisterName, wristPhoto, brotherMessage]);

  const handleRakhiTiedSuccessfully = (resultImageUrl: string) => {
    setResultPhoto(resultImageUrl);
    setHasTiedRakhi(true);
    setMode('celebration');
  };

  const handleRestart = () => {
    const newSession = `rakhi_${Math.random().toString(36).substring(2, 9)}`;
    setSessionId(newSession);
    setHasTiedRakhi(false);
    setResultPhoto('');
    setMode('brother');
  };

  return (
    <div className="min-h-screen bg-stone-900 flex items-center justify-center font-sans antialiased">
      {/* Mobile-Only Phone Frame Container */}
      <div className="w-full max-w-md min-h-screen sm:min-h-[820px] sm:max-h-[92vh] sm:rounded-[36px] sm:shadow-2xl sm:border-[5px] sm:border-stone-800 bg-stone-50 flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <Header
          mode={mode}
          setMode={setMode}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
          hasTiedRakhi={hasTiedRakhi}
        />

        {/* Multi-Screen Step Content */}
        <main ref={screenContainerRef} className="flex-1 overflow-y-auto pb-20 no-scrollbar">
          {mode === 'brother' && (
            <BrotherFlow
              brotherName={brotherName}
              setBrotherName={setBrotherName}
              sisterName={sisterName}
              setSisterName={setSisterName}
              brotherMessage={brotherMessage}
              setBrotherMessage={setBrotherMessage}
              wristPhoto={wristPhoto}
              setWristPhoto={setWristPhoto}
              onProceedToSister={() => setMode('sister')}
              sessionId={sessionId}
              hasTiedRakhi={hasTiedRakhi}
            />
          )}

          {mode === 'sister' && (
            <SisterFlow
              brotherName={brotherName}
              sisterName={sisterName}
              setSisterName={setSisterName}
              brotherMessage={brotherMessage}
              wristPhoto={wristPhoto}
              selectedRakhi={selectedRakhi}
              setSelectedRakhi={setSelectedRakhi}
              customRakhiPrompt={customRakhiPrompt}
              setCustomRakhiPrompt={setCustomRakhiPrompt}
              sisterBlessing={sisterBlessing}
              setSisterBlessing={setSisterBlessing}
              onRakhiTiedSuccessfully={handleRakhiTiedSuccessfully}
              sessionId={sessionId}
            />
          )}

          {mode === 'celebration' && (
            <CelebrationView
              originalWrist={wristPhoto}
              resultPhoto={resultPhoto || wristPhoto}
              brotherName={brotherName}
              sisterName={sisterName}
              selectedRakhi={selectedRakhi}
              sisterBlessing={sisterBlessing}
              onRestart={handleRestart}
              sessionId={sessionId}
            />
          )}
        </main>

        {/* Mobile Bottom Navigation Bar: ELI5 Step Flow */}
        <nav className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-stone-200 px-3 py-2 flex items-center justify-around z-30">
          <button
            onClick={() => setMode('brother')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
              mode === 'brother'
                ? 'text-amber-700 font-medium'
                : 'text-stone-500 hover:text-stone-700 font-medium'
            }`}
          >
            <Send className="w-4 h-4" />
            <span className="text-[10px]">1. Brother</span>
          </button>

          <button
            onClick={() => setMode('sister')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
              mode === 'sister'
                ? 'text-red-600 font-medium'
                : 'text-stone-500 hover:text-stone-700 font-medium'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span className="text-[10px]">2. Sister</span>
          </button>

          <button
            onClick={() => {
              if (hasTiedRakhi) setMode('celebration');
            }}
            disabled={!hasTiedRakhi}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
              !hasTiedRakhi
                ? 'opacity-40 text-stone-400 cursor-not-allowed font-medium'
                : mode === 'celebration'
                ? 'text-emerald-600 font-medium'
                : 'text-stone-500 hover:text-stone-700 font-medium'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span className="text-[10px]">3. Celebrate</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
