/* ============================================================
   La Tagliatella — main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────
     1. Scroll progress bar
  ───────────────────────────────────────── */
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollH   = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      progressBar.style.width = (scrollTop / scrollH * 100) + '%';
    }, { passive: true });
  }

  /* ─────────────────────────────────────────
     2. Navbar: scroll-aware style
  ───────────────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // init on load
  }

  /* ─────────────────────────────────────────
     3. Fade-up on scroll (IntersectionObserver)
  ───────────────────────────────────────── */
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    fadeEls.forEach(el => observer.observe(el));
  }

  /* ─────────────────────────────────────────
     4. 3D Carousel (GSAP + Observer)
  ───────────────────────────────────────── */
  const carouselEl = document.querySelector('.carousel-3d');
  if (carouselEl && typeof gsap !== 'undefined' && typeof Observer !== 'undefined') {
    const items = carouselEl.querySelectorAll('.carousel-item-3d');
    const total = items.length;
    const radius = 280;
    const progress = { value: 0 };

    Observer.create({
      target: carouselEl,
      type: 'wheel,pointer',
      onPress:   () => { carouselEl.style.cursor = 'grabbing'; },
      onRelease: () => { carouselEl.style.cursor = 'grab'; },
      onChange: (self) => {
        gsap.killTweensOf(progress);
        const delta = self.event.type === 'wheel'
          ? self.deltaY * -0.0004
          : self.deltaX * 0.04;
        gsap.to(progress, { duration: 2, ease: 'power4.out', value: `+=${delta}` });
      }
    });

    const render = () => {
      items.forEach((item, i) => {
        const theta = i / total - progress.value;
        const x = -Math.sin(theta * Math.PI * 2) * radius;
        const z =  Math.cos(theta * Math.PI * 2) * radius;
        item.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${360 * -theta}deg)`;
      });
    };
    gsap.ticker.add(render);
  }

  /* ─────────────────────────────────────────
     5. Lightbox for dish images
  ───────────────────────────────────────── */
  const overlay   = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lightbox-img');
  const lbClose   = document.getElementById('lightbox-close');

  if (overlay && lbImg) {
    document.querySelectorAll('.dish-img-wrap img').forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLB = () => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    lbClose.addEventListener('click', closeLB);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeLB();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLB();
    });
  }

  /* ─────────────────────────────────────────
     6. Reservation form — validation + confirm
  ───────────────────────────────────────── */
  const reservaForm = document.getElementById('reserva-form');
  if (reservaForm) {
    reservaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!reservaForm.checkValidity()) {
        reservaForm.classList.add('was-validated');
        return;
      }
      // Show success message
      const successMsg = document.getElementById('form-success');
      if (successMsg) {
        reservaForm.style.display = 'none';
        successMsg.style.display = 'block';
      }
    });
  }

});
