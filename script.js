// ===== Helpers =====
const rand = (min, max) => Math.random() * (max - min) + min;

// ===== Splash Screen Logic =====
const splash = document.getElementById("splash");
const app = document.getElementById("app");
const enterBtn = document.getElementById("enterBtn");
const skipBtn = document.getElementById("skipBtn");

function hideSplash() {
  if (!splash || !app) return;
  splash.classList.remove("splash--show");
  splash.setAttribute("aria-hidden", "true");
  app.classList.remove("app--hidden");
  app.classList.add("app--show");
  document.body.style.overflow = "";
}

function showSplash() {
  if (!splash || !app) return;
  splash.classList.add("splash--show");
  splash.setAttribute("aria-hidden", "false");
  app.classList.add("app--hidden");
  document.body.style.overflow = "hidden";
}

showSplash();
setTimeout(hideSplash, 6400);
enterBtn?.addEventListener("click", hideSplash);
skipBtn?.addEventListener("click", hideSplash);

// ===== Floating Hearts Background =====
const heartsLayer = document.getElementById("heartsLayer");

function createHeart() {
  if (!heartsLayer) return;

  const heart = document.createElement("div");
  heart.className = "heart";

  const left = rand(0, 100);
  const size = rand(10, 28);
  const duration = rand(4, 9);
  const delay = rand(0, 1.5);

  // Pink/white friendly colors
  const palette = ["#ff3d8d", "#ff3d8d", "#ffffff"];
  const color = palette[Math.floor(rand(0, palette.length))];

  heart.style.left = `${left}vw`;
  heart.style.bottom = `-30px`;
  heart.style.width = `${size}px`;
  heart.style.height = `${size}px`;
  heart.style.background = color;
  heart.style.animationDuration = `${duration}s`;
  heart.style.animationDelay = `${delay}s`;
  heart.style.opacity = `${rand(0.55, 0.95)}`;

  heartsLayer.appendChild(heart);

  const totalLife = (duration + delay) * 1000;
  setTimeout(() => heart.remove(), totalLife + 200);
}

// Lots of hearts
setInterval(() => {
  createHeart();
  if (Math.random() > 0.45) createHeart();
  if (Math.random() > 0.70) createHeart();
}, 220);

// ===== Sparkle Particle Background (Canvas) =====
const canvas = document.getElementById("sparkleCanvas");
const ctx = canvas?.getContext("2d");
let particles = [];
let dpr = Math.max(1, window.devicePixelRatio || 1);

function resizeCanvas() {
  if (!canvas || !ctx) return;

  dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initParticles() {
  const count = Math.floor((window.innerWidth * window.innerHeight) / 14000);
  const total = Math.max(70, count);

  particles = Array.from({ length: total }, () => ({
    x: rand(0, window.innerWidth),
    y: rand(0, window.innerHeight),
    r: rand(0.8, 2.4),
    vx: rand(-0.22, 0.22),
    vy: rand(-0.16, 0.16),
    a: rand(0.25, 0.85),
    tw: rand(0.006, 0.02),
  }));
}

function drawParticles() {
  if (!canvas || !ctx) return;

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.a += Math.sin(Date.now() * p.tw) * 0.002;

    if (p.x < -10) p.x = window.innerWidth + 10;
    if (p.x > window.innerWidth + 10) p.x = -10;
    if (p.y < -10) p.y = window.innerHeight + 10;
    if (p.y > window.innerHeight + 10) p.y = -10;

    ctx.beginPath();
    ctx.globalAlpha = Math.max(0.12, Math.min(0.9, p.a));
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});

// Start canvas effects
resizeCanvas();
initParticles();
drawParticles();

// ===== Card reveal on scroll =====
const revealItems = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("is-visible");
    });
  },
  { threshold: 0.18 }
);
revealItems.forEach((el) => io.observe(el));

// ===== Buttons =====
const startBtn = document.getElementById("startBtn");
const scrollBtn = document.getElementById("scrollBtn");
const memories = document.getElementById("memories");

scrollBtn?.addEventListener("click", () => {
  memories?.scrollIntoView({ behavior: "smooth", block: "start" });
});

startBtn?.addEventListener("click", () => {
  for (let i = 0; i < 22; i++) setTimeout(createHeart, i * 35);
  memories?.scrollIntoView({ behavior: "smooth", block: "start" });

  setTimeout(() => {
    revealItems.forEach((el, i) => {
      setTimeout(() => el.classList.add("is-visible"), i * 90);
    });
  }, 550);
});

// ===== Lightbox / Modal =====
const lightbox = document.getElementById("lightbox");
const lightboxOverlay = document.getElementById("lightboxOverlay");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(imgSrc, caption) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lightboxImg.src = imgSrc;
  lightboxCaption.textContent = caption || "";
  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.getAttribute("data-img");
    const cap = card.getAttribute("data-caption");
    openLightbox(img, cap);
  });
});

lightboxOverlay?.addEventListener("click", closeLightbox);
lightboxClose?.addEventListener("click", closeLightbox);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});
