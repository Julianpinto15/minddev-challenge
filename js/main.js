// ===== INICIALIZAR EMAILJS =====
(function () {
  emailjs.init("rBThFLmczEruHNUCo"); // Reemplaza con tu Public Key de EmailJS
})();

// ===== PRELOADER =====
window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.opacity = "0";
      setTimeout(() => {
        preloader.style.display = "none";
      }, 300);
    }, 300);
  }, 1000);
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector(".bars__menu");
const nav = document.querySelector(".nav");
const body = document.body;
const navLinks = document.querySelectorAll(".nav a");

function toggleMenu() {
  hamburger.classList.toggle("active");
  nav.classList.toggle("active");
  body.classList.toggle("no-scroll");
}

function closeMenu() {
  hamburger.classList.remove("active");
  nav.classList.remove("active");
  body.classList.remove("no-scroll");
}

hamburger.addEventListener("click", toggleMenu);
navLinks.forEach((link) => link.addEventListener("click", closeMenu));

// ===== GSAP ANIMATIONS =====
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor (solo desktop)
if (window.innerWidth >= 1024) {
  const cursor = document.querySelector(".cursor");
  const cursorFollower = document.querySelector(".cursor-follower");

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    setTimeout(() => {
      cursorFollower.style.left = e.clientX + "px";
      cursorFollower.style.top = e.clientY + "px";
    }, 100);
  });
}

// Hero animations
gsap.to(".hero h1", {
  opacity: 1,
  y: 0,
  duration: 1,
  delay: 1.5,
  ease: "power3.out",
});
gsap.to(".hero p", {
  opacity: 1,
  y: 0,
  duration: 1,
  delay: 1.7,
  ease: "power3.out",
});
gsap.to(".hero-btn", {
  opacity: 1,
  y: 0,
  duration: 1,
  delay: 1.9,
  ease: "power3.out",
});

// Cards animations
gsap.utils.toArray(".card").forEach((card, index) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    delay: index * 0.2,
    ease: "power3.out",
  });
});

// Form animation
gsap.from("form", {
  scrollTrigger: { trigger: "form", start: "top 80%" },
  opacity: 0,
  y: 50,
  duration: 1,
  ease: "power3.out",
});

// ===== SMOOTH SCROLL =====
document.getElementById("verMasBtn").addEventListener("click", () => {
  document.getElementById("servicios").scrollIntoView({ behavior: "smooth" });
});

// ===== FORM VALIDATION + EMAILJS =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  if (!nombre || !correo || !mensaje) {
    Swal.fire({
      icon: "error",
      title: "¡Campos incompletos!",
      text: "Por favor completa todos los campos del formulario.",
      background: "#1a1f3a",
      color: "#fff",
      confirmButtonColor: "#00aaff",
    });
    return;
  }

  if (!correo.includes("@")) {
    Swal.fire({
      icon: "warning",
      title: "Correo inválido",
      text: "Asegúrate de ingresar un correo electrónico válido.",
      background: "#1a1f3a",
      color: "#fff",
      confirmButtonColor: "#00aaff",
    });
    return;
  }

  Swal.fire({
    title: "Enviando...",
    text: "Por favor espera un momento.",
    didOpen: () => Swal.showLoading(),
    background: "#1a1f3a",
    color: "#fff",
    allowOutsideClick: false,
  });

  // ===== ENVÍO EMAILJS =====
  emailjs
    .send("service_7xjwn4e", "template_ldv4uth", {
      name: nombre,
      email: correo,
      message: mensaje,
      title: "Nuevo mensaje desde la web",
      to_email: "jpdesarrollo808@gmail.com",
      time: new Date().toLocaleString(),
    })
    .then(() => {
      Swal.fire({
        icon: "success",
        title: "¡Mensaje enviado!",
        text: "Gracias por contactarnos, te responderemos pronto.",
        background: "#1a1f3a",
        color: "#fff",
        confirmButtonColor: "#00aaff",
      });
      document.getElementById("contactForm").reset();
    })
    .catch((error) => {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Error al enviar",
        text: "Hubo un problema al enviar tu mensaje. Intenta nuevamente.",
        background: "#1a1f3a",
        color: "#fff",
        confirmButtonColor: "#00aaff",
      });
    });
});

// ===== HEADER HIDE ON SCROLL =====
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll && currentScroll > 100) {
    header.style.transform = "translateY(-100%)";
  } else {
    header.style.transform = "translateY(0)";
  }

  lastScroll = currentScroll;
});
