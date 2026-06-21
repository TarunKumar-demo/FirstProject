/* ═══════════════════════════════════════
   PORTFOLIO SCRIPT  — fully responsive
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Detect touch / pointer type ── */
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ── Custom Cursor (desktop only) ── */
  if (!isTouch) {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
      document.body.classList.add('cursor-active');
    });

    (function animateFollower() {
      followerX += (mouseX - followerX) * 0.25;
      followerY += (mouseY - followerY) * 0.25;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    })();

    const interactables = document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .badge, .hamburger');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '16px';
        cursor.style.height = '16px';
        follower.style.width = '50px';
        follower.style.height = '50px';
        follower.style.borderColor = 'rgba(232,255,71,0.6)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '8px';
        cursor.style.height = '8px';
        follower.style.width = '32px';
        follower.style.height = '32px';
        follower.style.borderColor = 'rgba(232,255,71,0.4)';
      });
    });
  }

  /* ── Navbar Scroll Effect ── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Mobile Menu ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  let menuOpen = false;

  const toggleMenu = (open) => {
    menuOpen = open;
    mobileMenu.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = menuOpen ? 'translateY(7px) rotate(45deg)' : '';
    spans[1].style.opacity = menuOpen ? '0' : '';
    spans[2].style.transform = menuOpen ? 'translateY(-7px) rotate(-45deg)' : '';
  };

  hamburger.addEventListener('click', () => toggleMenu(!menuOpen));
  mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) toggleMenu(false);
  });

  /* ── Scroll Reveal ── */
  const revealSelectors = [
    '.about-grid', '.skill-card', '.project-card',
    '.cert-card', '.contact-inner', '.about-stats',
    '.section-title', '.section-label', '.contact-bg-text',
  ];
  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      const isCard = el.classList.contains('skill-card') ||
        el.classList.contains('project-card') ||
        el.classList.contains('cert-card');
      if (isCard) el.style.transitionDelay = `${i * 70}ms`;
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── Active Nav Link on Scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const activateLink = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    navLinks.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
    });
  };
  window.addEventListener('scroll', activateLink, { passive: true });

  /* ── Project card glow follows mouse (desktop only) ── */
  if (!isTouch) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        const glow = card.querySelector('.project-glow');
        if (glow) {
          glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(232,255,71,0.06) 0%, transparent 60%)`;
        }
      });
    });
  }

  /* ── Parallax hero bg text (desktop only, reduced motion check) ── */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isTouch && !prefersReduced) {
    const heroBgText = document.querySelector('.hero-bg-text');
    if (heroBgText) {
      window.addEventListener('scroll', () => {
        heroBgText.style.transform = `translateY(calc(-50% + ${window.scrollY * 0.12}px))`;
      }, { passive: true });
    }
  }

  /* ── Typing animation for hero subtitle ── */
  const heroSub = document.querySelector('.hero-sub');
  if (heroSub) {
    const originalText = heroSub.textContent.trim();
    heroSub.textContent = '';
    let charIndex = 0;
    const typeNext = () => {
      if (charIndex < originalText.length) {
        heroSub.textContent += originalText[charIndex++];
        setTimeout(typeNext, prefersReduced ? 0 : 55);
      }
    };
    if (prefersReduced) {
      heroSub.textContent = originalText;
    } else {
      setTimeout(typeNext, 900);
    }
  }

  /* ── Stat count-up ── */
  const stats = document.querySelectorAll('.stat-num');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const suffix = el.textContent.includes('+') ? '+' : '';
      const target = parseInt(el.textContent);
      if (isNaN(target)) return;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 30));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current + suffix;
      }, 40);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  stats.forEach(s => countObserver.observe(s));

  /* ── Skill tag hover stagger (desktop only) ── */
  if (!isTouch) {
    document.querySelectorAll('.skill-card').forEach(card => {
      const tags = card.querySelectorAll('.tags span');
      card.addEventListener('mouseenter', () => {
        tags.forEach((tag, i) => {
          tag.style.transitionDelay = `${i * 25}ms`;
          tag.style.transform = 'translateY(-2px)';
        });
      });
      card.addEventListener('mouseleave', () => {
        tags.forEach(tag => {
          tag.style.transitionDelay = '';
          tag.style.transform = '';
        });
      });
    });
  }

});
