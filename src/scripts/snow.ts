// Lightweight pixel snowfall on HTML5 Canvas; respects prefers-reduced-motion
export function initSnow(canvas: HTMLCanvasElement | null): void {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flakes: { x: number; y: number; size: number; speed: number; drift: number }[] = [];

  const resize = () => {
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || 640;
  };
  resize();
  window.addEventListener('resize', resize);

  const count = Math.min(70, Math.floor(canvas.width / 20));
  for (let i = 0; i < count; i++) {
    flakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() < 0.35 ? 3 : 2,
      speed: 18 + Math.random() * 28,
      drift: (Math.random() - 0.5) * 12,
    });
  }

  const drawStatic = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const f of flakes) {
      ctx.fillStyle = f.size === 3 ? 'rgba(230, 238, 248, 0.72)' : 'rgba(158, 189, 220, 0.45)';
      ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
    }
  };

  if (reduced) {
    drawStatic();
    return;
  }

  let last = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    for (const f of flakes) {
      f.y += f.speed * dt;
      f.x += (f.drift + Math.sin(now * 0.001 + f.y * 0.02) * 8) * dt;
      if (f.y > canvas.height) {
        f.y = -4;
        f.x = Math.random() * canvas.width;
      }
      if (f.x < 0) f.x = canvas.width;
      if (f.x > canvas.width) f.x = 0;
    }
    drawStatic();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
