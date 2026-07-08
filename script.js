// === NAV SCROLL ===
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// === CONTACT FORM ===
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('cf-name').value.trim();
  const phone = document.getElementById('cf-phone').value.trim();

  if (!name) { highlight('cf-name'); return; }
  if (!phone) { highlight('cf-phone'); return; }

  const btn = document.getElementById('contact-submit-btn');
  btn.innerHTML = 'Sending… <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  btn.disabled = true;

  setTimeout(() => {
    form.classList.add('hidden');
    success.classList.remove('hidden');
  }, 1000);
});

function highlight(id) {
  const el = document.getElementById(id);
  el.style.borderColor = '#ef4444';
  el.style.boxShadow = '0 0 0 3px rgba(239,68,68,.15)';
  el.focus();
  setTimeout(() => { el.style.borderColor = ''; el.style.boxShadow = ''; }, 2500);
}

// === FADE-UP OBSERVER ===
const targets = document.querySelectorAll(
  '.step, .hw-card, .module-card, .maint-item, .price-card, .cc-item, .callout'
);
targets.forEach(el => el.classList.add('fade-up'));

const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    // stagger within parent
    const siblings = Array.from(entry.target.parentElement.children)
      .filter(c => c.classList.contains(entry.target.classList[0]));
    const delay = Math.min(siblings.indexOf(entry.target) * 70, 360);
    setTimeout(() => entry.target.classList.add('in'), delay);
    io.unobserve(entry.target);
  });
}, { threshold: 0.1 });

targets.forEach(el => io.observe(el));
