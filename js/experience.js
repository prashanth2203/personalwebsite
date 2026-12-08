/* ============================================================
   EXPERIENCE PAGE — Timeline Draw + Reveal Animations
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Hero title reveal
  gsap.from('.exp-hero__title', {
    opacity: 0, y: 60, duration: 1,
    ease: 'power4.out', delay: 0.2,
  });
  gsap.from('.exp-hero .section-label', {
    opacity: 0, x: -20, duration: 0.7, delay: 0.1, ease: 'power3.out',
  });

  // Animate the vertical timeline line drawing in
  gsap.to('.timeline__line', {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top 80%',
      end: 'bottom 60%',
      scrub: 1,
    }
  });

  // Timeline items — stagger slide+fade
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
      }
    });
  });
});
