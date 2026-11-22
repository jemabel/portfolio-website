/**
 * Cursor Glitter & Sparkles Effect for Jemabel Portfolio
 * Creates a magical sparkling glitter trail when the sun cursor moves.
 * Lightweight, zero audio, 60fps canvas animation with automatic sleep.
 */
(function() {
  'use strict';

  // Glitter color palette matching the sun & Jemabel pastel aesthetic
  const GLITTER_COLORS = [
    '#ffffff', // Diamond white sparkle
    '#ffeb97', // Pastel warm yellow
    '#ffd152', // Golden glow
    '#ffa200', // Sun orange
    '#ffbe0b', // Vibrant gold
    '#ff85a1'  // Subtle Jemabel pink sparkle
  ];

  let canvas = null;
  let ctx = null;
  let particles = [];
  let isRunning = false;
  let lastX = 0;
  let lastY = 0;
  let dpr = window.devicePixelRatio || 1;

  function initGlitterCanvas() {
    canvas = document.getElementById('glitter-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'glitter-canvas';
      document.body.appendChild(canvas);
    }

    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Track mouse & pointer movements
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);
  }

  function createParticle(x, y) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 1.2 + 0.3;
    const isStar = Math.random() > 0.35; // 65% stars, 35% glowing dots

    return {
      x: x + (Math.random() - 0.5) * 10,
      y: y + (Math.random() - 0.5) * 10,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed + 0.35, // gentle gravity drift
      size: Math.random() * 3.5 + 2.5,
      maxLife: Math.floor(Math.random() * 18 + 24), // 24-42 frames (~0.4 - 0.7s)
      life: 0,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.12,
      color: GLITTER_COLORS[Math.floor(Math.random() * GLITTER_COLORS.length)],
      isStar: isStar
    };
  }

  function onPointerMove(e) {
    const x = e.clientX;
    const y = e.clientY;

    const dx = x - lastX;
    const dy = y - lastY;
    const dist = Math.hypot(dx, dy);

    // Only spawn glitter if mouse moved enough
    if (dist > 5) {
      const count = Math.min(Math.floor(dist / 14) + 1, 3);
      for (let i = 0; i < count; i++) {
        if (particles.length < 50) {
          particles.push(createParticle(x, y));
        }
      }
      lastX = x;
      lastY = y;

      if (!isRunning) {
        isRunning = true;
        requestAnimationFrame(renderLoop);
      }
    }
  }

  function drawSparkleStar(ctx, x, y, size, rotation, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 4;

    const r = size;
    const inner = size * 0.22;

    ctx.beginPath();
    // 4-pointed curved star (glitter sparkle)
    for (let i = 0; i < 4; i++) {
      ctx.lineTo(0, -r);
      ctx.quadraticCurveTo(0, 0, inner, -inner);
      ctx.rotate(Math.PI / 2);
    }
    ctx.closePath();
    ctx.fill();

    // Center bright dot for twinkle brilliance
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, inner * 0.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawGlowDot(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 5;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function renderLoop() {
    if (!ctx || !canvas) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.life++;

      const progress = p.life / p.maxLife;
      // Fade in smoothly then fade out
      const alpha = Math.sin(progress * Math.PI);
      const currentSize = p.size * (1 - progress * 0.3);

      if (p.isStar) {
        drawSparkleStar(ctx, p.x, p.y, currentSize, p.rotation, p.color, alpha);
      } else {
        drawGlowDot(ctx, p.x, p.y, currentSize, p.color, alpha);
      }

      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
      }
    }

    if (particles.length > 0) {
      requestAnimationFrame(renderLoop);
    } else {
      isRunning = false;
    }
  }

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlitterCanvas);
  } else {
    initGlitterCanvas();
  }
})();
