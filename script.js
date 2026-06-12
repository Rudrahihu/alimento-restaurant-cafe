const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cursorGlow = document.querySelector(".cursor-glow");
const hero = document.querySelector(".hero");
const heroBg = document.querySelector(".hero-bg");

if (!reducedMotion) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;

    if (hero.matches(":hover")) {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      heroBg.style.transform = `scale(1.07) translate(${x * -9}px, ${y * -7}px)`;

      document.querySelectorAll("[data-depth]").forEach((item) => {
        const depth = Number(item.dataset.depth);
        item.style.transform = `translate3d(${x * 18 * depth}px, ${y * 14 * depth}px, 0)`;
      });
    }
  });

  hero.addEventListener("pointerleave", () => {
    heroBg.style.transform = "scale(1.03)";
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
  revealObserver.observe(item);
});

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -8}deg) rotateY(${x * 10}deg) translateZ(8px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

window.addEventListener("scroll", () => {
  if (reducedMotion) return;
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight * 1.2) {
    heroBg.style.top = `${scrolled * 0.12}px`;
  }
}, { passive: true });
