/* =============================================
   BULUT EMLAK — emlak-script.js
   ============================================= */

(function () {
  'use strict';

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  /* ---- BACK TO TOP ---- */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- HAMBURGER MENU ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ---- HERO BG PARALLAX / LOAD ---- */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    const img = new Image();
    img.onload = () => {
      heroBg.classList.add('loaded');
    };
    img.src = heroBg.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/, '$1');

    // Parallax on scroll
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      heroBg.style.transform = `scale(1) translateY(${scrolled * 0.3}px)`;
    });
  }

  /* ---- REVEAL ANIMATIONS (IntersectionObserver) ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  /* ---- PACKAGE PREVIEW TABS ---- */
  const previewTabs = document.querySelectorAll('.preview-tab');
  const previewContents = document.querySelectorAll('.preview-content');

  previewTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Update active tab
      previewTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update active preview
      previewContents.forEach(c => c.classList.remove('active'));
      const activeContent = document.getElementById('preview-' + target);
      if (activeContent) activeContent.classList.add('active');
    });
  });

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;

      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gönderiliyor...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        formSuccess.style.display = 'flex';
        contactForm.reset();

        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 5000);
      }, 1500);
    });
  }

  /* ---- SMOOTH scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight - 12;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  /* ---- COUNTER ANIMATION for hero stats ---- */
  const statNums = document.querySelectorAll('.stat-num');

  function animateCounter(el) {
    const text = el.textContent;
    const numMatch = text.match(/[\d,.]+/);
    if (!numMatch) return;

    const rawNum = numMatch[0].replace(/\./g, '').replace(',', '.');
    const num = parseFloat(rawNum);
    const suffix = text.replace(numMatch[0], '');
    const prefix = text.indexOf(numMatch[0]) > 0 ? text.slice(0, text.indexOf(numMatch[0])) : '';

    const duration = 1800;
    const steps = 60;
    const increment = num / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, num);

      // Format number
      let display;
      if (Number.isInteger(num) && num >= 1000) {
        display = Math.round(current).toLocaleString('tr-TR');
      } else if (!Number.isInteger(num)) {
        display = current.toFixed(0);
      } else {
        display = Math.round(current).toString();
      }

      el.textContent = prefix + display + suffix;

      if (step >= steps) {
        el.textContent = text; // restore original formatted text
        clearInterval(timer);
      }
    }, duration / steps);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => animateCounter(entry.target), 300);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => statsObserver.observe(el));

  /* ---- Filter bar hover UX ---- */
  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.removeAttribute('style'));
      tab.style.background = 'var(--off-white)';
    });
  });

})();
