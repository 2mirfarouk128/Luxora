/* ==========================================================================
   LUXORA — Shared behavior: header, mobile nav, accordion, testimonials,
   scroll reveal. Page-specific logic lives in explore/property/booking.js
   ========================================================================== */

(function () {
  'use strict';

  // ---- Header background on scroll ----
  const header = document.getElementById('siteHeader');
  function updateHeader() {
    if (!header) return;
    const overHero = document.body.classList.contains('has-transparent-header');
    if (window.scrollY > 40 || !overHero) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // ---- Mobile navigation ----
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    const backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);

    function closeNav() {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      backdrop.classList.remove('show');
    }

    navToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      backdrop.classList.toggle('show', isOpen);
    });

    backdrop.addEventListener('click', closeNav);
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
  }

  // ---- Accordion (single open) ----
  const accordion = document.getElementById('whyAccordion');
  if (accordion) {
    accordion.querySelectorAll('.accordion-header').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = btn.closest('.accordion-item');
        const wasOpen = item.classList.contains('open');
        accordion.querySelectorAll('.accordion-item.open').forEach(function (openItem) {
          openItem.classList.remove('open');
          const h = openItem.querySelector('.accordion-header');
          if (h) h.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // ---- Testimonials slider ----
  const track = document.getElementById('testTrack');
  const dotsWrap = document.getElementById('testDots');
  if (track && dotsWrap) {
    const cards = track.children.length;
    const visible = () => window.innerWidth <= 900 ? 1 : 2;
    const pageCount = () => Math.max(1, Math.ceil(cards / visible()));
    let page = 0;

    const dots = [];
    for (let i = 0; i < pageCount(); i++) {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Go to testimonials page ' + (i + 1));
      dot.addEventListener('click', () => { page = i; render(); });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    }

    function render() {
      const vis = visible();
      const firstCard = track.children[0];
      const cardStep = firstCard.getBoundingClientRect().width + 26;
      const offset = page * vis * cardStep;
      const rtl = document.documentElement.dir === 'rtl';
      track.style.transform = 'translateX(' + (rtl ? offset : -offset) + 'px)';
      dots.forEach((d, i) => d.classList.toggle('active', i === page));
    }

    const prev = document.getElementById('testPrev');
    const next = document.getElementById('testNext');
    if (prev) prev.addEventListener('click', () => { page = (page - 1 + pageCount()) % pageCount(); render(); });
    if (next) next.addEventListener('click', () => { page = (page + 1) % pageCount(); render(); });

    window.addEventListener('resize', () => { page = Math.min(page, pageCount() - 1); render(); });
    render();
  }

  // ---- Scroll reveal ----
  const revealEls = document.querySelectorAll('.section, .hotel-card');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // ---- Homepage category cards (Balcony / Pool / Garden / Lounge,
  // ---- rendered from GET /api/home-cards) ----
  const homeGrid = document.getElementById('homeHotelGrid');
  const homeError = document.getElementById('homeLoadError');
  if (homeGrid) {
    fetchFromApi('/api/home-cards')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status + ' from /api/home-cards');
        return res.json();
      })
      .then(function (payload) {
        if (!payload || !Array.isArray(payload.data) || payload.data.length === 0) {
          throw new Error('Invalid API response structure (expected { count, data: [...] })');
        }
        homeGrid.innerHTML = '';
        payload.data.forEach(function (card) {
          const el = document.createElement('a');
          el.className = 'category-card';
          el.href = card.exploreUrl || 'explore.html';
          el.innerHTML =
            '<img src="' + card.image + '" alt="">' +
            '<span class="category-name" data-i18n="categories.' + card.key + '">' + escapeHtml(card.title) + '</span>';
          homeGrid.appendChild(el);
        });
        homeGrid.querySelectorAll('.category-card').forEach(function (el) {
          el.classList.add('visible');
        });
        if (typeof applyLanguage === 'function') applyLanguage();
      })
      .catch(function (err) {
        homeError.hidden = false;
        homeError.textContent = 'Could not load stays from the server. ' +
          (err && err.message ? err.message : err) +
          ' — start the backend (npm run dev) and open http://localhost:3000';
        if (typeof applyLanguage === 'function') applyLanguage();
      });
  }
})();
