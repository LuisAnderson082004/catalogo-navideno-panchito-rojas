/**
 * Nieve navideña permanente + estrellas doradas parpadeantes en Canvas
 * Siempre activa y optimizada para fluidez en celulares.
 */
(() => {
  const canvas = document.getElementById("snowCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let animId = null;
  let lastTime = 0;

  function getParticleCount() {
    return window.innerWidth < 640 ? 34 : 68;
  }

  function createParticle(startAtTop = false) {
    const isGold = Math.random() < 0.28;
    const depth = 0.5 + Math.random() * 0.9;
    return {
      x: Math.random() * width,
      y: startAtTop ? -14 : Math.random() * height,
      r: isGold ? (1.4 + Math.random() * 2.2) : (1.5 + Math.random() * 3.0) * depth,
      speedY: (isGold ? 20 : 26 + Math.random() * 32) * depth,
      drift: (Math.random() - 0.5) * 18,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 2 + Math.random() * 3,
      baseAlpha: isGold ? 0.42 + Math.random() * 0.45 : 0.35 + Math.random() * 0.48,
      gold: isGold
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = getParticleCount();
    if (particles.length !== targetCount) {
      particles = Array.from({ length: targetCount }, () => createParticle(false));
    }
  }

  function tick(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += dt * p.twinkleSpeed;
      p.y += p.speedY * dt;
      p.x += (Math.sin(p.phase * 0.7) * 14 + p.drift) * dt;

      if (p.y > height + 16) {
        particles[i] = createParticle(true);
        continue;
      }
      if (p.x > width + 16) p.x = -12;
      if (p.x < -16) p.x = width + 12;

      const twinkle = p.gold ? 0.55 + 0.45 * Math.sin(p.phase) : 1;
      const alpha = p.baseAlpha * twinkle;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(253, 230, 138, ${alpha})`
        : `rgba(255, 255, 255, ${alpha})`;
      ctx.fill();
    }

    animId = window.requestAnimationFrame(tick);
  }

  function start() {
    if (animId) window.cancelAnimationFrame(animId);
    lastTime = 0;
    animId = window.requestAnimationFrame(tick);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
      }
    } else {
      start();
    }
  });

  window.addEventListener("resize", resize, { passive: true });
  resize();
  start();
})();
