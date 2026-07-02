/* ============================================
   PORTFOLIO — animations.js
   GSAP + ScrollTrigger animations
   Runs AFTER gsap & ScrollTrigger scripts load
   ============================================ */

function initAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('GSAP or ScrollTrigger not loaded — animations skipped.');
    return;
  }

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  gsap.registerPlugin(ScrollTrigger);

  /* ============ HERO ============ */
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero-headline', {
      y: 60,
      opacity: 0,
      duration: 1,
      delay: 0.2,
    })
    .from('.hero-sub', {
      y: 30,
      opacity: 0,
      duration: 0.8,
    }, '-=0.6')
    .from('.hero-ctas > *', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
    }, '-=0.5')
    .from('.scroll-hint', {
      opacity: 0,
      duration: 0.5,
    }, '-=0.2');

  /* ============ SCROLL SECTIONS ============ */
  // immediateRender: false keeps content visible until scroll trigger fires
  const scrollFrom = (targets, vars) => gsap.from(targets, { ...vars, immediateRender: false });

  scrollFrom('.projects-header', {
    scrollTrigger: {
      trigger: '#projects',
      start: 'top 85%',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
  });

  scrollFrom('.project-card', {
    scrollTrigger: {
      trigger: '.projects-grid',
      start: 'top 80%',
    },
    y: 60,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
    ease: 'power3.out',
  });

  scrollFrom('.skills-header', {
    scrollTrigger: {
      trigger: '#skills',
      start: 'top 85%',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
  });

  scrollFrom('.skill-item', {
    scrollTrigger: {
      trigger: '.skills-grid',
      start: 'top 85%',
    },
    scale: 0.75,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'back.out(1.7)',
  });

  scrollFrom('.contact-card', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  });

  scrollFrom('.contact-title, .contact-sub, .contact-actions', {
    scrollTrigger: {
      trigger: '.contact-card',
      start: 'top 70%',
    },
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power3.out',
  });

  /* ============ PARALLAX (subtle) ============ */
  gsap.to('.hero-headline', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
    y: 80,
    ease: 'none',
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnimations);
} else {
  initAnimations();
}
