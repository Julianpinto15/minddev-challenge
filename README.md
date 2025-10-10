# 🚀 Challenge Técnico Frontend Trainee - MindDev Perú

Desarrollado por: **[Julian David Montenegro Pinto]**  
Fecha: Octubre 2025  
Posición: Frontend Trainee

---

## 📋 Índice

- [Descripción del Proyecto](#descripción-del-proyecto)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Funcionalidades Implementadas](#funcionalidades-implementadas)
- [Instalación y Uso](#instalación-y-uso)
- [Decisiones Técnicas](#decisiones-técnicas)
- [Cumplimiento de Requisitos](#cumplimiento-de-requisitos)

---

## 📝 Descripción del Proyecto

Página web responsiva desarrollada como parte del challenge técnico para la posición de Frontend Trainee en MindDev Perú. El proyecto incluye todas las funcionalidades solicitadas más características adicionales que mejoran la experiencia del usuario.

**🔗 Demo en vivo:** [https://minddev-challenge.netlify.app/]

---

## 🛠️ Tecnologías Utilizadas

### Core (Requisitos del Challenge)
- **HTML5** - Estructura semántica
- **CSS3** - Estilos, Grid, Flexbox, Animaciones
- **JavaScript (ES6+)** - Lógica y validaciones

### Librerías Adicionales (Mejoras de UX/UI)
- **[GSAP](https://greensock.com/gsap/)** - Animaciones suaves y scroll triggers
- **[Lenis](https://lenis.studiofreight.com/)** - Smooth scroll nativo
- **[SweetAlert2](https://sweetalert2.github.io/)** - Alertas modernas y elegantes
- **[EmailJS](https://www.emailjs.com/)** - Envío de emails sin backend
- **[Pace.js](https://codebyzach.github.io/pace/)** - Loading bar automático

> **Nota:** Las librerías adicionales fueron implementadas para demostrar capacidad de integración de herramientas modernas, pero el challenge puede resolverse completamente con vanilla JavaScript.

---

## 📁 Estructura del Proyecto

```
julianpinto15-minddev-challenge/
│
├── index.html              # Estructura principal
├── css/
│   └── style.css          # Estilos, Grid, Flexbox, Responsive
├── js/
│   └── main.js            # Lógica modular de la aplicación
└── README.md              # Documentación
```

---

## ✨ Funcionalidades Implementadas

### Requisitos Obligatorios ✅

#### 1. **Header con Navegación**
- Logo interactivo con efecto hover
- Menú horizontal (Flexbox)
- Menú hamburguesa para móviles
- Header oculto en scroll down (UX mejorada)

#### 2. **Sección Hero**
- Título y subtítulo animados
- Botón "Ver más" con scroll automático a servicios
- Animaciones de entrada con GSAP

#### 3. **Sección Servicios (CSS Grid)**
- 3 tarjetas con iconos y descripciones
- Layout responsive: 3 columnas (desktop) → 1 columna (mobile)
- Efectos hover con glassmorphism

#### 4. **Formulario de Contacto**
- Validación de campos vacíos
- Validación de formato de email (@)
- Mensajes de error claros
- **Extra:** Envío real de emails con EmailJS

#### 5. **Footer**
- Copyright con año y nombre
- Diseño con Flexbox

### Funcionalidades Extra 🎁

- **Preloader animado** - Mejora la percepción de carga
- **Smooth scroll** - Navegación fluida con Lenis
- **Cursor personalizado** - Solo en desktop
- **Animaciones GSAP** - Entrada de elementos en scroll
- **Background animado** - Grid en movimiento + orbes flotantes
- **Scrollbar personalizada** - Consistencia de diseño

---

## 🚀 Instalación y Uso

### Opción 1: Visualización Directa
1. Descarga o clona el repositorio
2. Abre `index.html` en tu navegador
3. ¡Listo! No requiere servidor ni configuración

### Opción 2: Con Live Server (Recomendado para desarrollo)
```bash
# Si usas VS Code con Live Server
1. Abre la carpeta del proyecto
2. Click derecho en index.html
3. "Open with Live Server"
```

### Configuración de EmailJS (Opcional)
Si quieres que el formulario envíe emails reales:
1. Crea una cuenta en [EmailJS](https://www.emailjs.com/)
2. Obtén tus credenciales
3. Reemplaza en `main.js` (líneas 2-6):
```javascript
const CONFIG = {
  emailjs: {
    publicKey: "TU_PUBLIC_KEY",
    serviceId: "TU_SERVICE_ID",
    templateId: "TU_TEMPLATE_ID",
    recipientEmail: "tu_email@example.com",
  },
  // ...
};
```

---

## 🎯 Decisiones Técnicas

### Arquitectura del Código JavaScript

Implementé un **patrón modular** para organizar el código:

```javascript
// Cada funcionalidad es un módulo independiente
const NombreModule = {
  elements: {},      // Referencias a elementos DOM
  init() {},         // Inicialización
  setupEventListeners() {},  // Eventos
  // Métodos específicos...
};
```

**Ventajas:**
- ✅ Código organizado y fácil de mantener
- ✅ Cada módulo tiene responsabilidad única
- ✅ Fácil debuggear y testear
- ✅ Escalable para proyectos grandes

### CSS: Mobile-First vs Desktop-First

Elegí **Desktop-First** con media queries en `max-width`:
```css
@media (max-width: 768px) {
  /* Estilos móviles */
}
```

**Razón:** El diseño base es complejo (cursor, animaciones), más fácil simplificar para móvil.

### Grid vs Flexbox

- **Grid** → Sección de servicios (layout bidimensional)
- **Flexbox** → Header, footer, navegación (layout unidimensional)

### Performance

- `requestAnimationFrame` para animaciones (60 FPS)
- CSS `will-change` en elementos animados
- `backdrop-filter: blur()` con fallback
- Lazy loading conceptual en animaciones (solo animan cuando son visibles)

---

## ✅ Cumplimiento de Requisitos

| Requisito | Estado | Implementación |
|-----------|--------|----------------|
| HTML semántico | ✅ | `<header>`, `<section>`, `<footer>`, `<nav>` |
| CSS Grid en servicios | ✅ | `.grid` con `grid-template-columns` responsive |
| Flexbox en header/footer | ✅ | `display: flex` con `justify-content` |
| Responsive design | ✅ | Media query `@media (max-width: 768px)` |
| Validación de formulario | ✅ | Email con "@", campos no vacíos |
| Scroll a servicios | ✅ | `LenisModule.scrollTo()` en botón hero |
| Código ordenado | ✅ | Indentación, comentarios, nombres descriptivos |

---

## 📚 Aprendizajes del Proyecto

### Técnicos
- Integración de múltiples librerías JavaScript
- Patrón modular para organización de código
- CSS Grid avanzado con `auto-fit` y `minmax()`
- Animaciones con `@keyframes` y GSAP
- API de EmailJS para envío de correos

### Soft Skills
- Interpretación de requisitos técnicos
- Balance entre creatividad y funcionalidad
- Gestión de tiempo (5 días)
- Documentación de código

---

## 🐛 Conocimientos Aplicados

### HTML5
```html
<!-- Uso de etiquetas semánticas -->
<header>, <nav>, <section>, <footer>
<!-- Atributos de accesibilidad -->
aria-label, role
```

### CSS3
```css
/* Grid responsive */
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));

/* Flexbox para centrado */
display: flex;
justify-content: space-between;
align-items: center;

/* Animaciones personalizadas */
@keyframes float { ... }
```

### JavaScript ES6+
```javascript
// Arrow functions
const init = () => { ... };

// Destructuring
const { nombre, correo, mensaje } = formData;

// Async/Await
async sendMessage(formData) { ... }

// Template literals
`Hola ${nombre}`;
```

---

## 🎨 Paleta de Colores

```css
--bg-dark: #0a0e27;
--bg-secondary: #1a1f3a;
--primary: #00aaff;
--primary-dark: #0077ff;
--text: #ffffff;
--text-muted: rgba(255, 255, 255, 0.7);
```

---

## 📱 Responsividad

### Breakpoints
- **Desktop:** > 1024px (cursor personalizado, grid 3 columnas)
- **Tablet:** 768px - 1024px (grid adaptativo)
- **Mobile:** < 768px (menú hamburguesa, grid 1 columna)

---

## 🔮 Mejoras Futuras

Si tuviera más tiempo, implementaría:
- [ ] Modo oscuro/claro (theme toggle)
- [ ] Animaciones de carga por componente
- [ ] Formulario con validación en tiempo real
- [ ] Sección de testimonios con slider
- [ ] Blog con paginación
- [ ] Tests unitarios con Jest

---

## 👨‍💻 Autor

**[Tu Nombre Completo]**
- GitHub: [@Julianpinto15](https://github.com/Julianpinto15)
- LinkedIn: [Julianpinto-dev](https://linkedin.com/in/Julianpinto-dev)
- Email: julianpinto700@gmail.com

---

## 📄 Licencia

Este proyecto fue desarrollado como parte de un challenge técnico para MindDev Perú.

---

## 🙏 Agradecimientos

Gracias a MindDev Perú por la oportunidad de demostrar mis habilidades y por el challenge técnico tan bien estructurado.

---

**Fecha de entrega:** 10 de Octubre, 2025  
**Challenge:** Frontend Trainee - MindDev Perú
