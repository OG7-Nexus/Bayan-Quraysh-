import { useEffect, useRef } from 'react';

interface SandGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

export function DesertSandCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Floating sunlit sand grains blown gently by desert wind
    const grainCount = Math.min(85, Math.max(40, Math.floor(width / 18)));
    const grains: SandGrain[] = Array.from({ length: grainCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0.45 + Math.random() * 1.15,
      vy: (Math.random() - 0.5) * 0.28,
      radius: 0.8 + Math.random() * 1.9,
      alpha: 0.16 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let time = 0;

    const drawDuneLayer = (
      baseYRatio: number,
      amp1: number,
      freq1: number,
      speed1: number,
      amp2: number,
      freq2: number,
      fillTop: string,
      fillBottom: string,
      crestStroke: string
    ) => {
      const baseY = height * baseYRatio;
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, baseY);

      const step = 22;
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq1 - time * speed1) * amp1 +
          Math.cos(x * freq2 - time * (speed1 * 0.65)) * amp2;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(width, height);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amp1, 0, height);
      grad.addColorStop(0, fillTop);
      grad.addColorStop(1, fillBottom);
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle wind-swept sunlit crest line
      ctx.beginPath();
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq1 - time * speed1) * amp1 +
          Math.cos(x * freq2 - time * (speed1 * 0.65)) * amp2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = crestStroke;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle sunlit desert horizon glow
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, 'rgba(250, 243, 228, 0)');
      skyGrad.addColorStop(0.65, 'rgba(242, 223, 187, 0.22)');
      skyGrad.addColorStop(1, 'rgba(227, 198, 148, 0.35)');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 3 layered wind-pushed sand dunes
      drawDuneLayer(
        0.74,
        24,
        0.0026,
        0.28,
        11,
        0.0052,
        'rgba(232, 206, 162, 0.42)',
        'rgba(222, 189, 138, 0.52)',
        'rgba(184, 132, 52, 0.22)'
      );
      drawDuneLayer(
        0.82,
        20,
        0.0033,
        0.42,
        9,
        0.0064,
        'rgba(224, 192, 142, 0.46)',
        'rgba(212, 174, 118, 0.56)',
        'rgba(168, 115, 38, 0.24)'
      );
      drawDuneLayer(
        0.9,
        15,
        0.0042,
        0.58,
        7,
        0.0078,
        'rgba(214, 178, 124, 0.5)',
        'rgba(200, 158, 98, 0.6)',
        'rgba(155, 102, 28, 0.26)'
      );

      // Floating wind-carried golden sand grains
      for (let i = 0; i < grains.length; i++) {
        const g = grains[i];
        if (!prefersReducedMotion) {
          g.x += g.vx;
          g.y += g.vy + Math.sin(time * 1.4 + g.phase) * 0.22;
          if (g.x > width + 8) {
            g.x = -8;
            g.y = Math.random() * height;
          }
          if (g.y < -8) g.y = height + 8;
          if (g.y > height + 8) g.y = -8;
        }

        ctx.beginPath();
        ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(176, 118, 34, ${g.alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        time += 0.018;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
