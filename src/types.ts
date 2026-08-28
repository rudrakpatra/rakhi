export type AppMode = 'brother' | 'sister' | 'celebration';

export interface RakhiDesign {
  id: string;
  name: string;
  category: 'traditional' | 'royal' | 'modern' | 'divine' | 'playful' | 'custom';
  tagline: string;
  description: string;
  symbolism: string;
  primaryColor: string;
  secondaryColor: string;
  threadColor: string;
  accentColor: string;
  promptDescription: string;
  previewSvgType: string;
}

export interface RitualStep {
  id: 'aarti' | 'tilak' | 'rakhi' | 'mithai';
  title: string;
  description: string;
  icon: string;
  completed: boolean;
}

export interface SweetItem {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export interface RakhiSessionData {
  id: string;
  brotherName: string;
  sisterName: string;
  wristPhoto: string; // base64 or URL
  brotherMessage: string;
  status: 'waiting' | 'tied';
  rakhiId?: string;
  rakhiName?: string;
  rakhiCustomPrompt?: string;
  sisterBlessing?: string;
  brotherPledge?: string;
  resultPhoto?: string;
  createdAt: number;
  completedAt?: number;
}
