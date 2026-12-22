/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — main.js
   Navegación, animaciones, FAQ, analytics stub
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── ANALYTICS STUB ─────────────────────────────────────────────
   Reemplaza GA_MEASUREMENT_ID con tu ID real de GA4.
   Mientras no esté configurado, los eventos se registran en consola.
   ─────────────────────────────────────────────────────────────── */
const GA_ID = 'G-XXXXXXXXXX'; // TODO: reemplazar con ID real
const analytics = {
  event(name, params = {}) {
    if (typeof gtag === 'function') {
      gtag('event', name, params);
    } else {
      // console.debug('[Analytics]', name, params);
    }
  }
};

/* ── INIT ───────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initNavbar();
  initMobileMenu();
  initProgressBar();
  initFAQ();
  initAnimations();
  initIntersectionBadges();
  initVisita();
  initAncla();
});

/* ── LUCIDE ICONS ───────────────────────────────────────────────── */
function initIcons() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

/* ── NAVBAR ─────────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const heroEl = document.getElementById('hero');
  let ticking = false;

  function updateNavbar() {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);

    if (heroEl) {
      const heroBottom = heroEl.getBoundingClientRect().bottom;
      navbar.classList.toggle('nav-hero', heroBottom > 80 && !scrolled);
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  // Estado inicial
  updateNavbar();

  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ── MENÚ MÓVIL ─────────────────────────────────────────────────── */
function initMobileMenu() {
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Cerrar al hacer clic en links del menú
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Cerrar con Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });
}

/* ── BARRA DE PROGRESO ──────────────────────────────────────────── */
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ── FAQ ACCORDION ──────────────────────────────────────────────── */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const iconWrap = item.querySelector('.faq-icon');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Cerrar todos
      items.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          const otherAnswer = other.querySelector('.faq-answer');
          if (otherAnswer) otherAnswer.style.maxHeight = '0';
          const otherIcon = other.querySelector('.faq-icon [data-lucide]');
          if (otherIcon) otherIcon.setAttribute('data-lucide', 'plus');
        }
      });

      // Abrir/cerrar el actual
      item.classList.toggle('open', !isOpen);
      answer.style.maxHeight = isOpen ? '0' : answer.scrollHeight + 'px';

      const lucideIcon = iconWrap?.querySelector('[data-lucide]');
      if (lucideIcon) {
        lucideIcon.setAttribute('data-lucide', isOpen ? 'plus' : 'minus');
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }

      if (!isOpen) {
        analytics.event('faq_open', { question: btn.querySelector('.faq-question-text')?.textContent?.trim() });
      }
    });

    // Accesibilidad: espacio/enter
    btn.setAttribute('aria-expanded', 'false');
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });
}

/* ── ANIMACIONES GSAP ───────────────────────────────────────────── */
function initAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  if (prefersReduced) {
    // Mostrar todo sin animación
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1 });
    });
    return;
  }

  // Hero entrance
  const heroLabel = document.querySelector('.hero-label');
  const heroTitle = document.querySelector('.hero-title');
  const heroBody  = document.querySelector('.hero-body');
  const heroActs  = document.querySelector('.hero-actions');
  const heroStats = document.querySelector('.hero-stats');
  const heroVideo = document.querySelector('.hero-video-wrap');

  if (heroTitle) {
    const tl = gsap.timeline({ delay: .15 });
    if (heroLabel) tl.from(heroLabel, { opacity: 0, y: 14, duration: .7, ease: 'power2.out' });
    tl.from(heroTitle, { opacity: 0, y: 50, duration: 1, ease: 'power4.out' }, '-=.3')
      .from(heroBody,  { opacity: 0, y: 20, duration: .7, ease: 'power2.out' }, '-=.5')
      .from(heroActs,  { opacity: 0, y: 16, duration: .6, ease: 'power2.out' }, '-=.4');
    if (heroStats) tl.from(heroStats, { opacity: 0, y: 12, duration: .6, ease: 'power2.out' }, '-=.3');
    if (heroVideo) tl.from(heroVideo, { opacity: 0, x: 40, duration: 1.1, ease: 'power3.out' }, '-=.9');
  }

  // Scroll reveals genéricos
  gsap.context(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: .85, ease: 'power3.out' })
      });
    });

    document.querySelectorAll('.reveal-left').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => gsap.to(el, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' })
      });
    });

    document.querySelectorAll('.reveal-right').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => gsap.to(el, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' })
      });
    });

    document.querySelectorAll('.reveal-scale').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => gsap.to(el, { opacity: 1, scale: 1, duration: .8, ease: 'power2.out' })
      });
    });
  });
}

/* ── INTERSECTION OBSERVER para badges de Historia ──────────────── */
function initIntersectionBadges() {
  const badge = document.querySelector('.historia-badge');
  if (!badge || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        badge.style.transition = 'transform .6s cubic-bezier(.34,1.56,.64,1), opacity .6s ease';
        badge.style.transform = 'none';
        badge.style.opacity = '1';
        io.disconnect();
      }
    });
  }, { threshold: .2 });

  badge.style.transform = 'translateY(20px) scale(.9)';
  badge.style.opacity = '0';
  io.observe(badge);
}

/* ── EXPORTAR analytics globalmente ─────────────────────────────── */
window.AB_analytics = analytics;

/* ── VISÍTANOS: el video y el mapa solo se cargan si el visitante los pide ── */
function initVisita() {
  const video = document.querySelector('#como-llegar video');
  document.querySelectorAll('[data-ver-video]').forEach(btn => {
    btn.addEventListener('click', () => { if (video) video.play().catch(() => {}); });
  });

  const boton = document.querySelector('[data-cargar-mapa]');
  if (!boton) return;
  boton.addEventListener('click', () => {
    const caja = boton.closest('.visita-mapa');
    const frame = document.createElement('iframe');
    frame.src = caja.dataset.mapa;
    frame.title = 'Mapa de Armony Bakery en Sunset Strip Plaza';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    caja.prepend(frame);
    caja.classList.add('cargado');
    boton.remove();
  });
}

/* ── LLEGADA CON ANCLA (p. ej. catalogo.html → index.html#visitanos) ──
   Las animaciones recalculan la página al cargar y podían dejarla arriba. */
function initAncla() {
  const destino = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (!destino) return;
  const ir = () => setTimeout(() => {
    const barra = document.getElementById('navbar');
    const top = destino.getBoundingClientRect().top + window.scrollY - (barra ? barra.offsetHeight + 16 : 0);
    window.scrollTo({ top, behavior: 'instant' });
  }, 350);
  if (document.readyState === 'complete') ir(); else window.addEventListener('load', ir, { once: true });
}
