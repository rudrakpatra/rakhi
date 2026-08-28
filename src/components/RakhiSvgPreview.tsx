import React from 'react';
import { RakhiDesign } from '../types';

export function getRakhiSvgString(rakhi: RakhiDesign, size: number = 300): string {
  let centerContent = '';

  if (rakhi.previewSvgType === 'kundan') {
    centerContent = `
      <polygon points="0,-18 13,-13 18,0 13,13 0,18 -13,13 -18,0 -13,-13" fill="url(#gemGrad-${rakhi.id})" stroke="#FEF08A" stroke-width="1.5"/>
      <circle cx="-4" cy="-5" r="3" fill="#FFFFFF" opacity="0.8"/>
    `;
  } else if (rakhi.previewSvgType === 'rudraksha') {
    centerContent = `
      <circle cx="0" cy="0" r="18" fill="#78350F" stroke="#F59E0B" stroke-width="2"/>
      <line x1="0" y1="-18" x2="0" y2="18" stroke="#451A03" stroke-width="2"/>
      <line x1="-17" y1="-5" x2="17" y2="5" stroke="#451A03" stroke-width="2"/>
      <text x="0" y="6" text-anchor="middle" font-size="16" fill="#FEF08A" font-weight="bold" font-family="serif">ॐ</text>
    `;
  } else if (rakhi.previewSvgType === 'bhai') {
    centerContent = `
      <circle cx="0" cy="0" r="22" fill="#7F1D1D" stroke="#F59E0B" stroke-width="2"/>
      <text x="0" y="5" text-anchor="middle" font-size="11" fill="#FEF08A" font-weight="900" font-family="sans-serif" letter-spacing="1">BHAI</text>
    `;
  } else {
    centerContent = `
      <circle cx="0" cy="0" r="20" fill="${rakhi.primaryColor}"/>
      <text x="0" y="6" text-anchor="middle" font-size="16" fill="#FEF08A" font-weight="bold">✨</text>
    `;
  }

  const petals = Array.from({ length: 12 })
    .map((_, i) => {
      const angle = (i * 360) / 12;
      const cx = (Math.cos((angle * Math.PI) / 180) * 36).toFixed(2);
      const cy = (Math.sin((angle * Math.PI) / 180) * 36).toFixed(2);
      return `<circle cx="${cx}" cy="${cy}" r="6" fill="url(#goldGrad-${rakhi.id})" stroke="#B45309" stroke-width="0.8"/>`;
    })
    .join('');

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}">
      <defs>
        <linearGradient id="moli-${rakhi.id}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#DC2626"/>
          <stop offset="25%" stop-color="#F59E0B"/>
          <stop offset="50%" stop-color="#DC2626"/>
          <stop offset="75%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#DC2626"/>
        </linearGradient>

        <radialGradient id="goldGrad-${rakhi.id}" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="40%" stop-color="#F59E0B"/>
          <stop offset="80%" stop-color="#D97706"/>
          <stop offset="100%" stop-color="#78350F"/>
        </radialGradient>

        <radialGradient id="gemGrad-${rakhi.id}" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FECACA"/>
          <stop offset="50%" stop-color="#DC2626"/>
          <stop offset="100%" stop-color="#7F1D1D"/>
        </radialGradient>
      </defs>

      <!-- Left Sacred Moli Thread & Beads -->
      <g>
        <path d="M 5,100 C 40,85 60,115 90,100" fill="none" stroke="url(#moli-${rakhi.id})" stroke-width="5" stroke-linecap="round"/>
        <path d="M 5,103 C 40,88 60,118 90,103" fill="none" stroke="#FEF08A" stroke-width="1.5" stroke-dasharray="4,4"/>
        <circle cx="35" cy="94" r="5" fill="url(#goldGrad-${rakhi.id})"/>
        <circle cx="55" cy="106" r="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
        <circle cx="75" cy="100" r="5" fill="url(#goldGrad-${rakhi.id})"/>
      </g>

      <!-- Right Sacred Moli Thread & Beads -->
      <g>
        <path d="M 110,100 C 140,85 160,115 195,100" fill="none" stroke="url(#moli-${rakhi.id})" stroke-width="5" stroke-linecap="round"/>
        <path d="M 110,103 C 140,88 160,118 195,103" fill="none" stroke="#FEF08A" stroke-width="1.5" stroke-dasharray="4,4"/>
        <circle cx="125" cy="94" r="5" fill="url(#goldGrad-${rakhi.id})"/>
        <circle cx="145" cy="106" r="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
        <circle cx="165" cy="100" r="5" fill="url(#goldGrad-${rakhi.id})"/>
      </g>

      <!-- Outer Petal Radiance -->
      <g transform="translate(100, 100)">
        ${petals}

        <!-- Base Medallion Circle -->
        <circle cx="0" cy="0" r="32" fill="url(#goldGrad-${rakhi.id})" stroke="#FEF08A" stroke-width="2"/>

        <!-- Inner decorative ring -->
        <circle cx="0" cy="0" r="26" fill="${rakhi.secondaryColor}" stroke="#FEF08A" stroke-width="1.5"/>

        <!-- Center Design By Type -->
        ${centerContent}
      </g>
    </svg>
  `;
}

interface RakhiSvgPreviewProps {
  rakhi: RakhiDesign;
  size?: number;
  className?: string;
}

export const RakhiSvgPreview: React.FC<RakhiSvgPreviewProps> = ({
  rakhi,
  size = 120,
  className = '',
}) => {
  const svgHtml = getRakhiSvgString(rakhi, size);

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: svgHtml }}
    />
  );
};
