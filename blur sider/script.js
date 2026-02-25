// ===== BLUR SLIDER — script.js =====

const cards = document.querySelectorAll(".card");
const track = document.getElementById("track");
const bg = document.getElementById("bg-blur");
const dotsContainer = document.getElementById("dots");

const CARD_WIDTH = () => cards[0].offsetWidth; // responsive
const CARD_GAP = 50; // must match CSS --card-gap

let currentIndex = 0;
let isAnimating = false;

// ─── Build Dot Navigation ─────────────────────────────────────
cards.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.classList.add("dot");
  dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goTo(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// ─── Go To Specific Slide ─────────────────────────────────────
function goTo(index) {
  if (isAnimating || index === currentIndex) return;
  isAnimating = true;
  currentIndex = index;
  updateHero();
  setTimeout(() => {
    isAnimating = false;
  }, 800);
}

// ─── Move Forward / Backward ──────────────────────────────────
function move(direction) {
  let next = currentIndex + direction;

  // Wrap around
  if (next < 0) next = cards.length - 1;
  if (next >= cards.length) next = 0;

  goTo(next);
}

// ─── Update Hero State ────────────────────────────────────────
function updateHero() {
  const offsetPx = currentIndex * -(CARD_WIDTH() + CARD_GAP);
  track.style.transform = `translateX(${offsetPx}px)`;

  cards.forEach((card, i) => {
    const isActive = i === currentIndex;
    card.classList.toggle("active", isActive);

    if (isActive) {
      const color = card.getAttribute("data-color") || "#764ba2";
      bg.style.backgroundColor = color;
      bg.style.boxShadow = `0 0 120px 40px ${color}55`;
    }
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

// ─── Keyboard Navigation ──────────────────────────────────────
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") move(-1);
  if (e.key === "ArrowRight") move(1);
});

// ─── Touch / Swipe Support ────────────────────────────────────
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  },
  { passive: true },
);

document.addEventListener(
  "touchend",
  (e) => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    const dy = Math.abs(touchStartY - e.changedTouches[0].clientY);

    // Only trigger horizontal swipe (not vertical scroll)
    if (Math.abs(dx) > 50 && dy < 40) {
      move(dx > 0 ? 1 : -1);
    }
  },
  { passive: true },
);

// ─── Mobile Menu Toggle ───────────────────────────────────────
function toggleMenu() {
  const nav = document.querySelector(".nav-links");
  nav.classList.toggle("open");
}

// ─── Auto-play (optional, 5s interval) ───────────────────────
let autoPlay = setInterval(() => move(1), 5000);

// Pause auto-play on hover or touch
const sliderWrapper = document.querySelector(".slider-wrapper");
if (sliderWrapper) {
  sliderWrapper.addEventListener("mouseenter", () => clearInterval(autoPlay));
  sliderWrapper.addEventListener("mouseleave", () => {
    autoPlay = setInterval(() => move(1), 5000);
  });
}

// ─── Init ─────────────────────────────────────────────────────
updateHero();
