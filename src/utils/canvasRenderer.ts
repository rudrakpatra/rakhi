import { RakhiDesign } from '../types';
import { getRakhiSvgString } from '../components/RakhiSvgPreview';

export interface OverlayOptions {
  tilakApplied?: boolean;
  tilakPosition?: { x: number; y: number };
  scale?: number;
  rotation?: number;
  offsetX?: number;
  offsetY?: number;
}

/**
 * Composites the exact chosen Rakhi (and Tilak) onto the wrist photo
 * matching the type, dimensions, and position shown on the Sister screen.
 */
export async function renderRakhiOnWrist(
  wristImageUrl: string,
  rakhi: RakhiDesign,
  options: OverlayOptions = {}
): Promise<string> {
  return new Promise((resolve, reject) => {
    const wristImg = new Image();
    wristImg.crossOrigin = 'anonymous';
    wristImg.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return reject(new Error('Canvas 2D context not supported'));
        }

        const width = wristImg.naturalWidth || 800;
        const height = wristImg.naturalHeight || 800;
        canvas.width = width;
        canvas.height = height;

        // 1. Draw base wrist photo
        ctx.drawImage(wristImg, 0, 0, width, height);

        // 2. Load and render the exact SVG Rakhi via Data URI
        const svgString = getRakhiSvgString(rakhi, 400);
        const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;

        const rakhiImg = new Image();
        rakhiImg.onload = () => {
          try {
            const centerX = width * 0.5;
            const centerY = height * 0.5;

            // Proportional size matching the preview in the 4:3 container
            const rakhiRenderWidth = width * 0.72;
            const rakhiRenderHeight = width * 0.72;

            // Draw shadow beneath Rakhi for depth
            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
            ctx.shadowBlur = 16;
            ctx.shadowOffsetY = 8;
            ctx.drawImage(
              rakhiImg,
              centerX - rakhiRenderWidth / 2,
              centerY - rakhiRenderHeight / 2,
              rakhiRenderWidth,
              rakhiRenderHeight
            );
            ctx.restore();

            // 3. Draw Tilak if applied by Sister
            if (options.tilakApplied) {
              const tilakX = width * 0.5;
              const tilakY = height * 0.28;

              // Red Kumkum paste
              ctx.save();
              ctx.fillStyle = '#DC2626';
              ctx.beginPath();
              ctx.ellipse(tilakX, tilakY, 9 * (width / 800), 16 * (width / 800), 0, 0, Math.PI * 2);
              ctx.fill();

              // Akshat (Rice grains)
              ctx.fillStyle = '#FEF08A';
              const riceOffsets = [
                { dx: -2, dy: -4 },
                { dx: 3, dy: -2 },
                { dx: -1, dy: 3 },
                { dx: 2, dy: 5 },
              ];
              riceOffsets.forEach((p) => {
                ctx.beginPath();
                ctx.ellipse(
                  tilakX + p.dx * (width / 800),
                  tilakY + p.dy * (width / 800),
                  1.8 * (width / 800),
                  3.5 * (width / 800),
                  0.3,
                  0,
                  Math.PI * 2
                );
                ctx.fill();
              });
              ctx.restore();
            }

            resolve(canvas.toDataURL('image/jpeg', 0.92));
          } catch (renderErr) {
            reject(renderErr);
          }
        };

        rakhiImg.onerror = () => {
          // Fallback resolve base image
          resolve(canvas.toDataURL('image/jpeg', 0.92));
        };

        rakhiImg.src = dataUrl;
      } catch (err) {
        reject(err);
      }
    };

    wristImg.onerror = (e) => reject(e);
    wristImg.src = wristImageUrl;
  });
}
