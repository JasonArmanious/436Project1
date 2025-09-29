// ===== UTILITIES =====
const $ = (sel, scope = document) => scope.querySelector(sel);
const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

// ===== THEME TOGGLE =====
const themeToggle = $('#themeToggle');
const root = document.documentElement;

function applyTheme(theme) {
  if (theme === 'light') {
    root.classList.add('light');
    themeToggle.setAttribute('aria-pressed', 'true');
    themeToggle.textContent = '☀️';
  } else {
    root.classList.remove('light');
    themeToggle.setAttribute('aria-pressed', 'false');
    themeToggle.textContent = '🌙';
  }
}

applyTheme(localStorage.getItem('theme') || 'dark');

themeToggle?.addEventListener('click', () => {
  const isLight = root.classList.toggle('light');
  const theme = isLight ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.textContent = isLight ? '☀️' : '🌙';
});

// ===== MOBILE NAV =====
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');
navToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// ===== YEAR FOOTER =====
$('#year').textContent = new Date().getFullYear();

// ===== SKILL BARS ANIMATE ON VIEW =====
const observer = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) {
      $$('.skill__bar', e.target).forEach(bar => {
        const val = bar.getAttribute('data-level') || '0';
        bar.style.setProperty('--val', `${val}%`);
      });
      observer.unobserve(e.target);
    }
  }
}, { threshold: 0.3 });

const skillsSection = $('#skills');
if (skillsSection) observer.observe(skillsSection);

// ===== PROJECT FILTER =====
const chips = $$('.chip');
const cards = $$('.project');

function setActiveChip(target) {
  chips.forEach(c => c.classList.toggle('active', c === target));
  chips.forEach(c => c.setAttribute('aria-pressed', String(c === target)));
}

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    setActiveChip(chip);
    const filter = chip.dataset.filter;
    cards.forEach(card => {
      const tags = (card.dataset.tags || '').split(' ');
      const match = filter === 'all' || tags.includes(filter);
      card.style.display = match ? '' : 'none';
    });
  });
});

// ===== FORM VALIDATION (CLIENT-SIDE) =====
const form = $('#contactForm');
const status = $('#formStatus');

function showError(input, message) {
  const small = input.parentElement.querySelector('.error');
  if (small) small.textContent = message || '';
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name')?.toString().trim() || '';
  const email = data.get('email')?.toString().trim() || '';
  const message = data.get('message')?.toString().trim() || '';

  let valid = true;

  if (!name) { showError(form.elements.name, 'Please enter your name.'); valid = false; }
  else showError(form.elements.name, '');

  if (!email) { showError(form.elements.email, 'Please enter your email.'); valid = false; }
  else if (!validateEmail(email)) { showError(form.elements.email, 'Enter a valid email.'); valid = false; }
  else showError(form.elements.email, '');

  if (!message || message.length < 10) { showError(form.elements.message, 'Please write at least 10 characters.'); valid = false; }
  else showError(form.elements.message, '');

  if (!valid) {
    status.textContent = 'Please fix the errors above.';
    return;
  }

  // Demo success (no backend required)
  status.textContent = 'Thanks! Your message was validated locally (demo only).';
  form.reset();
});

// Smooth scroll (progressive enhancement)
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href') || '';
    if (id.length > 1) {
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
