/* Confeti ligero en canvas — sin dependencias. */
type Shape = 'rect' | 'circle';

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  w: number;
  h: number;
  color: string;
  shape: Shape;
}

export function celebrate(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '9999',
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = window.innerWidth;
  let h = window.innerHeight;
  const resize = (): void => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#d98e8e', '#8fa783', '#d8a73f', '#a7c3cc', '#c15f3c', '#c4a24b', '#eac8c2'];
  const pieces: Piece[] = [];
  const total = Math.min(240, Math.max(120, Math.floor(w / 6)));

  for (let i = 0; i < total; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)] ?? '#d98e8e';
    pieces.push({
      x: w * 0.5 + (Math.random() - 0.5) * w * 0.5,
      y: h * 0.6 + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 16,
      vy: -6 - Math.random() * 16,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.5,
      w: 5 + Math.random() * 9,
      h: 8 + Math.random() * 10,
      color,
      shape: Math.random() < 0.3 ? 'circle' : 'rect',
    });
  }

  const start = performance.now();
  const life = 4200;
  let last = start;

  const frame = (now: number): void => {
    const dt = Math.min(2.4, (now - last) / 16.67);
    last = now;
    ctx.clearRect(0, 0, w, h);
    const alpha = Math.max(0, 1 - (now - start) / life);

    for (const p of pieces) {
      p.vy += 0.55 * dt;
      p.vx *= 0.995;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
    }

    for (const p of pieces) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }

    if (now - start < life) {
      requestAnimationFrame(frame);
    } else {
      canvas.remove();
      window.removeEventListener('resize', resize);
    }
  };

  requestAnimationFrame(frame);
  navigator.vibrate?.(24);
}
