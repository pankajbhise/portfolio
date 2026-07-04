/**
 * main.js
 * Portfolio site behavior: theme toggle, mobile nav, scroll-spy,
 * scroll-reveal animations, skill bars, hero typing effect,
 * skills/project filters, timeline expand/collapse, and the
 * contact form.
 *
 * All modules are self-contained functions initialized once the
 * DOM is ready, and rely only on elements that exist in index.html.
 */

document.addEventListener('DOMContentLoaded', function () {
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initScrollReveal();
  initSkillBars();
  initTypingEffect();
  initSkillsFilter();
  initProjectFilter();
  initTimelineToggle();
  initContactForm();
  initFooterYear();
});

/* ---------------------------------------------------------
   Theme toggle (dark / light) with persistence
   --------------------------------------------------------- */
function initThemeToggle() {
  var body = document.body;
  var themeBtn = document.getElementById('themeToggle');
  if (!themeBtn) return;

  var savedTheme = localStorage.getItem('pb-theme');
  if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    body.setAttribute('data-theme', 'light');
  }

  function syncIcon() {
    themeBtn.textContent = body.getAttribute('data-theme') === 'light' ? '☀️' : '🌙';
  }
  syncIcon();

  themeBtn.addEventListener('click', function () {
    var next = body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    body.setAttribute('data-theme', next);
    localStorage.setItem('pb-theme', next);
    syncIcon();
  });
}

/* ---------------------------------------------------------
   Mobile navigation (hamburger menu)
   --------------------------------------------------------- */
function initMobileNav() {
  var burger = document.getElementById('navBurger');
  var navLinks = document.getElementById('navLinks');
  if (!burger || !navLinks) return;

  burger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------------------------------------------------------
   Scroll-spy: highlight the active nav link on scroll
   --------------------------------------------------------- */
function initScrollSpy() {
  var navLinks = document.getElementById('navLinks');
  var sections = document.querySelectorAll('section[id]');
  if (!navLinks || !sections.length) return;

  function onScroll() {
    var scrollPos = window.scrollY + 90;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var link = navLinks.querySelector('a[href="#' + section.id + '"]');
      if (!link) return;
      link.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
    });
  }

  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------------------------------------------------------
   Scroll-reveal: fade/slide elements in as they enter view
   --------------------------------------------------------- */
function initScrollReveal() {
  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(function (el) { observer.observe(el); });
}

/* ---------------------------------------------------------
   Animate skill proficiency bars when they scroll into view
   --------------------------------------------------------- */
function initSkillBars() {
  var bars = document.querySelectorAll('.bar span');
  if (!bars.length) return;

  if (!('IntersectionObserver' in window)) {
    bars.forEach(function (bar) { bar.style.width = bar.getAttribute('data-w') + '%'; });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var bar = entry.target;
        bar.style.width = bar.getAttribute('data-w') + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(function (bar) { observer.observe(bar); });
}

/* ---------------------------------------------------------
   Hero typing effect: cycles through role titles
   --------------------------------------------------------- */
function initTypingEffect() {
  var typingEl = document.getElementById('typingText');
  if (!typingEl) return;

  var roles = ['.NET Developer', 'Full-Stack Developer', 'Cloud Learner', 'Technology Enthusiast'];
  var roleIndex = 0;
  var charIndex = 0;
  var deleting = false;

  function tick() {
    var current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 45 : 85);
  }

  tick();
}

/* ---------------------------------------------------------
   Skills section: filter skill groups by category
   --------------------------------------------------------- */
function initSkillsFilter() {
  var tabs = document.getElementById('skillsTabs');
  var groups = document.querySelectorAll('#skillGroups .skill-group');
  if (!tabs || !groups.length) return;

  tabs.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (!button) return;

    tabs.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
    button.classList.add('active');

    var filter = button.getAttribute('data-filter');
    groups.forEach(function (group) {
      var match = filter === 'all' || group.getAttribute('data-cat') === filter;
      group.style.display = match ? '' : 'none';
    });
  });
}

/* ---------------------------------------------------------
   Projects section: filter project cards by technology
   --------------------------------------------------------- */
function initProjectFilter() {
  var filterBar = document.getElementById('projectFilters');
  var cards = document.querySelectorAll('#projectGrid .project-card');
  if (!filterBar || !cards.length) return;

  filterBar.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (!button) return;

    filterBar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
    button.classList.add('active');

    var filter = button.getAttribute('data-filter');
    cards.forEach(function (card) {
      var categories = (card.getAttribute('data-cats') || '').split(' ');
      var match = filter === 'all' || categories.indexOf(filter) !== -1;
      card.style.display = match ? '' : 'none';
    });
  });
}

/* ---------------------------------------------------------
   Experience timeline: expand/collapse role details
   --------------------------------------------------------- */
function initTimelineToggle() {
  var cards = document.querySelectorAll('.tl-card[role="button"]');
  if (!cards.length) return;

  cards.forEach(function (card) {
    function toggle() {
      var item = card.closest('.tl-item');
      var isOpen = item.classList.toggle('open');
      card.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    card.addEventListener('click', toggle);
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });
}

/* ---------------------------------------------------------
   Contact form: client-side validation + mailto fallback
   (no backend is wired up yet)
   --------------------------------------------------------- */
function initContactForm() {
  var form = document.getElementById('contactForm');
  var statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  function setError(fieldId, message) {
    var span = form.querySelector('[data-error-for="' + fieldId + '"]');
    if (span) span.textContent = message || '';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var subject = form.subject.value.trim();
    var message = form.message.value.trim();
    var isValid = true;

    ['cf-name', 'cf-email', 'cf-subject', 'cf-message'].forEach(function (id) { setError(id, ''); });

    if (!name) { setError('cf-name', 'Please enter your name.'); isValid = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('cf-email', 'Please enter a valid email address.');
      isValid = false;
    }
    if (!subject) { setError('cf-subject', 'Please add a subject.'); isValid = false; }
    if (!message || message.length < 10) {
      setError('cf-message', 'Message should be at least 10 characters.');
      isValid = false;
    }

    if (!isValid) {
      statusEl.textContent = 'Please fix the highlighted fields.';
      statusEl.className = 'form-status error';
      return;
    }

    var mailto = 'mailto:pankajb.7100@gmail.com'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
    window.location.href = mailto;

    statusEl.textContent = 'Opening your email client to send this message...';
    statusEl.className = 'form-status success';
    form.reset();
  });
}

/* ---------------------------------------------------------
   Footer: auto-updating copyright year
   --------------------------------------------------------- */
function initFooterYear() {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
