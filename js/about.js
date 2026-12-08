/* ============================================================
   ABOUT PAGE — Reveal Animations
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Heading line-by-line reveal
  gsap.from('.about-hero__heading', {
    opacity: 0, y: 60, duration: 1,
    ease: 'power4.out',
    scrollTrigger: { trigger: '.about-hero__heading', start: 'top 85%' }
  });
  gsap.from('.about-hero__sub', {
    opacity: 0, y: 30, duration: 0.8, delay: 0.2,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.about-hero__sub', start: 'top 85%' }
  });

  // Info card
  gsap.from('.about-card', {
    opacity: 0, x: 40, duration: 1,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.about-card', start: 'top 85%' }
  });

  // Bio sections
  gsap.utils.toArray('.about-bio__section').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, y: 40, duration: 0.8, delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  // Tag strip
  gsap.utils.toArray('.tag').forEach((tag, i) => {
    gsap.from(tag, {
      opacity: 0, scale: 0.8, duration: 0.4, delay: i * 0.04,
      ease: 'back.out(1.7)',
      scrollTrigger: { trigger: '.skills-strip', start: 'top 90%' }
    });
  });
});
