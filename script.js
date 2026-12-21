const navBar = document.querySelector('.nav__bar');
const navToggle = document.querySelector('.nav__toggle');

navToggle?.addEventListener('click', () => {
  const open = navBar.classList.toggle('menu-open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Mbyll menunë' : 'Hap menunë');
});

document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', () => {
    navBar.classList.remove('menu-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const counters = document.querySelectorAll('[data-count]');
// TODO: Replace this front-end-only handler with the newsletter subscription endpoint.
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.querySelector('.newsletter-status').textContent = 'Ky formular nuk është lidhur ende. Mesazhi nuk u dërgua.';
  });
});
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const formatNumber = value => new Intl.NumberFormat('sq-AL').format(value);

const runCounter = element => {
  const target = Number(element.dataset.count);
  if (reduceMotion) {
    element.textContent = formatNumber(target);
    return;
  }
  const duration = 1400;
  const start = performance.now();
  const tick = now => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = formatNumber(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      runCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.55 });
  counters.forEach(counter => counterObserver.observe(counter));
} else {
  counters.forEach(runCounter);
}

