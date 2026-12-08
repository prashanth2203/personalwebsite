/* ============================================================
   SKILLS PAGE — Animated Skill Bars on Scroll
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Hero reveal
  gsap.from('.skills-hero__title', {
    opacity: 0, y: 60, duration: 1,
    ease: 'power4.out', delay: 0.2,
  });

  // Column headings
  gsap.utils.toArray('.skills-column__title').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, y: 30, duration: 0.7, delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  // Skill items — name + bar animate together
  gsap.utils.toArray('.skill-item').forEach((item, i) => {
    const bar = item.querySelector('.skill-bar__fill');
    const pct = bar ? parseFloat(bar.dataset.width) : 0;

    // Fade in the item
    gsap.from(item, {
      opacity: 0, x: -20, duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: item, start: 'top 90%' }
    });

    // Animate the bar width
    if (bar) {
      gsap.to(bar, {
        width: pct + '%',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
        }
      });
    }
  });
});
