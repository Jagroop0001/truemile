/* =====================================================================
   TrueMile ELD: javascript.js
   Handles: mobile menu, smooth scrolling, hero carousel,
   screenshot carousel, contact form and footer year.
   ===================================================================== */
(function () {
  'use strict';

  /* ---- Settings you can change ------------------------------------- */
  var CONTACT_EMAIL = 'your-email@example.com'; // the contact form opens an email to this address
  var SLIDE_INTERVAL_MS = 6000;                 // time between hero slides

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (err) {
    reduceMotion = false;
  }

  /* ---- Mobile menu -------------------------------------------------- */
  var nav = document.getElementById('site-nav');
  var navToggle = document.querySelector('.nav-toggle');

  function setMenu(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });
  }

  /* ---- Smooth scrolling for every link that points to a section ----- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href').slice(1);
      var target = id ? document.getElementById(id) : null;
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (window.history && history.replaceState) history.replaceState(null, '', '#' + id);
      setMenu(false);
    });
  });

  /* ---- Hero carousel ------------------------------------------------ */
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = hero.querySelectorAll('.slide');
    var dots = hero.querySelectorAll('.dot');
    var current = 0;
    var timer = null;

    var show = function (index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === current);
        slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === current);
      });
    };

    var stop = function () {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    var start = function () {
      stop();
      if (reduceMotion || slides.length < 2) return;
      timer = setInterval(function () { show(current + 1); }, SLIDE_INTERVAL_MS);
    };

    var prev = hero.querySelector('.hero-arrow.prev');
    var next = hero.querySelector('.hero-arrow.next');
    if (prev) prev.addEventListener('click', function () { show(current - 1); start(); });
    if (next) next.addEventListener('click', function () { show(current + 1); start(); });
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { show(i); start(); });
    });

    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', start);

    show(0);
    start();
  }

  /* ---- Driver app screenshot carousel ------------------------------- */
  var track = document.getElementById('shots-track');
  var shotsPrev = document.querySelector('.shots-prev');
  var shotsNext = document.querySelector('.shots-next');

  function scrollShots(direction) {
    if (!track) return;
    var amount = Math.max(260, track.clientWidth * 0.8) * direction;
    track.scrollBy({ left: amount, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  if (shotsPrev) shotsPrev.addEventListener('click', function () { scrollShots(-1); });
  if (shotsNext) shotsNext.addEventListener('click', function () { scrollShots(1); });

  /* ---- Contact form -------------------------------------------------
     There is no server in this project, so the form opens the visitor's
     email app with the message filled in. To send messages to a form
     service instead, replace this handler with your service's code.     */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var subject = (data.get('subject') || 'Message from the TrueMile ELD website').toString();
      var body =
        'Name: ' + data.get('name') + '\n' +
        'Email: ' + data.get('email') + '\n\n' +
        data.get('message');
      window.location.href =
        'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
    });
  }

  /* ---- Footer year -------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
