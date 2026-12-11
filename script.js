const navbar = document.querySelector("#navbar");
const hamburger = document.querySelector("#hamburger");
const mobileMenu = document.querySelector("#mobileMenu");
const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".dot"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentSlide = 0;
let autoTimer;

function setMenuOpen(isOpen) {
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
  hamburger.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  mobileMenu.classList.toggle("open", isOpen);
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
}

hamburger.addEventListener("click", () => {
  setMenuOpen(hamburger.getAttribute("aria-expanded") !== "true");
});

mobileMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  slides[currentSlide].setAttribute("aria-hidden", "true");
  dots[currentSlide].classList.remove("active");
  dots[currentSlide].setAttribute("aria-current", "false");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  slides[currentSlide].setAttribute("aria-hidden", "false");
  dots[currentSlide].classList.add("active");
  dots[currentSlide].setAttribute("aria-current", "true");
}

function startAuto() {
  if (reducedMotion) return;
  autoTimer = window.setInterval(() => goToSlide(currentSlide + 1), 7500);
}

function resetAuto() {
  window.clearInterval(autoTimer);
  startAuto();
}

document.querySelector("#nextBtn").addEventListener("click", () => {
  goToSlide(currentSlide + 1);
  resetAuto();
});

document.querySelector("#prevBtn").addEventListener("click", () => {
  goToSlide(currentSlide - 1);
  resetAuto();
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    goToSlide(index);
    resetAuto();
  });
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
  const footerTop = document.querySelector("footer").getBoundingClientRect().top;
  const overlap = Math.max(0, window.innerHeight - footerTop);
  document.querySelector(".whatsapp-float").style.bottom = `${26 + overlap}px`;
}, { passive: true });

document.querySelector("#year").textContent = new Date().getFullYear();
startAuto();
