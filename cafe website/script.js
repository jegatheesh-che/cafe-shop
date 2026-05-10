/* =========================================================
   COFFEE REA — Premium Café Landing Page
   script.js — All interactions, animations, scroll effects
   ========================================================= */

'use strict';

/* ===== LOADER ===== */
(function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Minimum display time for polish
  const minDisplay = 1800;
  const start = Date.now();

  window.addEventListener('load', () => {
    const elapsed = Date.now() - start;
    const delay = Math.max(0, minDisplay - elapsed);

    setTimeout(() => {
      loader.classList.add('hidden');
      // Trigger hero animations after loader hides
      setTimeout(() => {
        document.querySelector('.hero-content')?.classList.add('hero-ready');
        // Also trigger hero content items individually
        document.querySelectorAll('.hero-content [data-animate]').forEach((el, i) => {
          const delay = parseInt(el.dataset.delay || 0);
          setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, delay);
        });
      }, 200);
    }, delay);
  });
})();

/* ===== CUSTOM CURSOR ===== */
(function initCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let rafId;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot follows instantly
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Ring follows with smooth lag
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state for interactive elements
  const hoverables = document.querySelectorAll('a, button, .drink-card, .promo-card, input');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });
})();

/* ===== SCROLL PROGRESS BAR ===== */
(function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ===== NAVBAR ===== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }
})();

/* ===== HERO PARALLAX ===== */
(function initHeroParallax() {
  const heroImg = document.getElementById('heroParallax');
  const scrollIndicator = document.getElementById('scrollIndicator');
  if (!heroImg) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = document.querySelector('.hero')?.offsetHeight || 0;

    if (scrollY < heroHeight) {
      const pct = scrollY / heroHeight;
      heroImg.style.transform = `scale(1.08) translateY(${pct * 12}%)`;

      // Fade out scroll indicator
      if (scrollIndicator) {
        scrollIndicator.style.opacity = 1 - pct * 3;
      }
    }
  }, { passive: true });
})();

/* ===== SECTION PARALLAX (promo cards) ===== */
(function initSectionParallax() {
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!parallaxEls.length) return;

  window.addEventListener('scroll', () => {
    parallaxEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const factor = parseFloat(el.dataset.parallax) || 0.05;

      if (rect.bottom > 0 && rect.top < viewH) {
        const pct = (viewH - rect.top) / (viewH + rect.height);
        const offset = (pct - 0.5) * viewH * factor;
        const img = el.querySelector('.promo-img');
        if (img) img.style.transform = `scale(1.1) translateY(${offset}px)`;
      }
    });
  }, { passive: true });
})();

/* ===== SCROLL REVEAL ===== */
(function initScrollReveal() {
  const elements = document.querySelectorAll('[data-animate]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || 0);

        setTimeout(() => {
          el.classList.add('in-view');
        }, delay);

        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();

/* ===== CARD TILT EFFECT ===== */
(function initCardTilt() {
  const tiltCards = document.querySelectorAll('[data-tilt]');
  if (!tiltCards.length) return;

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);

      const rotateX = -dy * 5; // max 5deg
      const rotateY = dx * 5;

      card.style.transform = `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)
        scale(1.01)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)';
      setTimeout(() => {
        card.style.transition = '';
      }, 500);
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease';
    });
  });
})();

/* ===== COUNTER ANIMATION ===== */
(function initCounters() {
  const statNums = document.querySelectorAll('[data-count]');
  if (!statNums.length) return;

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function animateCounter(el, target, duration) {
    const start = performance.now();
    const startVal = 0;

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      el.textContent = Math.round(startVal + (target - startVal) * eased);

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target, 1800);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => observer.observe(el));
})();

/* ===== NEWSLETTER ===== */
(function initNewsletter() {
  const btn = document.getElementById('newsletterBtn');
  const input = document.getElementById('emailInput');
  const note = document.getElementById('newsletterNote');
  if (!btn || !input || !note) return;

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  btn.addEventListener('click', () => {
    const val = input.value.trim();
    if (!val) {
      note.style.color = '#ff8a8a';
      note.textContent = 'Please enter your email address.';
      input.focus();
      return;
    }
    if (!isValidEmail(val)) {
      note.style.color = '#ff8a8a';
      note.textContent = 'Please enter a valid email address.';
      input.focus();
      return;
    }

    // Success state
    btn.disabled = true;
    btn.style.opacity = '0.7';
    note.style.color = 'var(--cream-gold)';
    note.textContent = '✓ You\'re subscribed! Welcome to Coffee Rea.';
    input.value = '';

    // Reset after 4s
    setTimeout(() => {
      btn.disabled = false;
      btn.style.opacity = '';
      note.textContent = '';
    }, 4000);
  });

  // Allow Enter key
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btn.click();
  });
})();

/* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ===== MOUSE GLOW EFFECT ON HERO ===== */
(function initMouseGlow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: absolute;
    width: 500px; height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,165,116,0.1) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1;
    transform: translate(-50%, -50%);
    transition: left 0.3s ease, top 0.3s ease;
  `;
  hero.appendChild(glow);

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    glow.style.left = (e.clientX - rect.left) + 'px';
    glow.style.top = (e.clientY - rect.top) + 'px';
  });

  hero.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
  hero.addEventListener('mouseenter', () => {
    glow.style.opacity = '1';
  });
})();

/* ===== DEAL SECTION — FLOATING BADGE TILT ===== */
(function initBadgeTilt() {
  const badge = document.querySelector('.deal-float-badge');
  const wrap = document.querySelector('.deal-img-wrap');
  if (!badge || !wrap) return;

  wrap.addEventListener('mousemove', (e) => {
    const rect = wrap.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    badge.style.transform = `scale(1.08) rotate(${-6 + dx * 0.3}deg) translate(${dx * 0.2}px, ${dy * 0.2}px)`;
  });

  wrap.addEventListener('mouseleave', () => {
    badge.style.transform = '';
  });
})();

/* ===== SECTION WAVE ANIMATE ===== */
(function initWaveObserver() {
  const waves = document.querySelectorAll('.wave-top, .wave-mid, .deal-wave-top');
  // Ensure waves are above content they separate
  waves.forEach(wave => {
    wave.style.position = 'relative';
    wave.style.zIndex = '2';
  });
})();

/* ===== PROMO CARD HOVER LIGHT ===== */
(function initPromoHoverLight() {
  document.querySelectorAll('.promo-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });
})();

/* ===== HERO TEXT STAGGER (fallback if loader path doesn't catch) ===== */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const hero = document.querySelector('.hero-content');
    if (hero) hero.classList.add('hero-ready');
  }, 2200);
});

/* ===== PERFORMANCE: Reduced motion support ===== */
(function checkReducedMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.documentElement.style.setProperty('--transition', '0.01ms');
    // Disable floating animations
    document.querySelectorAll('.bean-float, .deal-float-badge').forEach(el => {
      el.style.animation = 'none';
    });
  }
})();
