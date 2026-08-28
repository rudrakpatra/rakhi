import { RakhiDesign, SweetItem } from '../types';

export const RAKHI_DESIGNS: RakhiDesign[] = [
  {
    id: 'kundan-royal',
    name: 'Royal Kundan',
    category: 'royal',
    tagline: 'Gold & Ruby jewel',
    description: 'Rajasthani gold filigree with crimson ruby stone and silk threads.',
    symbolism: 'Royal blessings and protection.',
    primaryColor: '#D97706',
    secondaryColor: '#B91C1C',
    threadColor: '#DC2626',
    accentColor: '#F59E0B',
    promptDescription: 'Ornate Royal Kundan Rakhi with gold filigree centerpiece, ruby red jewel, seed pearl borders, and braided crimson silk thread.',
    previewSvgType: 'kundan',
  },
  {
    id: 'rudraksha-gold',
    name: 'Sacred Rudraksha',
    category: 'divine',
    tagline: 'Himalayan Rudraksha & Om',
    description: 'Natural Rudraksha bead with gold Om medallion.',
    symbolism: 'Spiritual shield and peace.',
    primaryColor: '#854D0E',
    secondaryColor: '#EAB308',
    threadColor: '#EA580C',
    accentColor: '#FBBF24',
    promptDescription: 'Sacred Rudraksha Rakhi with natural bead in gold cap, golden Om medallion, auspicious red-saffron thread.',
    previewSvgType: 'rudraksha',
  },
  {
    id: 'bhai-velvet',
    name: 'Golden Bhai',
    category: 'traditional',
    tagline: 'Plush velvet & Gold Zari',
    description: 'Royal maroon velvet with gold Zari embroidery.',
    symbolism: 'Unbreakable sibling bond.',
    primaryColor: '#991B1B',
    secondaryColor: '#F59E0B',
    threadColor: '#DC2626',
    accentColor: '#FEF08A',
    promptDescription: 'Plush velvet Rakhi with maroon circle, golden Zari text BHAI, sparkling borders and silk moli thread.',
    previewSvgType: 'bhai',
  },
];

export const RASGULLA_SWEET: SweetItem = {
  id: 'rasgulla',
  name: 'Rasgulla',
  emoji: '⚪',
  description: 'Sweet spongy cottage cheese delicacy',
};

export const FESTIVE_SWEETS: SweetItem[] = [RASGULLA_SWEET];

export const SISTER_BLESSING_TEMPLATES = [
  'May you always be blessed with joy, health and success!',
  'Always praying for your happiness and protection!',
];

export const BROTHER_PLEDGE_TEMPLATES = [
  'I will always stand by you, cherish and protect you!',
  'Forever your best friend and protector, promise!',
];
