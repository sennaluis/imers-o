/* ===================================================== */
/* REVEAL AO ROLAR */
/* ===================================================== */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const trigger = window.innerHeight * 0.86;

  reveals.forEach((element, index) => {
    const top = element.getBoundingClientRect().top;

    if (top < trigger) {
      element.style.transitionDelay = `${index * 0.05}s`;
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ===================================================== */
/* PARALLAX LEVE */
/* ===================================================== */
const parallaxItems = document.querySelectorAll(".parallax");

function applyParallax() {
  const scrollY = window.pageYOffset;

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.speed) || 0.08;
    item.style.transform = `translateY(${scrollY * speed}px)`;
  });
}

window.addEventListener("scroll", applyParallax);
window.addEventListener("load", applyParallax);

/* ===================================================== */
/* MENU MOBILE */
/* ===================================================== */
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});

document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});

/* ===================================================== */
/* FORMULÁRIO */
/* ===================================================== */
const form = document.getElementById("formInscricao");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (!email) {
    formMessage.textContent = "Digite um e-mail válido.";
    return;
  }

  formMessage.textContent = "Inscrição enviada com sucesso.";
  emailInput.value = "";
});

/* ===================================================== */
/* HEADER DINÂMICO */
/* ===================================================== */
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    header.style.boxShadow = "0 14px 40px rgba(0, 0, 0, 0.28)";
    header.style.background = "rgba(4, 6, 12, 0.50)";
  } else {
    header.style.boxShadow = "none";
    header.style.background = "rgba(4, 6, 12, 0.34)";
  }
});

/* ===================================================== */
/* CURSOR GLOW */
/* ===================================================== */
const cursorGlow = document.getElementById("cursorGlow");

window.addEventListener("mousemove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
  cursorGlow.style.opacity = "1";
});

window.addEventListener("mouseout", () => {
  cursorGlow.style.opacity = "0";
});

/* ===================================================== */
/* PARTÍCULAS */
/* ===================================================== */
const particlesContainer = document.getElementById("particles");

function createParticles() {
  const total = 22;

  for (let i = 0; i < total; i++) {
    const particle = document.createElement("span");
    particle.classList.add("particle");

    const size = Math.random() * 2 + 1;
    const left = Math.random() * 100;
    const delay = Math.random() * 12;
    const duration = Math.random() * 10 + 12;
    const opacity = Math.random() * 0.5 + 0.15;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.bottom = `-${Math.random() * 20}px`;
    particle.style.opacity = opacity;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    particlesContainer.appendChild(particle);
  }
}

createParticles();