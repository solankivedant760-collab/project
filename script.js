/* ============================================================
   Vedant Solanki — Personal Portfolio Script
   Mobile menu, sticky header, scroll reveal, active nav,
   back to top and contact form
   ============================================================ */

'use strict';

/* Flag that JS is running so the CSS reveal animation is active.
   If this script ever fails to run, the page still shows all content. */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Elements ---------- */
  const header = document.getElementById('header');
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  const yearEl = document.getElementById('year');

  /* ---------- Footer year ---------- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Sticky header ---------- */
  function onScroll() {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 420) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  function closeMenu() {
    menuBtn.classList.remove('active');
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    const open = navLinks.classList.toggle('open');
    menuBtn.classList.toggle('active', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }

  menuBtn.addEventListener('click', toggleMenu);

  navLinks.addEventListener('click', function (e) {
    if (e.target.classList.contains('nav-link')) {
      closeMenu();
    }
  });

  document.addEventListener('click', function (e) {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !menuBtn.contains(e.target)) {
      closeMenu();
    }
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const scrollPos = window.scrollY + header.offsetHeight + 80;
    let currentId = 'home';

    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navAnchors.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Back to top ---------- */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Contact form (client-side only) ---------- */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('contactName');
      const email = document.getElementById('contactEmail');
      const subject = document.getElementById('contactSubject');
      const message = document.getElementById('contactMessage');

      if (!name.value.trim() || !message.value.trim()) {
        formNote.textContent = 'Please fill in your name and message.';
        formNote.classList.add('error');
        return;
      }

      if (email.value.trim() && !isValidEmail(email.value.trim())) {
        formNote.textContent = 'Please enter a valid email address.';
        formNote.classList.add('error');
        return;
      }

      const mailto = [
        'mailto:solankivedant760@gmail.com',
        '?subject=' + encodeURIComponent(subject.value.trim() || 'Portfolio Contact'),
        '&body=' + encodeURIComponent('Name: ' + name.value.trim() + '\n\n' + message.value.trim())
      ].join('');

      window.location.href = mailto;

      formNote.classList.remove('error');
      formNote.textContent = 'Opening your email app...';
      contactForm.reset();
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
});