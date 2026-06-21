/* ============================================
   WATCH WORLD — script.js
   All interactive functionality
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ===== 1. NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  // ===== 2. HAMBURGER MOBILE MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const bars = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      bars[0].style.cssText = 'transform: rotate(45deg) translate(5px,5px)';
      bars[1].style.opacity = '0';
      bars[2].style.cssText = 'transform: rotate(-45deg) translate(5px,-5px)';
    } else {
      bars.forEach(b => b.style.cssText = '');
    }
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(b => b.style.cssText = '');
    });
  });


  // ===== 3. LIVE CLOCK (Watch Hands) =====
  const hourHand   = document.getElementById('hourHand');
  const minuteHand = document.getElementById('minuteHand');
  const secondHand = document.getElementById('secondHand');

  function updateClock() {
    const now  = new Date();
    const h    = now.getHours() % 12;
    const m    = now.getMinutes();
    const s    = now.getSeconds();
    const ms   = now.getMilliseconds();

    const sDeg = (s + ms / 1000) * 6;
    const mDeg = (m + s / 60)    * 6;
    const hDeg = (h + m / 60)    * 30;

    if (secondHand) secondHand.style.transform = `rotate(${sDeg}deg)`;
    if (minuteHand) minuteHand.style.transform = `rotate(${mDeg}deg)`;
    if (hourHand)   hourHand.style.transform   = `rotate(${hDeg}deg)`;
  }

  updateClock();
  setInterval(updateClock, 50);


  // ===== 4. COUNTER ANIMATION (Stats) =====
  const counters = document.querySelectorAll('.stat-num');

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-target'));
    const duration = 1800;
    const step     = target / (duration / 16);
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + '+';
    }, 16);
  }

  // Trigger counter when stats section is visible
  const statsBar = document.querySelector('.stats-bar');
  let countersStarted = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        counters.forEach(counter => animateCounter(counter));
      }
    });
  }, { threshold: 0.3 });

  if (statsBar) statsObserver.observe(statsBar);


  // ===== 5. SCROLL FADE-IN ANIMATION =====
  const fadeEls = document.querySelectorAll(
    '.brand-card, .product-card, .why-item, .contact-item, .stat-item, .about-content, .about-visual'
  );

  fadeEls.forEach(el => el.classList.add('fade-in'));

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * (Array.from(fadeEls).indexOf(entry.target) % 5));
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(el => fadeObserver.observe(el));


  // ===== 6. ACTIVE NAV LINK ON SCROLL =====
  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.getAttribute('id');
      }
    });
    navAnchors.forEach(a => {
      a.style.color = '';
      if (a.getAttribute('href') === '#' + current) {
        a.style.color = 'var(--gold)';
      }
    });
  });


  // ===== 7. CONTACT FORM =====
  window.handleForm = function(e) {
    e.preventDefault();
    const success = document.getElementById('formSuccess');
    const btn = e.target.querySelector('button[type="submit"]');

    btn.textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      success.classList.add('show');
      btn.textContent = 'Send Message ✓';
      btn.style.background = '#4caf7d';
      e.target.reset();

      setTimeout(() => {
        success.classList.remove('show');
        btn.textContent = 'Send Message';
        btn.style.background = '';
        btn.disabled = false;
      }, 4000);
    }, 1200);
  };


  // ===== 8. SMOOTH ANCHOR SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 10;
        window.scrollTo({
          top: target.offsetTop - offset,
          behavior: 'smooth'
        });
      }
    });
  });


  // ===== 9. ADD TO CART BUTTON =====
  const cartBtns = document.querySelectorAll('.btn-cart');
  let cartCount  = 0;

  cartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cartCount++;
      btn.innerHTML = '<i class="fas fa-check"></i>';
      btn.style.background = 'var(--gold)';
      btn.style.color = '#000';

      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-shopping-bag"></i>';
        btn.style.background = '';
        btn.style.color = '';
      }, 1500);

      // Shake cart icon in navbar
      const cartIcon = document.querySelector('.fa-shopping-bag.nav-icon');
      if (cartIcon) {
        cartIcon.style.transform = 'scale(1.4)';
        cartIcon.style.color = 'var(--gold)';
        setTimeout(() => {
          cartIcon.style.transform = '';
          cartIcon.style.color = '';
        }, 400);
      }
    });
  });


  // ===== 10. PARALLAX HERO BG TEXT =====
  const heroBgText = document.querySelector('.hero-bg-text');
  window.addEventListener('scroll', () => {
    if (heroBgText) {
      const scrollY = window.scrollY;
      heroBgText.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.15}px))`;
    }
  });


  console.log('%c⌚ WATCH WORLD', 'color: #d4af37; font-size: 20px; font-weight: bold;');
  console.log('%cLuxury Watch Retailer — Bangladesh', 'color: #888; font-size: 12px;');

});
