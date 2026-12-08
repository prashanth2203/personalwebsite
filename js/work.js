/* ============================================================
   WORK PAGE — Project Card Reveals, 3D Tilt, Parallax BG Text
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Hero parallax bg text
  gsap.to('.work-hero__bg-text', {
    y: () => -150,
    ease: 'none',
    scrollTrigger: {
      trigger: '.work-hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    }
  });

  // Hero title reveal
  gsap.from('.work-hero__title', {
    opacity: 0, y: 60, duration: 1,
    ease: 'power4.out', delay: 0.2,
  });

  // Project cards — stagger reveal
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
      }
    });
  });

  // 3D tilt on project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const rotX = ((e.clientY - cy) / (rect.height / 2)) * -3;
      const rotY = ((e.clientX - cx) / (rect.width  / 2)) *  3;
      gsap.to(card, {
        rotateX: rotX, rotateY: rotY,
        transformPerspective: 1200,
        duration: 0.4, ease: 'power2.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power2.out' });
    });
  });

  // Label reveal
  gsap.from('.work-hero .section-label', {
    opacity: 0, x: -20, duration: 0.7, delay: 0.1, ease: 'power3.out',
  });
});
