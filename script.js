/**
 * ==========================================================================
 * AMIT KUSHWAHA - PORTFOLIO INTERACTIVITY ENGINE
 * Clean, modular, high-efficiency JavaScript
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initThemeToggle();
  initNavbar();
  initMobileMenu();
  initTypewriter();
  initScrollReveal();
  initSkillProgressBars();
  initProjectFiltering();
  initSkillsFiltering();
  initModals();
  initEmailCopy();
  initContactForm();
  initStatsCounters();
  initScrollToTop();
  
  // Re-create icons if Lucide is available
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/* --------------------------------------------------------------------------
   1. THEME SWITCHER (DARK / LIGHT MODE)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  // Retrieve saved theme or prefer-color-scheme
  const savedTheme = localStorage.getItem('ak_portfolio_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('ak_portfolio_theme', newTheme);

    // Refresh lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });
}

/* --------------------------------------------------------------------------
   2. NAVBAR - SCROLL BLUR & ACTIVE LINK HIGHLIGHTING
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');

  if (!navbar) return;

  function updateNavbar() {
    // Background blur trigger
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy
    let currentId = '';
    const scrollPosition = window.scrollY + 180;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();
}

/* --------------------------------------------------------------------------
   3. MOBILE NAVIGATION MENU
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  const links = document.querySelectorAll('.nav-link, .nav-btn');

  if (!toggleBtn || !navLinks) return;

  function openMenu() {
    toggleBtn.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    navLinks.classList.add('active');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('active');
    if (isOpen) closeMenu();
    else openMenu();
  });

  navOverlay.addEventListener('click', closeMenu);

  links.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/* --------------------------------------------------------------------------
   4. TYPEWRITER EFFECT
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const textElement = document.getElementById('typingText');
  if (!textElement) return;

  const roles = [
    'Software Engineer',
    'Full Stack Developer',
    'C++ & DSA Specialist',
    'Creative Problem Solver'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      charIdx--;
      textElement.textContent = currentRole.substring(0, charIdx);
      typingSpeed = 40;
    } else {
      charIdx++;
      textElement.textContent = currentRole.substring(0, charIdx);
      typingSpeed = 90;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typingSpeed = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 800);
}

/* --------------------------------------------------------------------------
   5. SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. SKILL BARS ANIMATION
   -------------------------------------------------------------------------- */
function initSkillProgressBars() {
  const progressBars = document.querySelectorAll('.skill-bar-fill');
  if (!progressBars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetProgress = bar.getAttribute('data-progress');
        setTimeout(() => {
          bar.style.width = targetProgress;
        }, 150);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.25 });

  progressBars.forEach((bar) => observer.observe(bar));
}

/* --------------------------------------------------------------------------
   7. PROJECT FILTERING
   -------------------------------------------------------------------------- */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('.proj-filter-btn');
  const projectCards = document.querySelectorAll('.projects-grid .project-card');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-proj-filter');

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. SKILLS FILTERING
   -------------------------------------------------------------------------- */
function initSkillsFiltering() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const skillCards = document.querySelectorAll('.skills-grid .skill-item-card');

  if (!filterTabs.length || !skillCards.length) return;

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filterVal = tab.getAttribute('data-filter');

      skillCards.forEach((card) => {
        const cat = card.getAttribute('data-category') || '';
        if (filterVal === 'all' || cat.includes(filterVal)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   9. MODALS SYSTEM
   -------------------------------------------------------------------------- */
function initModals() {
  const openButtons = document.querySelectorAll('.modal-open-btn');
  const closeButtons = document.querySelectorAll('.modal-close-btn, .modal-dismiss');
  const overlays = document.querySelectorAll('.modal-overlay');

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.getAttribute('data-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      overlays.forEach((o) => o.classList.remove('active'));
      document.body.style.overflow = '';
    });
  });

  overlays.forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // ESC key dismiss
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      overlays.forEach((o) => o.classList.remove('active'));
      document.body.style.overflow = '';
    }
  });
}

/* --------------------------------------------------------------------------
   10. EMAIL COPY TO CLIPBOARD
   -------------------------------------------------------------------------- */
function initEmailCopy() {
  const copyBox = document.getElementById('copyEmailBox');
  const quickEmail = document.getElementById('quickEmail');
  const toast = document.getElementById('copyToast');

  function triggerCopy(email) {
    navigator.clipboard.writeText(email).then(() => {
      if (toast) {
        toast.classList.add('active');
        setTimeout(() => {
          toast.classList.remove('active');
        }, 3000);
      }
    }).catch(() => {
      // Fallback
      alert(`Copied: ${email}`);
    });
  }

  if (copyBox) {
    copyBox.addEventListener('click', () => {
      triggerCopy('amitkushwaha5915@gmail.com');
    });
  }

  if (quickEmail) {
    quickEmail.addEventListener('click', () => {
      triggerCopy('amitkushwaha5915@gmail.com');
    });
  }
}

/* --------------------------------------------------------------------------
   11. CONTACT FORM HANDLER
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('formSubmitBtn');
  const toast = document.getElementById('formToast');

  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const messageInput = document.getElementById('formMessage');

    // Validation
    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
      alert('Please fill in all required fields.');
      return;
    }

    // Button feedback
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Sending Message...</span>';
    submitBtn.disabled = true;

    // Simulate sending delay
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      form.reset();

      if (toast) {
        toast.classList.add('active');
        if (window.lucide) window.lucide.createIcons();
        setTimeout(() => {
          toast.classList.remove('active');
        }, 6000);
      }
    }, 1200);
  });
}

/* --------------------------------------------------------------------------
   12. STATS COUNTERS
   -------------------------------------------------------------------------- */
function initStatsCounters() {
  const statsSection = document.querySelector('.hero-stats');
  if (!statsSection) return;

  function animateCounter(el, target, suffix = '', duration = 1800) {
    let start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll('[data-count]');
        counters.forEach((counter) => {
          const target = parseInt(counter.getAttribute('data-count'), 10) || 0;
          const suffix = counter.getAttribute('data-suffix') || '';
          animateCounter(counter, target, suffix);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

/* --------------------------------------------------------------------------
   13. SCROLL TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initScrollToTop() {
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 450) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}