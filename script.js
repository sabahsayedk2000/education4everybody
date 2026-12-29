/* Education4Everybody — Interactive Controls & WhatsApp Enquiry Flow */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header shadow on scroll
  const header = document.getElementById('siteHeader');
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Program category filter tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const programCards = document.querySelectorAll('.program-card');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';

      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      programCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Pre-select service in contact form when clicking a card CTA
  const serviceSelect = document.getElementById('service');
  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const selected = link.getAttribute('data-service');
      if (serviceSelect && selected) {
        serviceSelect.value = selected;
      }
    });
  });

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answerEl = item.querySelector('.faq-answer');
    if (!questionBtn || !answerEl) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        const otherAns = other.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAns) otherAns.style.maxHeight = '0px';
      });

      if (!isOpen) {
        item.classList.add('open');
        questionBtn.setAttribute('aria-expanded', 'true');
        answerEl.style.maxHeight = answerEl.scrollHeight + 'px';
      }
    });
  });

  // WhatsApp Enquiry Form submission
  const inquiryForm = document.getElementById('inquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = (document.getElementById('fullName')?.value || '').trim();
      const phone = (document.getElementById('phone')?.value || '').trim();
      const service = (document.getElementById('service')?.value || '').trim();
      const message = (document.getElementById('message')?.value || '').trim();

      if (!fullName || !phone || !service) {
        if (formFeedback) {
          formFeedback.textContent = 'Please fill in your Name, Phone Number, and select a Service.';
          formFeedback.className = 'form-feedback error';
        }
        return;
      }

      const lines = [
        'Hello Education4Everybody,',
        `Name: ${fullName}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
      ];
      if (message) {
        lines.push(`Message: ${message}`);
      }
      lines.push('Location: Enquiry via website');

      const waUrl = `https://wa.me/917736650196?text=${encodeURIComponent(lines.join('\n'))}`;

      if (formFeedback) {
        formFeedback.textContent = 'Opening WhatsApp with your enquiry details...';
        formFeedback.className = 'form-feedback success';
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
      inquiryForm.reset();
    });
  }
});
