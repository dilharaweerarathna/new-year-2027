// Lightweight decorative fireworks using Canvas.
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, particles = [], lastBurst = 0, animationId;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  function burst(x, y) {
    const colours = ['#ffd700', '#ff70d5', '#7dd3fc', '#ffffff', '#b99aff'];
    for (let i = 0; i < 42; i++) {
      const angle = Math.PI * 2 * i / 42;
      const speed = 1.1 + Math.random() * 2.4;
      particles.push({x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 55 + Math.random() * 25, age: 0, colour: colours[Math.floor(Math.random() * colours.length)]});
    }
  }
  function animate(time) {
    ctx.clearRect(0, 0, width, height);
    if (time - lastBurst > 1900) {
      burst(width * (.18 + Math.random() * .64), height * (.12 + Math.random() * .38));
      lastBurst = time;
    }
    particles = particles.filter(p => p.age < p.life);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .012; p.age++;
      ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
      ctx.fillStyle = p.colour;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.7, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    animationId = requestAnimationFrame(animate);
  }
  resize();
  window.addEventListener('resize', resize);
  if (!reduceMotion) animationId = requestAnimationFrame(animate);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(animationId);
    else if (!reduceMotion) animationId = requestAnimationFrame(animate);
  });
  document.addEventListener('newYearReached', () => {
    for (let i = 0; i < 5; i++) burst(width * (.15 + Math.random() * .7), height * (.1 + Math.random() * .4));
  });
});
