import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import {
  Camera,
  Upload,
  RefreshCw,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Share2,
  User,
  Heart,
  Sparkles,
} from 'lucide-react';
import { SAMPLE_WRISTS } from '../data/sampleWrists';
import { RAKHI_DESIGNS } from '../data/rakhiDesigns';
import { RakhiSvgPreview } from './RakhiSvgPreview';
import { soundEngine } from '../utils/audio';

type BrotherStep = 'photo' | 'names' | 'send';

interface BrotherFlowProps {
  brotherName: string;
  setBrotherName: (name: string) => void;
  sisterName: string;
  setSisterName: (name: string) => void;
  brotherMessage: string;
  setBrotherMessage: (msg: string) => void;
  wristPhoto: string;
  setWristPhoto: (photo: string) => void;
  onProceedToSister: () => void;
  sessionId: string;
  hasTiedRakhi: boolean;
}

export const BrotherFlow: React.FC<BrotherFlowProps> = ({
  brotherName,
  setBrotherName,
  sisterName,
  setSisterName,
  wristPhoto,
  setWristPhoto,
  onProceedToSister,
  sessionId,
}) => {
  const [subStep, setSubStep] = useState<BrotherStep>('photo');
  const [sourceTab, setSourceTab] = useState<'camera' | 'upload' | 'preset'>('camera');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const ghostRakhiRef = useRef<HTMLDivElement | null>(null);

  // Ghost rakhi guide pulse
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (ghostRakhiRef.current && subStep === 'photo') {
        gsap.to(ghostRakhiRef.current, {
          scale: 1.06,
          opacity: 0.85,
          yoyo: true,
          repeat: -1,
          duration: 1.8,
          ease: 'sine.inOut',
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [subStep, sourceTab]);

  const startCamera = async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 720 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      setSourceTab('preset');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    if (subStep === 'photo' && sourceTab === 'camera' && !wristPhoto) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [subStep, sourceTab, facingMode]);

  const snapPhoto = () => {
    setCountdown(3);
    soundEngine.playTempleBell();
    let count = 3;
    const interval = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdown(count);
      } else {
        clearInterval(interval);
        setCountdown(null);
        captureFrame();
      }
    }, 650);
  };

  const captureFrame = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 600;
    canvas.height = video.videoHeight || 600;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      setWristPhoto(canvas.toDataURL('image/jpeg', 0.9));
      soundEngine.playTieChime();
      stopCamera();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setWristPhoto(event.target.result as string);
          soundEngine.playTieChime();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const shareUrl = `${window.location.origin}${window.location.pathname}?session=${sessionId}&mode=sister`;

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    soundEngine.playTempleBell();
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnWhatsApp = () => {
    const text = encodeURIComponent(
      `Happy Raksha Bandhan! 🪔 ${sisterName || 'Sister'}, tie Rakhi on ${brotherName || 'my'}'s wrist here: ${shareUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div ref={containerRef} className="p-4 space-y-3.5 max-w-md mx-auto">
      {/* Micro-Step Progress Breadcrumb */}
      <div className="flex items-center justify-between bg-stone-200/70 p-1 rounded-2xl text-xs font-bold select-none">
        <button
          onClick={() => setSubStep('photo')}
          className={`flex-1 py-1.5 rounded-xl text-center ${
            subStep === 'photo'
              ? 'bg-amber-500 text-white shadow-xs'
              : wristPhoto
              ? 'text-stone-700 hover:bg-stone-200'
              : 'text-stone-600'
          }`}
        >
          1. Photo
        </button>
        <span className="text-stone-400 px-1">›</span>
        <button
          onClick={() => {
            if (wristPhoto) setSubStep('names');
          }}
          disabled={!wristPhoto}
          className={`flex-1 py-1.5 rounded-xl text-center ${
            subStep === 'names'
              ? 'bg-amber-500 text-white shadow-xs'
              : wristPhoto
              ? 'text-stone-700 hover:bg-stone-200'
              : 'text-stone-600 cursor-not-allowed opacity-50'
          }`}
        >
          2. Names
        </button>
        <span className="text-stone-400 px-1">›</span>
        <button
          onClick={() => {
            if (wristPhoto) setSubStep('send');
          }}
          disabled={!wristPhoto}
          className={`flex-1 py-1.5 rounded-xl text-center ${
            subStep === 'send'
              ? 'bg-amber-500 text-white shadow-xs'
              : wristPhoto
              ? 'text-stone-700 hover:bg-stone-200'
              : 'text-stone-600 cursor-not-allowed opacity-50'
          }`}
        >
          3. Send
        </button>
      </div>

      {/* ================= MICRO-STEP 1: SNAP PHOTO ================= */}
      {subStep === 'photo' && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Step 1.1</span>
              <h2 className="text-xl font-black text-stone-900 leading-tight">
                1. Snap your wrist
              </h2>
            </div>

            {/* Source Selector Buttons */}
            <div className="flex bg-stone-200/70 p-0.5 rounded-xl text-xs font-bold">
              <button
                onClick={() => {
                  setSourceTab('camera');
                  if (wristPhoto) setWristPhoto('');
                }}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  sourceTab === 'camera' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                Camera
              </button>
              <button
                onClick={() => {
                  setSourceTab('upload');
                  stopCamera();
                }}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  sourceTab === 'upload' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                Upload
              </button>
              <button
                onClick={() => {
                  setSourceTab('preset');
                  stopCamera();
                }}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  sourceTab === 'preset' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                Presets
              </button>
            </div>
          </div>

          {/* Wrist Viewport with Target Ghost Rakhi */}
          <div className="relative aspect-4/3 w-full bg-stone-950 rounded-2xl overflow-hidden shadow-md border border-stone-800 flex items-center justify-center">
            {wristPhoto ? (
              <div className="relative w-full h-full">
                <img src={wristPhoto} alt="Wrist" className="w-full h-full object-cover" />
                <button
                  onClick={() => {
                    setWristPhoto('');
                    if (sourceTab === 'camera') startCamera();
                  }}
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-white/90 text-stone-900 text-xs font-bold shadow-md flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retake</span>
                </button>
              </div>
            ) : sourceTab === 'camera' ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />

                {/* Target outline with Placeholder Ghost Rakhi */}
                <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                  <div className="relative w-56 h-28 border-2 border-dashed border-amber-400/90 rounded-2xl bg-amber-500/10 flex items-center justify-center overflow-hidden">
                    <div ref={ghostRakhiRef} className="opacity-60 scale-75 pointer-events-none">
                      <RakhiSvgPreview rakhi={RAKHI_DESIGNS[0]} size={110} />
                    </div>
                    <span className="absolute bottom-1.5 text-[10px] font-black text-amber-200 tracking-wider bg-black/50 px-2 py-0.5 rounded-full">
                      Hold wrist here
                    </span>
                  </div>
                </div>

                {countdown !== null && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
                    <span className="text-7xl font-black text-amber-400 animate-pulse">
                      {countdown}
                    </span>
                  </div>
                )}

                {/* Controls */}
                <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setFacingMode((f) => (f === 'user' ? 'environment' : 'user'))}
                    className="p-2.5 rounded-full bg-black/60 text-white"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={snapPhoto}
                    className="px-5 py-2.5 rounded-full bg-linear-to-r from-amber-500 to-red-500 text-white font-bold text-xs shadow-lg flex items-center gap-1.5 active:scale-95"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Snap photo</span>
                  </button>
                </div>
              </div>
            ) : sourceTab === 'upload' ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-full flex flex-col items-center justify-center p-4 cursor-pointer text-center"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-2">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold text-white">Tap to upload photo</p>
                <p className="text-[10px] text-stone-400 mt-0.5">Gallery or files</p>
              </div>
            ) : (
              /* Presets */
              <div className="w-full h-full p-2.5 overflow-y-auto bg-stone-900">
                <div className="grid grid-cols-3 gap-2">
                  {SAMPLE_WRISTS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setWristPhoto(s.url);
                        soundEngine.playTieChime();
                      }}
                      className="rounded-xl overflow-hidden border border-stone-700 aspect-square active:scale-95 transition-transform"
                    >
                      <img src={s.url} alt={s.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action to proceed to Micro-Step 2 */}
          <button
            onClick={() => setSubStep('names')}
            disabled={!wristPhoto}
            className={`w-full py-3.5 px-4 rounded-2xl font-black text-sm shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all ${
              wristPhoto
                ? 'bg-linear-to-r from-amber-500 to-red-600 text-white'
                : 'bg-stone-200 text-stone-400 cursor-not-allowed'
            }`}
          >
            <span>Next: Type names</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ================= MICRO-STEP 2: TYPE NAMES ================= */}
      {subStep === 'names' && (
        <div className="space-y-4">
          <div>
            <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Step 1.2</span>
            <h2 className="text-xl font-black text-stone-900 leading-tight">
              2. Type sibling names
            </h2>
          </div>

          {/* Mini Wrist Thumbnail Card */}
          <div className="flex items-center gap-3 p-2.5 bg-amber-50 border border-amber-200 rounded-2xl">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-black shrink-0 border border-amber-300">
              <img src={wristPhoto} alt="Wrist" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-amber-950">Wrist photo ready ✅</p>
              <p className="text-[11px] text-amber-800">Add sibling names below</p>
            </div>
            <button
              onClick={() => setSubStep('photo')}
              className="text-[10px] font-bold px-2 py-1 bg-white border border-amber-300 rounded-lg text-amber-900"
            >
              Change
            </button>
          </div>

          {/* Sibling Name Form */}
          <div className="space-y-3 bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-600" />
                <span>Brother name:</span>
              </label>
              <input
                type="text"
                value={brotherName}
                onChange={(e) => setBrotherName(e.target.value)}
                placeholder="e.g. Aarav"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold text-stone-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-red-500" />
                <span>Sister name:</span>
              </label>
              <input
                type="text"
                value={sisterName}
                onChange={(e) => setSisterName(e.target.value)}
                placeholder="e.g. Priya"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold text-stone-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => setSubStep('photo')}
              className="py-3 px-3 rounded-xl bg-stone-100 border border-stone-200 text-stone-800 font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setSubStep('send')}
              className="py-3 px-3 rounded-xl bg-linear-to-r from-amber-500 to-red-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-98"
            >
              <span>Next: Send link</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================= MICRO-STEP 3: SEND LINK ================= */}
      {subStep === 'send' && (
        <div className="space-y-4">
          <div>
            <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Step 1.3</span>
            <h2 className="text-xl font-black text-stone-900 leading-tight">
              3. Send link to sister
            </h2>
          </div>

          {/* Summary Card */}
          <div className="bg-linear-to-br from-amber-50 to-orange-50/70 border-2 border-amber-300 rounded-2xl p-3.5 space-y-2.5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-black shrink-0 border border-amber-300 shadow-xs">
                <img src={wristPhoto} alt="Wrist" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-extrabold text-stone-900 text-sm">
                  {sisterName || 'Sister'} & {brotherName || 'Brother'}
                </h3>
                <p className="text-[11px] font-semibold text-red-600">
                  Ready for virtual Rakhi tying 🪔
                </p>
              </div>
            </div>
          </div>

          {/* Big Action Buttons */}
          <div className="space-y-2.5">
            <button
              onClick={shareOnWhatsApp}
              className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-98"
            >
              <Share2 className="w-4 h-4" />
              <span>Send on WhatsApp</span>
            </button>

            <button
              onClick={copyShareLink}
              className="w-full py-3 px-3 rounded-xl bg-stone-100 border border-stone-200 text-stone-800 font-bold text-xs flex items-center justify-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Link copied!' : 'Copy link'}</span>
            </button>

            <button
              onClick={onProceedToSister}
              className="w-full py-3 px-4 rounded-xl bg-linear-to-r from-red-600 to-amber-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md active:scale-98"
            >
              <span>Go to Sister screen</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setSubStep('names')}
              className="w-full py-2 text-stone-500 font-semibold text-xs flex items-center justify-center gap-1 hover:text-stone-800"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Edit names</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
