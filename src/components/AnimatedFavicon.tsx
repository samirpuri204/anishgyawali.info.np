import { useEffect } from 'react';

const SIZE = 64;

function drawSpark(ctx: CanvasRenderingContext2D, time: number) {
  ctx.clearRect(0, 0, SIZE, SIZE);

  ctx.fillStyle = '#19364d';
  ctx.beginPath();
  ctx.roundRect(0, 0, SIZE, SIZE, 16);
  ctx.fill();

  ctx.strokeStyle = '#fbf6e6';
  ctx.lineWidth = 5.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(17, 48);
  ctx.lineTo(30.5, 16.5);
  ctx.lineTo(44, 48);
  ctx.stroke();

  ctx.strokeStyle = '#f5ca62';
  ctx.beginPath();
  ctx.moveTo(23.2, 37);
  ctx.lineTo(37.8, 37);
  ctx.stroke();

  const pulse = 5.4 + Math.sin(time / 620) * 0.5;
  const turn = time / 5200;
  ctx.save();
  ctx.translate(48.4, 15.4);
  ctx.rotate(turn);
  ctx.fillStyle = '#f5ca62';
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const radius = i % 2 === 0 ? pulse : pulse * 0.34;
    const angle = (Math.PI / 4) * i;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Keeps the static SVG favicon as the baseline, then layers a softly rotating
 * spark on top for browsers that support live favicon updates.
 */
export function AnimatedFavicon() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx || typeof ctx.roundRect !== 'function') return;

    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    document.head.appendChild(link);

    const started = performance.now();
    let lastPaint = 0;
    let frame = 0;

    const tick = (now: number) => {
      if (!document.hidden && now - lastPaint > 80) {
        lastPaint = now;
        drawSpark(ctx, now - started);
        link.href = canvas.toDataURL('image/png');
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      link.remove();
    };
  }, []);

  return null;
}
