// Typing animation
const typedText = document.querySelector(".typed-text");
const cursor = document.querySelector(".cursor");
const words = ["Shohjahon Atayev", "Frontend Developer", "JavaScript Dasturchi", "Creative Coder"];
let i = 0, j = 0, deleting = false;

function type() {
  const word = words[i];
  typedText.textContent = word.substring(0, j);
  j += deleting ? -1 : 1;

  if (!deleting && j === word.length + 3) deleting = true;
  else if (deleting && j === 0) {
    deleting = false;
    i = (i + 1) % words.length;
  }
  setTimeout(type, deleting ? 80 : 140);
}
type();

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add("visible");
  });
});

// Skill bar fill
const bars = document.querySelectorAll(".bar-fill");
window.addEventListener("scroll", () => {
  bars.forEach(bar => {
    if (bar.getBoundingClientRect().top < window.innerHeight - 50)
      bar.style.width = bar.dataset.fill;
  });
});

// Animated background (stars + particles)
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = Array(200).fill().map(() => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: Math.random() * 2 + 0.5,
  dx: (Math.random() - 0.5) * 0.6,
  dy: (Math.random() - 0.5) * 0.6
}));

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,229,255,0.8)";
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > innerWidth) p.dx *= -1;
    if (p.y < 0 || p.y > innerHeight) p.dy *= -1;
  });
  requestAnimationFrame(draw);
}
draw();
