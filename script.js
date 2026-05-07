/* ========================================
   BANANA REAL ESTATE — SCROLL RESPONSIVE JS
   ======================================== */

/* ─── 1. SCROLL PROGRESS BAR ─── */
const progressBar = document.getElementById('scroll-progress-bar');

function updateProgressBar() {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = pct + '%';
}

/* ─── 2. NAVBAR SCROLL EFFECT ─── */
const navbar = document.getElementById('navbar');

function updateNavbar() {
  if (window.scrollY > 40) {
    if (navbar) navbar.classList.add('scrolled');
  } else {
    if (navbar) navbar.classList.remove('scrolled');
  }
}

/* ─── 3. BACK TO TOP ─── */
const backToTop = document.getElementById('back-to-top');

function updateBackToTop() {
  if (window.scrollY > 500) {
    if (backToTop) backToTop.classList.add('visible');
  } else {
    if (backToTop) backToTop.classList.remove('visible');
  }
}

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── 4. HERO BG PARALLAX ─── */
const heroBg    = document.getElementById('hero-bg-img');
const heroEl    = document.getElementById('hero');

function updateParallax() {
  const scrolled = window.scrollY;
  const heroH    = heroEl ? heroEl.offsetHeight : 0;
  if (heroBg && scrolled < heroH) {
    heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.22}px)`;
  }
}

/* ─── SINGLE SCROLL LISTENER (all effects in one rAF) ─── */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateProgressBar();
      updateNavbar();
      updateBackToTop();
      updateParallax();
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// Run once on load
updateProgressBar();
updateNavbar();

/* ─── 5. MOBILE HAMBURGER ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    const spans  = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = ''; s.style.opacity = '';
      });
    });
  });
}

/* ─── 6. UNIVERSAL SCROLL REVEAL (reveal-up / left / right) ─── */
document.addEventListener('DOMContentLoaded', () => {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ─── 7. FEATURE CARDS STAGGER ─── */
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach(card => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(32px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const featObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.id.replace('feat-', '')) || 1;
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, (idx - 1) * 100);
        featObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  featureCards.forEach(card => featObserver.observe(card));

  /* ─── 8. PROPERTY CARDS STAGGER ─── */
  const propCards = document.querySelectorAll('.prop-card');
  const propObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.id.replace('prop-card-', '')) || 1;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (idx - 1) * 140);
        propObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  propCards.forEach(card => propObserver.observe(card));

  /* ─── 9. NEIGHBORHOOD CARDS STAGGER ─── */
  const nbhCards = document.querySelectorAll('.nbh-card');
  const nbhObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.id.replace('nbh-card-', '')) || 1;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (idx - 1) * 110);
        nbhObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  nbhCards.forEach(card => nbhObserver.observe(card));

  /* ─── 10. ANIMATED COUNTERS (stats) ─── */
  function animateCounter(el, target, duration = 1800) {
    if (!el) return;
    const start  = performance.now();
    const update = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  const statsSection = document.getElementById('stats');
  let countersStarted = false;
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        animateCounter(document.getElementById('stat-1'), 5000);
        animateCounter(document.getElementById('stat-2'), 1200);
        animateCounter(document.getElementById('stat-3'),  350);
        animateCounter(document.getElementById('stat-4'),   15);
      }
    });
  }, { threshold: 0.2 });
  if (statsSection) statsObserver.observe(statsSection);

  /* ─── 11. STAT ITEMS REVEAL ─── */
  const statItems = document.querySelectorAll('.stat-item');
  statItems.forEach((item, i) => {
    item.style.opacity   = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = `opacity 0.5s ease ${i * 120}ms, transform 0.5s ease ${i * 120}ms`;
  });

  const statRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statItems.forEach(item => {
          item.style.opacity   = '1';
          item.style.transform = 'translateY(0)';
        });
        statRevealObserver.disconnect();
      }
    });
  }, { threshold: 0.1 });
  if (statsSection) statRevealObserver.observe(statsSection);
});

/* ─── 12. SERVICES ACCORDION ─── */
const svcItems   = document.querySelectorAll('.svc-item');
const svcToggles = document.querySelectorAll('.svc-toggle');

svcToggles.forEach(toggle => {
  toggle.addEventListener('click', () => {
    const item     = toggle.closest('.svc-item');
    const isOpen   = item.classList.contains('open');
    svcItems.forEach(i => {
      i.classList.remove('open');
      i.querySelector('.svc-toggle').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ─── 13. REVIEWS CAROUSEL DRAG & DOTS ─── */
const revWrapper = document.querySelector('.reviews-carousel-wrapper');
const revDots    = document.querySelectorAll('.reviews-dots .dot');

if (revWrapper) {
  let isDown = false;
  let startX;
  let scrollLeft;

  revWrapper.addEventListener('mousedown', (e) => {
    isDown = true;
    revWrapper.style.cursor = 'grabbing';
    startX = e.pageX - revWrapper.offsetLeft;
    scrollLeft = revWrapper.scrollLeft;
    revWrapper.style.scrollSnapType = 'none';
  });

  revWrapper.addEventListener('mouseleave', () => {
    isDown = false;
    revWrapper.style.cursor = 'grab';
  });

  revWrapper.addEventListener('mouseup', () => {
    isDown = false;
    revWrapper.style.cursor = 'grab';
    revWrapper.style.scrollSnapType = 'x mandatory';
  });

  revWrapper.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - revWrapper.offsetLeft;
    const walk = (x - startX) * 2; 
    revWrapper.scrollLeft = scrollLeft - walk;
  });

  revWrapper.addEventListener('scroll', () => {
    const maxScroll = revWrapper.scrollWidth - revWrapper.clientWidth;
    if (maxScroll <= 0) return;
    const scrollPos = revWrapper.scrollLeft;
    const activeIndex = Math.round((scrollPos / maxScroll) * (revDots.length - 1));
    revDots.forEach((dot, index) => {
      dot.classList.toggle('active', index === activeIndex);
    });
  });
}

/* ─── 14. FAQ ACCORDION ─── */
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const toggle = item.querySelector('.faq-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  }
});

console.log('🍌 Banana Real Estate — Scroll Responsive Loaded!');
