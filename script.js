// Typing animation
const typingText = document.querySelector(".typing");
const words = [
  "Web Developer 💻",
  "Programmer 👨‍💻",
  "ML Enthusiast 🤖",
  "Creative Coder ✨"
];
let i = 0;
let j = 0;
let deleting = false;

function type() {
  if (!deleting && j <= words[i].length) {
    typingText.textContent = words[i].substring(0, j++);
  } else if (deleting && j > 0) {
    typingText.textContent = words[i].substring(0, j--);
  } else if (!deleting && j > words[i].length) {
    deleting = true;
    setTimeout(type, 1000);
    return;
  } else if (deleting && j === 0) {
    deleting = false;
    i = (i + 1) % words.length;
  }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// Floating particle background
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

for (let i = 0; i < 60; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.8,
    dy: (Math.random() - 0.5) * 0.8,
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(99,102,241,0.6)";
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(draw);
}
draw();
