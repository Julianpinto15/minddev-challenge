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
// Este módulo gestiona la animación de carga inicial (preloader) antes de mostrar el sitio.

const PreloaderModule = {
  // Referencias a los elementos HTML usados en el preloader
  elements: {
    preloader: null,
    loader: null,
  },

  // Inicializa el módulo asignando elementos y configurando eventos
  init() {
    this.elements.preloader = document.getElementById("preloader");
    this.elements.loader = document.getElementById("loader");
    this.setupEventListeners();
  },

  // Escucha el evento 'load' del navegador para ocultar el preloader cuando la página esté lista
  setupEventListeners() {
    window.addEventListener("load", () => this.hide());
  },

  // Controla la animación de salida del preloader con retardos y transiciones
  hide() {
    const { loader, preloader } = this.elements;
    const { preloaderDelay, fadeOutDuration } = CONFIG.timings;

    // Espera el tiempo configurado antes de iniciar la animación
    setTimeout(() => {
      loader.style.opacity = "0"; // Desvanece el spinner interno
      setTimeout(() => {
        preloader.style.opacity = "0"; // Desvanece el fondo del preloader
        setTimeout(() => {
          preloader.style.display = "none"; // Finalmente lo oculta del DOM
        }, fadeOutDuration);
      }, fadeOutDuration);
    }, preloaderDelay);
  },
};

// ===== MÓDULO: MENÚ DE NAVEGACIÓN =====
// Controla la apertura y cierre del menú responsive (hamburguesa) y el bloqueo del scroll en móviles.

const NavigationModule = {
  // Referencias a los elementos del DOM necesarios para el menú
  elements: {
    hamburger: null, // Icono del menú tipo hamburguesa
    nav: null, // Contenedor principal del menú de navegación
    body: document.body, // Referencia al <body> para controlar el scroll
    navLinks: [], // Lista de enlaces dentro del menú
  },

  // Inicializa el módulo: obtiene referencias y configura eventos
  init() {
    this.elements.hamburger = document.querySelector(".bars__menu");
    this.elements.nav = document.querySelector(".nav");
    this.elements.navLinks = document.querySelectorAll(".nav a");
    this.setupEventListeners();
  },

  // Asigna los listeners de clic para abrir/cerrar el menú y cerrar al hacer clic en un enlace
  setupEventListeners() {
    this.elements.hamburger?.addEventListener("click", () => this.toggle());
    this.elements.navLinks.forEach((link) => {
      link.addEventListener("click", () => this.close());
    });
  },

  // Alterna el estado del menú (abrir/cerrar)
  toggle() {
    this.elements.hamburger.classList.toggle("active");
    this.elements.nav.classList.toggle("active");
    this.elements.body.classList.toggle("no-scroll"); // Evita que el fondo se desplace al abrir el menú
  },

  // Cierra el menú y restaura el scroll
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
// Gestiona las animaciones principales del sitio utilizando GSAP y ScrollTrigger.
// Mejora la experiencia visual al animar el contenido cuando aparece en pantalla.

const AnimationModule = {
  // Inicializa el módulo y registra el plugin de scroll de GSAP
  init() {
    gsap.registerPlugin(ScrollTrigger);
    this.animateHero(); // Animación de la sección principal (hero)
    this.animateCards(); // Animación de las tarjetas (cards)
    this.animateForm(); // Animación del formulario de contacto
  },

  // Anima el contenido de la sección "hero" con una entrada suave y escalonada
  animateHero() {
    const { heroDelay, heroStagger } = CONFIG.animations; // Configuración global de tiempos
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

  // Aplica animaciones a cada tarjeta conforme el usuario hace scroll
  animateCards() {
    const cards = gsap.utils.toArray(".card");
    const { cardStagger } = CONFIG.animations;

    cards.forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%", // Inicia la animación cuando el card entra al 80% del viewport
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: index * cardStagger, // Pequeño desfase entre cards
        ease: "power3.out",
      });
    });
  },

  // Anima la aparición del formulario al hacer scroll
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
// Gestiona el envío del formulario de contacto, validando los datos
// y comunicándose con el servicio de correo (EmailService).

const ContactFormModule = {
  elements: {
    form: null, // Referencia al formulario principal
  },

  // Inicializa el módulo y configura los eventos necesarios
  init() {
    this.elements.form = document.getElementById("contactForm");
    this.setupEventListeners();
  },

  // Escucha el evento "submit" del formulario
  setupEventListeners() {
    this.elements.form?.addEventListener("submit", (e) => this.handleSubmit(e));
  },

  // Obtiene y limpia los valores ingresados por el usuario
  getFormData() {
    return {
      nombre: document.getElementById("nombre").value.trim(),
      correo: document.getElementById("correo").value.trim(),
      mensaje: document.getElementById("mensaje").value.trim(),
    };
  },

  // Maneja el proceso de envío del formulario
  async handleSubmit(e) {
    e.preventDefault();

    const formData = this.getFormData();
    const validation = FormValidationModule.validate(formData);

    // Si la validación falla, muestra un mensaje de error
    if (!validation.isValid) {
      NotificationModule.showError(validation.error);
      return;
    }

    // Muestra indicador de carga mientras se envía el mensaje
    NotificationModule.showLoading();

    try {
      // Envía el mensaje usando EmailService
      await EmailService.sendMessage(formData);
      NotificationModule.showSuccess(); // Notifica éxito
      this.elements.form.reset(); // Limpia el formulario
    } catch (error) {
      console.error("Error al enviar mensaje:", error);
      NotificationModule.showSendError(); // Notifica error
    }
  },
};

// ===== MÓDULO: HEADER SCROLL =====
// Este módulo controla la visibilidad del header (barra superior) al hacer scroll.
// Si el usuario baja, el header se oculta; si sube, vuelve a mostrarse.

const HeaderScrollModule = {
  // Guarda la última posición del scroll para detectar la dirección (sube o baja)
  lastScroll: 0,

  // Elementos que usará el módulo
  elements: {
    header: null,
  },

  // Inicializa el módulo: obtiene el header del DOM y activa los listeners
  init() {
    this.elements.header = document.querySelector("header");
    this.setupEventListeners();
  },

  // Configura el evento de scroll para ejecutar la lógica cada vez que el usuario se desplaza
  setupEventListeners() {
    window.addEventListener("scroll", () => this.handleScroll());
  },

  // Determina si el usuario está subiendo o bajando y muestra/oculta el header según corresponda
  handleScroll() {
    const currentScroll = window.pageYOffset; // posición actual
    const { hideThreshold } = CONFIG.scroll; // altura mínima antes de ocultar el header

    // Si el usuario baja más allá del umbral, oculta el header
    if (currentScroll > this.lastScroll && currentScroll > hideThreshold) {
      this.hide();
    } else {
      this.show(); // Si sube, vuelve a mostrarlo
    }

    // Actualiza el último valor de scroll
    this.lastScroll = currentScroll;
  },

  // Aplica una transformación CSS para ocultar el header hacia arriba
  hide() {
    this.elements.header.style.transform = "translateY(-100%)";
  },

  // Restaura la posición del header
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
