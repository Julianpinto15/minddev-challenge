// Registro de GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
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

// Animaciones del Hero
gsap.to(".hero h1", {
  opacity: 1,
  y: 0,
  duration: 1,
  delay: 0.3,
  ease: "power3.out",
});

gsap.to(".hero p", {
  opacity: 1,
  y: 0,
  duration: 1,
  delay: 0.5,
  ease: "power3.out",
});

gsap.to(".hero-btn", {
  opacity: 1,
  y: 0,
  duration: 1,
  delay: 0.7,
  ease: "power3.out",
});

// Animaciones de las cards con ScrollTrigger
gsap.utils.toArray(".card").forEach((card, index) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    delay: index * 0.2,
    ease: "power3.out",
  });
});

// Animación del formulario
gsap.from("form", {
  scrollTrigger: {
    trigger: "form",
    start: "top 80%",
  },
  opacity: 0,
  y: 50,
  duration: 1,
  ease: "power3.out",
});

// Smooth scroll al hacer clic en "Ver más"
document.getElementById("verMasBtn").addEventListener("click", () => {
  document.getElementById("servicios").scrollIntoView({
    behavior: "smooth",
  });
});

// Validación del formulario con SweetAlert2
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  // Validar campos vacíos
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

  // Validar formato de correo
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

  // Éxito
  Swal.fire({
    icon: "success",
    title: "¡Mensaje enviado!",
    text: "Gracias por contactarnos, te responderemos pronto.",
    background: "#1a1f3a",
    color: "#fff",
    confirmButtonColor: "#00aaff",
  });

  // Limpiar formulario
  document.getElementById("contactForm").reset();
});

// Animación de entrada del header al hacer scroll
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
