// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  // reveal browser frames with stagger
  const frames = document.querySelectorAll('.browser-frame');
  frames.forEach((frame, i) => {
    setTimeout(() => frame.classList.add('show'), 600 + i * 450);
  });

  // PARTICLES CANVAS SETUP
  const canvas = document.getElementById('particles');
  if (!canvas) return; // safe guard
  const ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) return; // browser doesn't support canvas 2d

  let particles = [];
  const PARTICLE_COUNT = Math.max(40, Math.floor(window.innerWidth / 30));

  function init() {
    // size canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // generate particles
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.6,
        speedX: (Math.random() - 0.5) * 0.6,
        speedY: (Math.random() - 0.5) * 0.6,
        color: Math.random() > 0.5 ? '#6d28d9' : '#0ea5e9',
        alpha: 0.35 + Math.random() * 0.5
      });
    }
  }

  function updateAndDraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // subtle radial vignette glow behind the card
    const grd = ctx.createRadialGradient(canvas.width * 0.5, canvas.height * 0.35, 0, canvas.width * 0.5, canvas.height * 0.35, Math.max(canvas.width, canvas.height) * 0.6);
    grd.addColorStop(0, 'rgba(109,40,217,0.06)');
    grd.addColorStop(1, 'rgba(14,165,233,0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.closePath();
      ctx.globalAlpha = 1;

      p.x += p.speedX;
      p.y += p.speedY;

      // bounce within viewport
      if (p.x < -10 || p.x > canvas.width + 10) p.speedX *= -1;
      if (p.y < -10 || p.y > canvas.height + 10) p.speedY *= -1;
    });

    requestAnimationFrame(updateAndDraw);
  }

  // init and run
  init();
  updateAndDraw();
  window.addEventListener('resize', () => {
    // re-init on resize for crispness
    init();
  });
});
