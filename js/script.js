document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => preloader.classList.add('hidden'));
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1200);

  /* ---------- Photo slots: auto-load real images when present ---------- */
  document.querySelectorAll('.photo-slot[data-photo]').forEach(slot => {
    const src = slot.getAttribute('data-photo');
    const img = new Image();
    img.onload = () => {
      slot.style.backgroundImage = `url('${src}')`;
      slot.classList.add('loaded');
    };
    img.onerror = () => { /* keep placeholder styling */ };
    img.src = src;
  });

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll);

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById('hamburger');
  hamburger.addEventListener('click', () => {
    const open = navbar.classList.toggle('menu-open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('menu-open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', false);
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach(item => revealObserver.observe(item));

  /* ---------- Animated stat counters ---------- */
  const statEls = document.querySelectorAll('.stat-num');
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = target * progress;
      el.textContent = isDecimal ? value.toFixed(1) : Math.floor(value).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
    };
    requestAnimationFrame(tick);
  };
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => statObserver.observe(el));

  /* ---------- Gallery lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxPhoto = document.getElementById('lightboxPhoto');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-photo');
      const caption = item.getAttribute('data-caption') || '';
      lightboxPhoto.style.backgroundImage = item.classList.contains('loaded')
        ? `url('${src}')` : '';
      lightboxPhoto.classList.toggle('loaded', item.classList.contains('loaded'));
      lightboxPhoto.setAttribute('data-photo', src);
      lightboxCaption.textContent = caption;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  };
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- Testimonial slider ---------- */
  const track = document.getElementById('testiTrack');
  const dotsWrap = document.getElementById('testiDots');
  const cards = track.children;
  let current = 0;
  let autoTimer;

  for (let i = 0; i < cards.length; i++) {
    const dot = document.createElement('button');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  }
  const dots = dotsWrap.children;

  function goTo(index) {
    current = (index + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    Array.from(dots).forEach((d, i) => d.classList.toggle('active', i === current));
  }
  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 6000);
  }
  function stopAuto() { clearInterval(autoTimer); }
  startAuto();
  track.parentElement.addEventListener('mouseenter', stopAuto);
  track.parentElement.addEventListener('mouseleave', startAuto);

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Contact form (static demo) ---------- */
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    success.classList.add('show');
    form.reset();
    setTimeout(() => success.classList.remove('show'), 6000);
  });

  /* ---------- Newsletter form (static demo) ---------- */
  const newsForm = document.getElementById('newsForm');
  newsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = newsForm.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'Joined!';
    newsForm.reset();
    setTimeout(() => btn.textContent = original, 2500);
  });

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Click-anywhere paintball splat ---------- */
  const splatLayer = document.getElementById('splatLayer');
  const splatColors = ['#ff6b1a', '#c6ff1e', '#ff2e7e', '#1ec8ff', '#ffd31a', '#a259ff'];

  function fireSplat(x, y) {
    const color = splatColors[Math.floor(Math.random() * splatColors.length)];
    const instance = document.createElement('div');
    instance.className = 'splat-instance';
    instance.style.left = x + 'px';
    instance.style.top = y + 'px';

    // incoming ball, flies in from a random nearby angle
    const ball = document.createElement('span');
    ball.className = 'splat-ball';
    const flyAngle = Math.random() * Math.PI * 2;
    const flyDist = 70 + Math.random() * 50;
    ball.style.setProperty('--fx', Math.cos(flyAngle) * flyDist + 'px');
    ball.style.setProperty('--fy', Math.sin(flyAngle) * flyDist + 'px');
    ball.style.background = `radial-gradient(circle at 35% 30%, #fff, ${color} 55%, ${color})`;
    instance.appendChild(ball);

    // main splat blob on impact
    const main = document.createElement('span');
    main.className = 'splat-main';
    main.style.background = color;
    instance.appendChild(main);

    // scattered droplets
    const dropletCount = 6 + Math.floor(Math.random() * 5);
    for (let i = 0; i < dropletCount; i++) {
      const drop = document.createElement('span');
      drop.className = 'splat-drop';
      const angle = Math.random() * Math.PI * 2;
      const dist = 14 + Math.random() * 38;
      const size = 4 + Math.random() * 10;
      drop.style.width = size + 'px';
      drop.style.height = size + 'px';
      drop.style.background = color;
      drop.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      drop.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      instance.appendChild(drop);
    }

    splatLayer.appendChild(instance);
    setTimeout(() => instance.remove(), 850);
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('input, textarea, select, .lightbox, .faq-q')) return;
    fireSplat(e.clientX, e.clientY);
  });

});
