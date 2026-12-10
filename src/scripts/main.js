const testimonials = [
  {
    name: 'Tabish Khan',
    role: 'Director, Skyline Realty Group',
    quote:
      "Osumare's expertise in real estate marketing is unparalleled. Their strategies helped us navigate competitive property markets while driving remarkable growth.",
    story:
      'Over six months, Osumare redesigned our project landing pages and restructured our hyper-local search campaigns, increasing qualified site-visit bookings by 42% while lowering cost per lead.',
  },
  {
    name: 'Ananya Deshmukh',
    role: 'VP Marketing, Crestline Developers',
    quote:
      'Partnering with Osumare transformed how we launch residential townships. Our inquiry-to-visit conversion rate climbed 31% within the first quarter.',
    story:
      'By pairing targeted buyer personas with mobile-first inquiry flows and video walkthrough ads, Osumare helped us sell out Phase 1 ahead of schedule.',
  },
  {
    name: 'Rohan Kulkarni',
    role: 'Founder, Horizon Estates Pune',
    quote:
      'Their transparent reporting and relentless focus on lead quality set Osumare apart. Every campaign decision is backed by clear conversion data.',
    story:
      'From local SEO dominance to high-intent PPC retargeting, Osumare built a predictable digital pipeline that consistently delivers ready-to-buy property prospects.',
  },
];

// Testimonial carousel
let activeIndex = 0;

const nameEl = document.getElementById('testimonial-name');
const roleEl = document.getElementById('testimonial-role');
const quoteEl = document.getElementById('testimonial-quote');
const playBtn = document.getElementById('testimonial-play');
const prevBtn = document.getElementById('testimonial-prev');
const nextBtn = document.getElementById('testimonial-next');

function renderTestimonial(index) {
  const item = testimonials[index];
  nameEl.textContent = item.name;
  roleEl.textContent = item.role;
  quoteEl.textContent = item.quote;
  playBtn.setAttribute('aria-label', `Play partner story from ${item.name}`);
}

prevBtn?.addEventListener('click', () => {
  activeIndex = (activeIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial(activeIndex);
});

nextBtn?.addEventListener('click', () => {
  activeIndex = (activeIndex + 1) % testimonials.length;
  renderTestimonial(activeIndex);
});

// Partner story modal
const modal = document.getElementById('story-modal');
const modalTitle = document.getElementById('story-modal-title');
const modalBody = document.getElementById('story-modal-body');
const modalClose = document.getElementById('story-modal-close');
let lastFocused = null;

function openModal() {
  const item = testimonials[activeIndex];
  lastFocused = document.activeElement;
  modalTitle.textContent = `${item.name} — ${item.role}`;
  modalBody.textContent = item.story;
  modal.hidden = false;
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
  lastFocused?.focus();
}

playBtn?.addEventListener('click', openModal);
modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

// FAQ accordion (single-open with full keyboard support)
const triggers = Array.from(document.querySelectorAll('.faq-item__trigger'));

triggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

    triggers.forEach((other) => {
      other.setAttribute('aria-expanded', 'false');
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      if (panel) panel.hidden = true;
    });

    if (!isExpanded) {
      trigger.setAttribute('aria-expanded', 'true');
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      if (panel) panel.hidden = false;
    }
  });
});

// Contact form validation
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('contact-status');

const validators = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
  phone: (v) =>
    /^[+\d][\d\s()-]{7,18}$/.test(v.trim())
      ? ''
      : 'Please enter a valid phone number.',
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
      ? ''
      : 'Please enter a valid email address.',
  message: (v) =>
    v.trim().length >= 10
      ? ''
      : 'Please enter a short message (at least 10 characters).',
};

function validateField(input) {
  const error = validators[input.name]?.(input.value) ?? '';
  const errorEl = document.getElementById(`error-${input.name}`);
  input.setAttribute('aria-invalid', String(Boolean(error)));
  if (errorEl) errorEl.textContent = error;
  return !error;
}

form?.querySelectorAll('input, textarea').forEach((field) => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validateField(field);
  });
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = Array.from(form.querySelectorAll('input, textarea'));
  const firstInvalid = fields.find((field) => !validateField(field));

  if (firstInvalid) {
    statusEl.textContent = 'Please fix the highlighted fields above.';
    statusEl.className = 'contact-form__status contact-form__status--error';
    firstInvalid.focus();
    return;
  }

  statusEl.textContent =
    'Thank you! Our real estate marketing team will reach out shortly.';
  statusEl.className = 'contact-form__status contact-form__status--success';
  form.reset();
  fields.forEach((field) => field.setAttribute('aria-invalid', 'false'));
});
