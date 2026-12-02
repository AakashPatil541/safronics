// IMPORTANT: Replace this with the company's WhatsApp number in international format.
 // Example India: "919876543210" (country code + number, digits only; no +, spaces or dashes).
const WHATSAPP_NUMBER = "7204993119";

const waUrl = (message = "Hello Safronics Prime BPO LLP, I would like to discuss your services.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("whatsappFloat").href = waUrl();

const form = document.getElementById("leadForm");
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    "Hello Safronics Prime BPO LLP,",
    "",
    `Name: ${data.get("name")}`,
    `Business email: ${data.get("email")}`,
    `Interested service: ${data.get("service")}`,
    `Requirement: ${data.get("message") || "I would like to discuss my requirements."}`
  ].join("\n");
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please configure the WhatsApp number in js/main.js before using this form.");
    return;
  }
  window.open(waUrl(message), "_blank", "noopener");
});

// Responsive horizontal slider with dots and previous/next controls.
const track = document.querySelector(".slides-track");
const slides = [...document.querySelectorAll(".highlight-slide")];
const dots = document.querySelector(".slider-dots");
let current = 0;
function visibleSlides() { return window.innerWidth <= 700 ? 1 : window.innerWidth <= 950 ? 2 : 3; }
function maxIndex() { return Math.max(0, slides.length - visibleSlides()); }
function renderSlider() {
  current = Math.min(current, maxIndex());
  const gap = 16;
  const slideWidth = slides[0].getBoundingClientRect().width + gap;
  track.style.transform = `translateX(${-current * slideWidth}px)`;
  [...dots.children].forEach((dot, i) => dot.classList.toggle("active", i === current));
}
for (let i = 0; i <= maxIndex(); i++) {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Go to slide group ${i + 1}`);
  dot.addEventListener("click", () => { current = i; renderSlider(); });
  dots.appendChild(dot);
}
document.querySelector(".slide-prev").addEventListener("click", () => { current = current > 0 ? current - 1 : maxIndex(); renderSlider(); });
document.querySelector(".slide-next").addEventListener("click", () => { current = current < maxIndex() ? current + 1 : 0; renderSlider(); });
window.addEventListener("resize", renderSlider);
renderSlider();
