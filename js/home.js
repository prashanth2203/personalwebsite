/* ============================================================
   HOME PAGE — Hero Parallax, Count-Up, Card Tilt, Iris Reveal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Hero Entry Animation ─────────────────────────────────
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  tl.to('.hero__label',        { opacity: 1, duration: 0.8, delay: 0.3 })
    .to('.hero__name-display', { opacity: 1, y: 0, duration: 1 }, '-=0.4')
    .to('.hero__name-serif',   { opacity: 1, y: 0, duration: 1 }, '-=0.7')
    .to('.hero__subtitle',     { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
    .to('.scroll-indicator',   { opacity: 1, duration: 0.6 }, '-=0.3');

  // ── Hero Parallax ───────────────────────────────────────
  const cave   = document.getElementById('heroCave');
  const fog    = document.querySelector('.hero__fog');
  const topo   = document.querySelector('.hero__topo');

  if (cave) {
    gsap.to(cave, {
      y: () => window.innerHeight * 0.25,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      }
    });
  }

  if (fog) {
    gsap.to(fog, {
      y: () => window.innerHeight * -0.1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 2,
      }
    });
  }

  if (topo) {
    gsap.to(topo, {
      y: () => window.innerHeight * 0.08,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      }
    });
  }

  // ── "What I Do" Cards — 3D Tilt on Hover ────────────────
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const rotX   = ((e.clientY - cy) / (rect.height / 2)) * -8;
      const rotY   = ((e.clientX - cx) / (rect.width  / 2)) *  8;
      gsap.to(card, {
        rotateX: rotX, rotateY: rotY,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power2.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0, rotateY: 0,
        duration: 0.6,
        ease: 'power2.out',
      });
    });
  });

  // ── Service Cards Reveal ────────────────────────────────
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 60,
      duration: 0.8,
      delay: i * 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
      }
    });
  });

  // ── Count-Up Stats ──────────────────────────────────────
  function countUp(el, target, suffix, decimals = 0, duration = 1800) {
    let start = null;
    const from = 0;
    function step(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const val = (from + (target - from) * ease).toFixed(decimals);
      el.textContent = val + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const stats = document.querySelectorAll('.stat-item__number[data-count]');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el      = entry.target;
        const target  = parseFloat(el.dataset.count);
        const suffix  = el.dataset.suffix  || '';
        const decimals= parseInt(el.dataset.decimals) || 0;
        countUp(el, target, suffix, decimals);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.6 });

  stats.forEach(el => statsObserver.observe(el));

  // ── Marquee Duplication (for seamless loop) ──────────────
  document.querySelectorAll('.marquee-track').forEach(track => {
    const clone = track.innerHTML;
    track.innerHTML += clone; // Duplicate for seamless infinite
  });

  // ── Section headings Stagger Reveal ─────────────────────
  gsap.utils.toArray('.what-i-do__header, .stats-bar').forEach(el => {
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });
});
