/* ============================================================
   CUSTOM MAGNETIC CURSOR
   ============================================================ */

(function() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  // Touch devices — bail out
  if (window.matchMedia('(pointer: coarse)').matches) {
    dot.style.display  = 'none';
    ring.style.display = 'none';
    document.body.style.cursor = 'auto';
    return;
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX  = mouseX;
  let ringY  = mouseY;
  let rafId;

  // Update mouse position
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Dot follows instantly
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  // Ring lags behind (lerp)
  function animateRing() {
    const lerpFactor = 0.12;
    ringX += (mouseX - ringX) * lerpFactor;
    ringY += (mouseY - ringY) * lerpFactor;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover detection
  function addHoverClass(el) {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-on-link'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-on-link'));
  }

  function initHoverTargets() {
    document.querySelectorAll('a, button, [data-cursor]').forEach(addHoverClass);
  }

  // Run now + after page transitions re-render
  initHoverTargets();
  document.addEventListener('page:navigated', initHoverTargets);

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
})();
