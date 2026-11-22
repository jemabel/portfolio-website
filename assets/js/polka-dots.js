/**
 * ==========================================================
 * POLKA DOTS FLOATING ENGINE
 * Uses authentic hand-drawn polkadot images from assets/image/
 * Exactly 5 polka dots for each of the 5 colors (25 dots total)
 * Preserves authentic shapes and exact website display size.
 * ==========================================================
 */

class PolkaDotEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // 5 authentic colors with images placed by user in assets/image/
    this.colorConfig = {
      biru: {
        name: 'biru',
        hex: '#3535CF',
        src: 'assets/image/polkadot-biru.PNG'
      },
      cyan: {
        name: 'cyan',
        hex: '#08DEB6',
        src: 'assets/image/polkadot-cyan.PNG'
      },
      kuning: {
        name: 'kuning',
        hex: '#FDC608',
        src: 'assets/image/polkadot-kuning.PNG'
      },
      oranye: {
        name: 'oranye',
        hex: '#FE5007',
        src: 'assets/image/polkadot-oranye.PNG'
      },
      pink: {
        name: 'pink',
        hex: '#FE98D6',
        src: 'assets/image/polkadot-pink.PNG'
      }
    };

    // Preload all 5 authentic polkadot images
    this.images = {};
    Object.keys(this.colorConfig).forEach((key) => {
      const img = new Image();
      img.src = this.colorConfig[key].src;
      this.images[key] = img;
    });

    // Ratio of 2048px canvas to the non-transparent visible dot (~1085px)
    // Ensures visible dot diameter matches the existing website dot diameter (2 * radius)
    this.DOT_DRAW_RATIO = 2048 / 1085; // ~1.8875

    // Exactly 5 polka dots per color (total: 25 dots)
    // Distributed harmoniously across the canvas space (1024 x 575)
    this.originalSeedDots = [
      // --- 5 BIRU (BLUE) ---
      { type: 'biru', nx: 311.1 / 1024, ny: 64.3 / 575, r: 31 },
      { type: 'biru', nx: 699.0 / 1024, ny: 218.3 / 575, r: 30 },
      { type: 'biru', nx: 86.7 / 1024, ny: 410.7 / 575, r: 30 },
      { type: 'biru', nx: 843.2 / 1024, ny: 479.1 / 575, r: 30 },
      { type: 'biru', nx: 480.0 / 1024, ny: 520.0 / 575, r: 31 },

      // --- 5 CYAN ---
      { type: 'cyan', nx: 425.4 / 1024, ny: 150.0 / 575, r: 30 },
      { type: 'cyan', nx: 972.9 / 1024, ny: 189.3 / 575, r: 30 },
      { type: 'cyan', nx: 97.4 / 1024, ny: 266.9 / 575, r: 30 },
      { type: 'cyan', nx: 630.0 / 1024, ny: 495.0 / 575, r: 30 },
      { type: 'cyan', nx: 360.0 / 1024, ny: 360.0 / 575, r: 31 },

      // --- 5 KUNING (YELLOW) ---
      { type: 'kuning', nx: 797.5 / 1024, ny: 150.1 / 575, r: 31 },
      { type: 'kuning', nx: 279.2 / 1024, ny: 227.7 / 575, r: 31 },
      { type: 'kuning', nx: 951.3 / 1024, ny: 418.2 / 575, r: 31 },
      { type: 'kuning', nx: 184.3 / 1024, ny: 479.5 / 575, r: 30 },
      { type: 'kuning', nx: 550.0 / 1024, ny: 70.0 / 575, r: 30 },

      // --- 5 ORANYE (ORANGE) ---
      { type: 'oranye', nx: 1010.3 / 1024, ny: 87.6 / 575, r: 31 },
      { type: 'oranye', nx: 172.0 / 1024, ny: 144.9 / 575, r: 30 },
      { type: 'oranye', nx: 810.9 / 1024, ny: 304.2 / 575, r: 30 },
      { type: 'oranye', nx: 12.7 / 1024, ny: 365.0 / 575, r: 30 },
      { type: 'oranye', nx: 45.6 / 1024, ny: 530.7 / 575, r: 30 },

      // --- 5 PINK ---
      { type: 'pink', nx: 583.5 / 1024, ny: 163.6 / 575, r: 30 },
      { type: 'pink', nx: 40.4 / 1024, ny: 227.2 / 575, r: 30 },
      { type: 'pink', nx: 940.8 / 1024, ny: 252.5 / 575, r: 31 },
      { type: 'pink', nx: 203.3 / 1024, ny: 333.0 / 575, r: 31 },
      { type: 'pink', nx: 975.5 / 1024, ny: 555.3 / 575, r: 30 }
    ];

    this.dots = [];
    this.particles = [];
    this.mouse = { x: -1000, y: -1000, active: false };
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Mouse & Touch events
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
    });

    this.canvas.addEventListener('click', (e) => {
      this.handleClick(e.clientX, e.clientY);
    });

    this.createDots();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);
  }

  createDots() {
    this.dots = [];
    const baseScale = Math.max(0.7, Math.min(1.2, this.width / 1100));

    this.originalSeedDots.forEach((seed, index) => {
      const radius = seed.r * baseScale;
      const x = seed.nx * this.width;
      const y = seed.ny * this.height;

      const angle = Math.random() * Math.PI * 2;
      const speed = 0.35 + Math.random() * 0.45;
      const config = this.colorConfig[seed.type];

      this.dots.push({
        id: index,
        type: seed.type,
        colorHex: config.hex,
        x: Math.max(radius, Math.min(this.width - radius, x)),
        y: Math.max(radius, Math.min(this.height - radius, y)),
        baseRadius: radius,
        radius: radius,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        wobbleOffset: Math.random() * 100,
        wobbleSpeed: 0.01 + Math.random() * 0.012,
        scale: 1,
        popped: false,
        respawnTimer: 0
      });
    });
  }

  handleClick(cx, cy) {
    for (let i = this.dots.length - 1; i >= 0; i--) {
      const dot = this.dots[i];
      if (dot.popped) continue;

      const dist = Math.hypot(cx - dot.x, cy - dot.y);
      if (dist <= dot.radius * 1.3) {
        this.popDot(dot);
        break;
      }
    }
  }

  popDot(dot) {
    dot.popped = true;
    dot.respawnTimer = 160; // Respawns gently after ~2.5 seconds

    if (window.AudioEngine && typeof window.AudioEngine.playPopSound === 'function') {
      window.AudioEngine.playPopSound();
    }

    // Spawn subtle pop particles with matching color
    const count = 8;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i + (Math.random() * 0.4 - 0.2);
      const speed = 2 + Math.random() * 3;
      this.particles.push({
        x: dot.x,
        y: dot.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 4 + Math.random() * 4,
        color: dot.colorHex,
        alpha: 1,
        life: 25 + Math.random() * 15
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw floating polka dots using authentic PNG assets
    for (let i = 0; i < this.dots.length; i++) {
      const dot = this.dots[i];

      if (dot.popped) {
        dot.respawnTimer--;
        if (dot.respawnTimer <= 0) {
          dot.popped = false;
          dot.scale = 0;
          if (Math.random() > 0.5) {
            dot.x = Math.random() > 0.5 ? dot.baseRadius : this.width - dot.baseRadius;
            dot.y = Math.random() * this.height;
          } else {
            dot.x = Math.random() * this.width;
            dot.y = Math.random() > 0.5 ? dot.baseRadius : this.height - dot.baseRadius;
          }
        }
        continue;
      }

      if (dot.scale < 1) {
        dot.scale += 0.05;
        if (dot.scale > 1) dot.scale = 1;
      }

      // Gentle floating wobble
      dot.wobbleOffset += dot.wobbleSpeed;
      dot.x += Math.sin(dot.wobbleOffset) * 0.16 + dot.vx;
      dot.y += Math.cos(dot.wobbleOffset * 0.8) * 0.16 + dot.vy;

      // Soft boundary bounce
      const curRadius = dot.baseRadius * dot.scale;
      const minX = curRadius;
      const maxX = this.width - curRadius;
      const minY = curRadius;
      const maxY = this.height - curRadius;

      if (dot.x <= minX) {
        dot.x = minX;
        dot.vx = Math.abs(dot.vx);
      } else if (dot.x >= maxX) {
        dot.x = maxX;
        dot.vx = -Math.abs(dot.vx);
      }

      if (dot.y <= minY) {
        dot.y = minY;
        dot.vy = Math.abs(dot.vy);
      } else if (dot.y >= maxY) {
        dot.y = maxY;
        dot.vy = -Math.abs(dot.vy);
      }

      // Mouse repulsion interaction
      if (this.mouse.active) {
        const dx = dot.x - this.mouse.x;
        const dy = dot.y - this.mouse.y;
        const dist = Math.hypot(dx, dy);
        const minDist = curRadius + 50;

        if (dist < minDist && dist > 0) {
          const force = (minDist - dist) / minDist;
          dot.vx += (dx / dist) * force * 2.8;
          dot.vy += (dy / dist) * force * 2.8;

          const curSpeed = Math.hypot(dot.vx, dot.vy);
          if (curSpeed > 4.0) {
            dot.vx = (dot.vx / curSpeed) * 4.0;
            dot.vy = (dot.vy / curSpeed) * 4.0;
          }
        }
      }

      // Draw authentic textured polka dot image without modifying its natural shape
      const img = this.images[dot.type];
      if (img && img.complete && img.naturalWidth > 0) {
        const drawSize = curRadius * 2 * this.DOT_DRAW_RATIO;
        this.ctx.drawImage(
          img,
          dot.x - drawSize / 2,
          dot.y - drawSize / 2,
          drawSize,
          drawSize
        );
      }
    }

    // 2. Draw popping particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life--;
      p.alpha = Math.max(0, p.life / 30);

      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * p.alpha, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fill();
      this.ctx.restore();
    }

    requestAnimationFrame(this.animate);
  }
}

// Global initialization
window.addEventListener('DOMContentLoaded', () => {
  window.polkaEngine = new PolkaDotEngine('polka-canvas');
});
