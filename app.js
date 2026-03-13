// --- Sticky nav scroll effect ---
const nav = document.getElementById("site-nav");
window.addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
  },
  { passive: true },
);

// --- Mobile hamburger ---
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("nav-mobile");

hamburger.addEventListener("click", () => {
  const open = hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
});

// Close mobile menu on link click
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileMenu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// --- Scroll reveal ---
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = Array.from(
          entry.target.parentElement.querySelectorAll(".reveal"),
        );
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, idx * 90);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// --- Form submit ---
const form = document.getElementById("interest-form");
const successMsg = document.getElementById("form-success");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.querySelector("#email");
  const fname = form.querySelector("#fname");

  if (!fname.value.trim() || !email.value.includes("@")) {
    email.focus();
    email.style.borderColor = "#E8540A";
    setTimeout(() => (email.style.borderColor = ""), 2000);
    return;
  }

  form.style.display = "none";
  successMsg.style.display = "block";
});

// --- Smooth scroll for nav anchors (redundant with CSS but adds easing fallback) ---
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
