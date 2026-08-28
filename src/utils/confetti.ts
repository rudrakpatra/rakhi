import confetti from 'canvas-confetti';

export function triggerFestiveCelebration() {
  // 1. Grand Confetti Cannon from Left and Right
  const duration = 3.5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 70, zIndex: 9999 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval: ReturnType<typeof setInterval> = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 45 * (timeLeft / duration);

    // Auspicious festive colors: Gold, Saffron, Crimson, Emerald, Pink
    const colors = ['#D97706', '#DC2626', '#EA580C', '#10B981', '#EC4899', '#FBBF24'];

    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors,
    });
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors,
    });
  }, 250);

  // 2. Center Gold & Red burst
  confetti({
    particleCount: 100,
    spread: 100,
    origin: { y: 0.6 },
    colors: ['#F59E0B', '#DC2626', '#FDE047', '#EA580C'],
    zIndex: 9999,
  });
}
