// ===== CONFIGURACIÓN =====
const CONFIG = {
  emailjs: {
    publicKey: "rBThFLmczEruHNUCo",
    serviceId: "service_7xjwn4e",
    templateId: "template_ldv4uth",
    recipientEmail: "jpdesarrollo808@gmail.com",
  },
  timings: {
    preloaderDelay: 1000,
    fadeOutDuration: 300,
    cursorFollowDelay: 50, // Reducido para más fluidez
  },
  animations: {
    heroDelay: 1.5,
    heroStagger: 0.2,
    cardStagger: 0.2,
  },
  breakpoints: {
    desktop: 1024,
  },
  scroll: {
    hideThreshold: 100,
  },
  lenis: {
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
  },
};

// ===== MÓDULO: LENIS SMOOTH SCROLL =====
const LenisModule = {
  lenis: null,

  init() {
    // Agregar clases necesarias al HTML
    document.documentElement.classList.add("lenis", "lenis-smooth");

    this.lenis = new Lenis(CONFIG.lenis);
    this.setupRAF();
    this.integrateWithGSAP();
  },

  setupRAF() {
    const raf = (time) => {
      this.lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  },

  integrateWithGSAP() {
    this.lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  },

  scrollTo(target) {
    this.lenis.scrollTo(target, { duration: 1.5 });
  },
};

// ===== MÓDULO: EMAIL SERVICE =====
const EmailService = {
  init() {
    emailjs.init(CONFIG.emailjs.publicKey);
  },

  async sendMessage(formData) {
    const templateParams = {
      name: formData.nombre,
      email: formData.correo,
      message: formData.mensaje,
      title: "Nuevo mensaje desde la web",
      to_email: CONFIG.emailjs.recipientEmail,
      time: new Date().toLocaleString(),
    };

    return emailjs.send(
      CONFIG.emailjs.serviceId,
      CONFIG.emailjs.templateId,
      templateParams
    );
  },
};

// ===== MÓDULO: PRELOADER =====
const PreloaderModule = {
  elements: {
    preloader: null,
    loader: null,
  },

  init() {
    this.elements.preloader = document.getElementById("preloader");
    this.elements.loader = document.getElementById("loader");
    this.setupEventListeners();
  },

  setupEventListeners() {
    window.addEventListener("load", () => this.hide());
  },

  hide() {
    const { loader, preloader } = this.elements;
    const { preloaderDelay, fadeOutDuration } = CONFIG.timings;

    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        preloader.style.opacity = "0";
        setTimeout(() => {
          preloader.style.display = "none";
        }, fadeOutDuration);
      }, fadeOutDuration);
    }, preloaderDelay);
  },
};

// ===== MÓDULO: MENU DE NAVEGACIÓN =====
const NavigationModule = {
  elements: {
    hamburger: null,
    nav: null,
    body: document.body,
    navLinks: [],
  },

  init() {
    this.elements.hamburger = document.querySelector(".bars__menu");
    this.elements.nav = document.querySelector(".nav");
    this.elements.navLinks = document.querySelectorAll(".nav a");
    this.setupEventListeners();
  },

  setupEventListeners() {
    this.elements.hamburger?.addEventListener("click", () => this.toggle());
    this.elements.navLinks.forEach((link) => {
      link.addEventListener("click", () => this.close());
    });
  },

  toggle() {
    this.elements.hamburger.classList.toggle("active");
    this.elements.nav.classList.toggle("active");
    this.elements.body.classList.toggle("no-scroll");
  },

  close() {
    this.elements.hamburger.classList.remove("active");
    this.elements.nav.classList.remove("active");
    this.elements.body.classList.remove("no-scroll");
  },
};

// ===== MÓDULO: CURSOR PERSONALIZADO =====
const CursorModule = {
  elements: {
    cursor: null,
    cursorFollower: null,
  },
  currentX: 0,
  currentY: 0,
  targetX: 0,
  targetY: 0,

  isDesktop() {
    return window.innerWidth >= CONFIG.breakpoints.desktop;
  },

  init() {
    if (!this.isDesktop()) return;

    this.elements.cursor = document.querySelector(".cursor");
    this.elements.cursorFollower = document.querySelector(".cursor-follower");
    this.setupEventListeners();
    this.animate();
  },

  setupEventListeners() {
    document.addEventListener("mousemove", (e) => this.handleMouseMove(e));
  },

  handleMouseMove(e) {
    this.targetX = e.clientX;
    this.targetY = e.clientY;
  },

  animate() {
    // Interpolación suave para el cursor principal
    this.currentX += (this.targetX - this.currentX) * 0.3;
    this.currentY += (this.targetY - this.currentY) * 0.3;

    this.elements.cursor.style.transform = `translate(${this.currentX}px, ${this.currentY}px)`;
    this.elements.cursorFollower.style.transform = `translate(${this.currentX}px, ${this.currentY}px)`;

    requestAnimationFrame(() => this.animate());
  },
};

// ===== MÓDULO: ANIMACIONES GSAP =====
const AnimationModule = {
  init() {
    gsap.registerPlugin(ScrollTrigger);
    this.animateHero();
    this.animateCards();
    this.animateForm();
  },

  animateHero() {
    const { heroDelay, heroStagger } = CONFIG.animations;
    const baseConfig = {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
    };

    gsap.to(".hero h1", { ...baseConfig, delay: heroDelay });
    gsap.to(".hero p", { ...baseConfig, delay: heroDelay + heroStagger });
    gsap.to(".hero-btn", {
      ...baseConfig,
      delay: heroDelay + heroStagger * 2,
    });
  },

  animateCards() {
    const cards = gsap.utils.toArray(".card");
    const { cardStagger } = CONFIG.animations;

    cards.forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: index * cardStagger,
        ease: "power3.out",
      });
    });
  },

  animateForm() {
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
  },
};

// ===== MÓDULO: SCROLL SUAVE =====
const SmoothScrollModule = {
  init() {
    this.setupEventListeners();
  },

  setupEventListeners() {
    const verMasBtn = document.getElementById("verMasBtn");
    verMasBtn?.addEventListener("click", () => this.scrollToServices());
  },

  scrollToServices() {
    const serviciosSection = document.getElementById("servicios");
    if (serviciosSection) {
      LenisModule.scrollTo(serviciosSection);
    }
  },
};

// ===== MÓDULO: VALIDACIÓN DE FORMULARIO =====
const FormValidationModule = {
  validateEmail(email) {
    return email.includes("@");
  },

  validateRequired(value) {
    return value.trim().length > 0;
  },

  validate(formData) {
    if (
      !this.validateRequired(formData.nombre) ||
      !this.validateRequired(formData.correo) ||
      !this.validateRequired(formData.mensaje)
    ) {
      return {
        isValid: false,
        error: {
          icon: "error",
          title: "¡Campos incompletos!",
          text: "Por favor completa todos los campos del formulario.",
        },
      };
    }

    if (!this.validateEmail(formData.correo)) {
      return {
        isValid: false,
        error: {
          icon: "warning",
          title: "Correo inválido",
          text: "Asegúrate de ingresar un correo electrónico válido.",
        },
      };
    }

    return { isValid: true };
  },
};

// ===== MÓDULO: NOTIFICACIONES =====
const NotificationModule = {
  baseConfig: {
    background: "#1a1f3a",
    color: "#fff",
    confirmButtonColor: "#00aaff",
  },

  showError(config) {
    Swal.fire({ ...this.baseConfig, ...config });
  },

  showLoading() {
    Swal.fire({
      title: "Enviando...",
      text: "Por favor espera un momento.",
      didOpen: () => Swal.showLoading(),
      ...this.baseConfig,
      allowOutsideClick: false,
    });
  },

  showSuccess() {
    Swal.fire({
      icon: "success",
      title: "¡Mensaje enviado!",
      text: "Gracias por contactarnos, te responderemos pronto.",
      ...this.baseConfig,
    });
  },

  showSendError() {
    Swal.fire({
      icon: "error",
      title: "Error al enviar",
      text: "Hubo un problema al enviar tu mensaje. Intenta nuevamente.",
      ...this.baseConfig,
    });
  },
};

// ===== MÓDULO: FORMULARIO DE CONTACTO =====
const ContactFormModule = {
  elements: {
    form: null,
  },

  init() {
    this.elements.form = document.getElementById("contactForm");
    this.setupEventListeners();
  },

  setupEventListeners() {
    this.elements.form?.addEventListener("submit", (e) => this.handleSubmit(e));
  },

  getFormData() {
    return {
      nombre: document.getElementById("nombre").value.trim(),
      correo: document.getElementById("correo").value.trim(),
      mensaje: document.getElementById("mensaje").value.trim(),
    };
  },

  async handleSubmit(e) {
    e.preventDefault();

    const formData = this.getFormData();
    const validation = FormValidationModule.validate(formData);

    if (!validation.isValid) {
      NotificationModule.showError(validation.error);
      return;
    }

    NotificationModule.showLoading();

    try {
      await EmailService.sendMessage(formData);
      NotificationModule.showSuccess();
      this.elements.form.reset();
    } catch (error) {
      console.error("Error al enviar mensaje:", error);
      NotificationModule.showSendError();
    }
  },
};

// ===== MÓDULO: HEADER SCROLL =====
const HeaderScrollModule = {
  lastScroll: 0,
  elements: {
    header: null,
  },

  init() {
    this.elements.header = document.querySelector("header");
    this.setupEventListeners();
  },

  setupEventListeners() {
    window.addEventListener("scroll", () => this.handleScroll());
  },

  handleScroll() {
    const currentScroll = window.pageYOffset;
    const { hideThreshold } = CONFIG.scroll;

    if (currentScroll > this.lastScroll && currentScroll > hideThreshold) {
      this.hide();
    } else {
      this.show();
    }

    this.lastScroll = currentScroll;
  },

  hide() {
    this.elements.header.style.transform = "translateY(-100%)";
  },

  show() {
    this.elements.header.style.transform = "translateY(0)";
  },
};

// ===== INICIALIZACIÓN DE LA APLICACIÓN =====
class App {
  static init() {
    EmailService.init(); // Configurar EmailJS
    LenisModule.init(); // Iniciar smooth scroll
    PreloaderModule.init(); // Configurar preloader
    NavigationModule.init(); // Configurar menú
    CursorModule.init(); // Cursor personalizado
    AnimationModule.init(); // Animaciones GSAP
    SmoothScrollModule.init(); // Scroll del botón hero
    ContactFormModule.init(); // Formulario
    HeaderScrollModule.init(); // Comportamiento header
  }
}

// Esperar a que el DOM esté listo
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => App.init());
} else {
  App.init();
}
