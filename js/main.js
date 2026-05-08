// ── SCROLL REVEAL FOR DAY CARDS ───────────────────────────────
const revealCards = () => {
  const cards = document.querySelectorAll('.day-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Staggered delay based on order
        const idx = Array.from(cards).indexOf(entry.target);
        entry.target.style.transitionDelay = '0ms'; // no stagger for scroll
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  cards.forEach(card => observer.observe(card));
};

// ── STICKY NAV ─────────────────────────────────────────────────
const initNav = () => {
  const hero = document.getElementById('hero');
  const nav  = document.getElementById('main-nav');
  if (!hero || !nav) return;

  new IntersectionObserver(([entry]) => {
    nav.classList.toggle('show', !entry.isIntersecting);
  }, { threshold: 0.2 }).observe(hero);
};

// ── PARALLAX ON PHOTO BREAKS ────────────────────────────────────
const initParallax = () => {
  const pbs = document.querySelectorAll('.pb img');
  if (!pbs.length) return;

  const onScroll = () => {
    pbs.forEach(img => {
      const rect = img.closest('.pb').getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (vh - rect.top) / (vh + rect.height);
      const y = (progress - 0.5) * 80; // max 40px shift
      img.style.transform = `translateY(${y}px) scale(1.08)`;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
};

// ── HERO IMAGE PARALLAX ──────────────────────────────────────────
const initHeroParallax = () => {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const hero = document.getElementById('hero');
    if (!hero) return;
    if (y > hero.offsetHeight) return;
    heroBg.style.transform = `translateY(${y * 0.4}px) scale(1.1)`;
  }, { passive: true });
};

// ── SCROLL-IN TIPS ────────────────────────────────────────────────
const initTipReveal = () => {
  const tips = document.querySelectorAll('.tip-card, .b-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, (parseInt(entry.target.dataset.i || 0)) * 60);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  tips.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    el.dataset.i = i;
    obs.observe(el);
  });
};

// ── SMOOTH NAV SCROLL ─────────────────────────────────────────────
const initSmoothLinks = () => {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
};

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  revealCards();
  initNav();
  initParallax();
  initHeroParallax();
  initTipReveal();
  initSmoothLinks();
});
