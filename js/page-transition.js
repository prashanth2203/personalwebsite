/* ============================================================
   PAGE TRANSITION — Ink Wipe Sweep
   ============================================================ */

(function() {
  const overlay = document.getElementById('page-transition');
  if (!overlay) return;

  const panels = overlay.querySelectorAll('.transition-panel');

  // Reveal current page on load (sweep out)
  window.addEventListener('DOMContentLoaded', () => {
    gsap.set(panels, { scaleX: 1, transformOrigin: 'right' });
    gsap.to(panels, {
      scaleX: 0,
      duration: 0.7,
      ease: 'power3.inOut',
      stagger: 0.08,
      delay: 0.1,
      onComplete: () => {
        overlay.style.pointerEvents = 'none';
      }
    });
  });

  // Intercept navigation
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    const href = link.getAttribute('href');
    // Skip external links, anchors, or JS links
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('http') ||
      link.hasAttribute('data-no-transition') ||
      link.target === '_blank'
    ) return;

    e.preventDefault();

    overlay.style.pointerEvents = 'all';

    gsap.set(panels, { scaleX: 0, transformOrigin: 'left' });
    gsap.to(panels, {
      scaleX: 1,
      duration: 0.65,
      ease: 'power3.inOut',
      stagger: 0.07,
      onComplete: () => {
        window.location.href = href;
      }
    });
  });
})();
