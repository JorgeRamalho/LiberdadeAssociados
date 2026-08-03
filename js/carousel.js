(() => {
  const carousel = document.getElementById('heroCarousel');
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');
  const dotsWrap = carousel.querySelector('.carousel-dots');
  const autoplayDelay = Number(carousel.dataset.autoplay) || 6000;

  if (slides.length < 2) return;

  let current = slides.findIndex((slide) => slide.classList.contains('is-active'));
  if (current < 0) current = 0;

  let timer = null;
  let paused = false;

  const dots = slides.map((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Ir para imagem ${index + 1}`);
    dot.addEventListener('click', () => goTo(index));
    dotsWrap.appendChild(dot);
    return dot;
  });

  const render = () => {
    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === current);
    });
    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === current);
      dot.setAttribute('aria-selected', String(index === current));
    });
  };

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    render();
    restartAutoplay();
  };

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  const stopAutoplay = () => {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (paused) return;
    timer = window.setInterval(next, autoplayDelay);
  };

  const restartAutoplay = () => {
    stopAutoplay();
    startAutoplay();
  };

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);

  carousel.addEventListener('mouseenter', () => {
    paused = true;
    stopAutoplay();
  });

  carousel.addEventListener('mouseleave', () => {
    paused = false;
    startAutoplay();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoplay();
    } else if (!paused) {
      startAutoplay();
    }
  });

  render();
  startAutoplay();
})();
