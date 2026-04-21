/**
 * Charishma Portfolio — script.js
 * Features: Navbar scroll, Hamburger menu, Scroll reveal,
 *           Skill progress bars, Contact form, Lucide icons
 */

// =============================================
// 1. INITIALIZE LUCIDE ICONS
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
});


// =============================================
// 2. NAVBAR — scroll state + hamburger menu
// =============================================
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// Add/remove .scrolled class based on scroll position
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Toggle mobile menu
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close menu on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});


// =============================================
// 3. SCROLL REVEAL — IntersectionObserver
// =============================================
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger sibling cards / timeline items slightly
      const parent = entry.target.closest('.projects-grid, .timeline, .skills-grid');
      let delay = 0;
      if (parent) {
        const siblings = Array.from(
          parent.querySelectorAll('.reveal, .reveal-left, .reveal-right')
        );
        delay = siblings.indexOf(entry.target) * 80;
      }
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -48px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));


// =============================================
// 4. SKILL PROGRESS BARS
// =============================================
const progressFills = document.querySelectorAll('.progress-fill');

const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const targetWidth = el.getAttribute('data-width');
      // Small delay to let the reveal animation finish first
      setTimeout(() => {
        el.style.width = targetWidth + '%';
      }, 200);
      progressObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

progressFills.forEach(fill => progressObserver.observe(fill));


// =============================================
// 5. ACTIVE NAV LINK — highlight current section
// =============================================
const sections = document.querySelectorAll('section[id]');
const navAnchorLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchorLinks.forEach(a => {
        a.classList.toggle(
          'active-link',
          a.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, {
  rootMargin: '-40% 0px -55% 0px'
});

sections.forEach(s => sectionObserver.observe(s));


// =============================================
// 6. CONTACT FORM — validation & success state
// =============================================
const contactForm = document.getElementById('contactForm');
const formNote    = document.getElementById('formNote');
const submitBtn   = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showFormNote('Please fill in all required fields.', 'error');
      return;
    }
    if (!isValidEmail(email)) {
      showFormNote('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate sending (replace with real submission logic / EmailJS / Formspree)
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span> Sending…';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '✓ Message Sent!';
      submitBtn.style.background = '#2E7D5E';
      showFormNote('Thank you! I\'ll get back to you soon 🎉', 'success');
      contactForm.reset();

      // Reset button after 4 seconds
      setTimeout(() => {
        submitBtn.innerHTML = '<i data-lucide="send" class="icon-sm"></i> Send Message';
        submitBtn.style.background = '';
        if (window.lucide) lucide.createIcons();
        formNote.textContent = '';
      }, 4000);
    }, 1400);
  });
}

function showFormNote(message, type) {
  formNote.textContent = message;
  formNote.style.color = type === 'success' ? '#2E7D5E' : '#C0392B';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


// =============================================
// 7. SMOOTH ANCHOR SCROLLING (offset for navbar)
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// =============================================
// 8. SKILL BADGE HOVER — ripple effect
// =============================================
document.querySelectorAll('.badge').forEach(badge => {
  badge.addEventListener('mouseenter', () => {
    badge.style.transition = 'all 0.25s ease';
  });
});


// =============================================
// 9. PROJECT CARD — subtle tilt on hover
// =============================================
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect  = card.getBoundingClientRect();
    const x     = (e.clientX - rect.left) / rect.width  - 0.5; // -0.5 to 0.5
    const y     = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease, box-shadow 0.35s ease';
  });
});


// =============================================
// 10. TYPED TAGLINE (hero) — letter-by-letter reveal
// =============================================
function typeWriter(element, text, speed = 40) {
  element.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
    }
  }, speed);
}

// Run after a short delay to let hero animation settle
const tagline = document.querySelector('.hero-tagline');
if (tagline) {
  const originalText = tagline.textContent;
  setTimeout(() => typeWriter(tagline, originalText, 28), 900);
}


// =============================================
// 11. FOOTER — current year
// =============================================
const footerCopy = document.querySelector('.footer-copy');
if (footerCopy) {
  footerCopy.innerHTML = footerCopy.innerHTML.replace(
    '2025',
    new Date().getFullYear()
  );
}
