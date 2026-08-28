export interface SampleWrist {
  id: string;
  name: string;
  description: string;
  tone: string;
  url: string;
}

// High quality embedded sample wrist graphics and photos
export const SAMPLE_WRISTS: SampleWrist[] = [
  {
    id: 'wrist-1',
    name: 'Sample Wrist 1 (Classic Warm Tone)',
    description: 'Relaxed forearm and wrist on festive wooden table',
    tone: 'Warm Fair',
    url: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
        <defs>
          <radialGradient id="bgGrad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stop-color="#FFFBEB" />
            <stop offset="100%" stop-color="#FEF3C7" />
          </radialGradient>
          <linearGradient id="armSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FCD34D" stop-opacity="0.3"/>
            <stop offset="20%" stop-color="#EAB308" stop-opacity="0.1"/>
            <stop offset="50%" stop-color="#D97706" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#B45309" stop-opacity="0.2"/>
          </linearGradient>
          <linearGradient id="skinBase" x1="0%" y1="30%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#F8D3B0" />
            <stop offset="40%" stop-color="#EBB388" />
            <stop offset="80%" stop-color="#D69B6F" />
            <stop offset="100%" stop-color="#BA7F54" />
          </linearGradient>
          <filter id="skinShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="18" stdDeviation="15" flood-color="#78350F" flood-opacity="0.18"/>
          </filter>
        </defs>
        
        <!-- Background festive texture -->
        <rect width="600" height="600" fill="url(#bgGrad)"/>
        <circle cx="150" cy="150" r="100" fill="#FDE68A" opacity="0.3"/>
        <circle cx="480" cy="450" r="140" fill="#FDE68A" opacity="0.3"/>
        
        <!-- Decorative rangoli hint in background -->
        <g opacity="0.15">
          <circle cx="300" cy="300" r="240" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="6,6"/>
          <circle cx="300" cy="300" r="200" fill="none" stroke="#DC2626" stroke-width="1.5"/>
        </g>

        <!-- Forearm & Hand/Wrist -->
        <g filter="url(#skinShadow)">
          <!-- Arm body extending from bottom-left to upper-right -->
          <path d="M 80,580 Q 180,420 250,300 Q 310,200 370,140 Q 420,90 460,70 Q 490,60 520,75 Q 540,95 510,140 Q 460,220 390,340 Q 320,460 260,580 Z" fill="url(#skinBase)"/>
          
          <!-- Subtle wrist joint contour & anatomy shading -->
          <path d="M 240,320 Q 310,270 380,240" fill="none" stroke="#C28456" stroke-width="3" opacity="0.4" stroke-linecap="round"/>
          <path d="M 230,340 Q 300,290 370,260" fill="none" stroke="#D9976A" stroke-width="4" opacity="0.5" stroke-linecap="round"/>
          
          <!-- Palm and knuckles base -->
          <path d="M 370,140 Q 440,70 480,80 Q 510,100 480,160 Q 430,220 380,250 Z" fill="#F5CBA7" opacity="0.6"/>
          <!-- Thumb hint -->
          <path d="M 360,190 Q 410,180 430,220 Q 410,240 370,220 Z" fill="#EBB388" opacity="0.8"/>
        </g>
        
        <!-- Marigold petals scattered around -->
        <g transform="translate(100, 480) rotate(25)">
          <ellipse cx="0" cy="0" rx="14" ry="7" fill="#F59E0B" />
          <ellipse cx="0" cy="0" rx="10" ry="4" fill="#EF4444" />
        </g>
        <g transform="translate(480, 280) rotate(-40)">
          <ellipse cx="0" cy="0" rx="16" ry="8" fill="#EA580C" />
          <ellipse cx="0" cy="0" rx="11" ry="5" fill="#FBBF24" />
        </g>
        <g transform="translate(450, 480) rotate(15)">
          <ellipse cx="0" cy="0" rx="15" ry="7" fill="#F59E0B" />
        </g>
      </svg>
    `),
  },
  {
    id: 'wrist-2',
    name: 'Sample Wrist 2 (Medium Golden Tone)',
    description: 'Horizontal wrist resting on festive silk dupatta background',
    tone: 'Golden Wheatish',
    url: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
        <defs>
          <linearGradient id="silkBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FEF2F2" />
            <stop offset="50%" stop-color="#FEE2E2" />
            <stop offset="100%" stop-color="#FED7AA" />
          </linearGradient>
          <linearGradient id="skinTone2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#E8B88A" />
            <stop offset="50%" stop-color="#D49A6A" />
            <stop offset="100%" stop-color="#BA7E4E" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#881337" flood-opacity="0.15"/>
          </filter>
        </defs>
        
        <rect width="600" height="600" fill="url(#silkBg)"/>
        
        <!-- Forearm horizontal placement -->
        <g filter="url(#softShadow)">
          <path d="M 0,330 Q 150,310 280,305 Q 400,300 500,280 Q 560,270 580,310 Q 560,350 490,360 Q 360,375 220,385 Q 100,395 0,400 Z" fill="url(#skinTone2)"/>
          <!-- Wrist fold lines -->
          <path d="M 280,305 Q 290,340 285,375" fill="none" stroke="#B87B4C" stroke-width="2.5" opacity="0.5" stroke-linecap="round"/>
          <path d="M 295,307 Q 305,342 300,373" fill="none" stroke="#E2A676" stroke-width="2" opacity="0.6" stroke-linecap="round"/>
        </g>
        
        <!-- Sacred Akshat (Rice grains) & Kumkum drops scattered -->
        <circle cx="210" cy="220" r="4" fill="#DC2626" opacity="0.7"/>
        <ellipse cx="218" cy="224" rx="5" ry="2" fill="#FEF3C7" transform="rotate(30 218 224)"/>
        <ellipse cx="380" cy="440" rx="6" ry="2" fill="#FEF3C7" transform="rotate(-45 380 440)"/>
        <circle cx="395" cy="445" r="5" fill="#DC2626" opacity="0.6"/>
      </svg>
    `),
  },
  {
    id: 'wrist-3',
    name: 'Sample Wrist 3 (Rich Bronze Tone)',
    description: 'Upright wrist gesture ready for holy Rakhi knot',
    tone: 'Rich Bronze',
    url: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
        <defs>
          <linearGradient id="warmBg3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFFBEB" />
            <stop offset="100%" stop-color="#FDE68A" />
          </linearGradient>
          <linearGradient id="skinTone3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#9A5830" />
            <stop offset="50%" stop-color="#B87346" />
            <stop offset="100%" stop-color="#884922" />
          </linearGradient>
        </defs>
        
        <rect width="600" height="600" fill="url(#warmBg3)"/>
        
        <!-- Centered wrist vertically angled -->
        <g>
          <path d="M 230,600 L 245,340 Q 250,250 240,160 Q 270,120 330,120 Q 365,160 355,250 L 365,340 L 380,600 Z" fill="url(#skinTone3)"/>
          <!-- Wrist crease -->
          <path d="M 248,320 Q 300,335 360,320" fill="none" stroke="#7A3D18" stroke-width="3" opacity="0.5"/>
          <path d="M 250,300 Q 300,315 358,300" fill="none" stroke="#D18C5E" stroke-width="2.5" opacity="0.6"/>
        </g>
        
        <!-- Brass Thali Rim reflection -->
        <circle cx="300" cy="300" r="280" fill="none" stroke="#D97706" stroke-width="3" stroke-dasharray="12,12" opacity="0.25"/>
      </svg>
    `),
  },
];
