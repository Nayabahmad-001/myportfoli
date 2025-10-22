// Confetti animation 🎊
function launchConfetti() {
  const duration = 2500;
  const end = Date.now() + duration;
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

// Load external confetti library
const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js';
document.body.appendChild(script);
script.onload = () => {
  setTimeout(launchConfetti, 1800); // 🎉 Trigger after checkmark appears
};

// Subtle fade-in effect for card
window.addEventListener('load', () => {
  document.querySelector('.card').style.opacity = '1';
  document.querySelector('.card').style.transform = 'translateY(0)';
});
