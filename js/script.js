/* =========================================================
   NexaTech Solutions — Main JavaScript
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Sticky Navbar + Scroll To Top ---------- */
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  function handleScroll() {
    const scrolled = window.scrollY > 40;
    if (navbar) navbar.classList.toggle('scrolled', scrolled);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  }
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Responsive Hamburger Menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Close menu on link click (mobile)
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }

  /* ---------- Active Navigation Link ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(function (link) {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- Smooth Scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 90;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Fade-in Sections on Scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- Counter Animation (Statistics) ---------- */
  const counters = document.querySelectorAll('.stat-num[data-target]');
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  if (counters.length) {
    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { counterObserver.observe(el); });
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------- Portfolio Filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(function (card) {
        const cat = card.getAttribute('data-cat');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  /* ---------- FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    question.addEventListener('click', function () {
      const isActive = item.classList.contains('active');
      faqItems.forEach(function (other) {
        other.classList.remove('active');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Contact Form Validation ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const successBox = document.getElementById('formSuccess');

    function setError(group, message) {
      group.classList.add('error');
      const msg = group.querySelector('.error-msg');
      if (msg) msg.textContent = message;
    }
    function clearError(group) {
      group.classList.remove('error');
    }

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('cf-name');
      const email = document.getElementById('cf-email');
      const phone = document.getElementById('cf-phone');
      const subject = document.getElementById('cf-subject');
      const message = document.getElementById('cf-message');

      // Name
      if (!name.value.trim() || name.value.trim().length < 3) {
        setError(name.closest('.form-group'), 'Please enter your full name (min 3 characters).');
        valid = false;
      } else {
        clearError(name.closest('.form-group'));
      }

      // Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        setError(email.closest('.form-group'), 'Please enter a valid email address.');
        valid = false;
      } else {
        clearError(email.closest('.form-group'));
      }

      // Phone (optional but validate format if filled)
      const phonePattern = /^[0-9+\-\s()]{7,20}$/;
      if (phone.value.trim() && !phonePattern.test(phone.value.trim())) {
        setError(phone.closest('.form-group'), 'Please enter a valid phone number.');
        valid = false;
      } else {
        clearError(phone.closest('.form-group'));
      }

      // Subject
      if (!subject.value.trim()) {
        setError(subject.closest('.form-group'), 'Please enter a subject.');
        valid = false;
      } else {
        clearError(subject.closest('.form-group'));
      }

      // Message
      if (!message.value.trim() || message.value.trim().length < 10) {
        setError(message.closest('.form-group'), 'Message should be at least 10 characters.');
        valid = false;
      } else {
        clearError(message.closest('.form-group'));
      }

      if (valid) {
        if (successBox) {
          successBox.classList.add('show');
          successBox.textContent = '';
          const icon = document.createElement('i');
          icon.className = 'fa-solid fa-circle-check';
          successBox.appendChild(icon);
          successBox.appendChild(document.createTextNode(' Thank you! Your message has been sent successfully. We will get back to you soon.'));
        }
        contactForm.reset();
        setTimeout(function () {
          if (successBox) successBox.classList.remove('show');
        }, 6000);
      }
    });
  }

});
