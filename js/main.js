/* ===========================================================
   Hongfeng Aquatic Products — site scripts
   Contact constants live here: update both values to go live.
   =========================================================== */

const WHATSAPP_NUMBER = '8613431923288'; // country code + number, digits only
const CONTACT_EMAIL   = 'sales@hongfengaquatic.com';

(function () {
  'use strict';

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  /* ---------- Wire every WhatsApp link/footer ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    const msg = el.getAttribute('data-wa') || 'Hello, I would like to enquire about your chilled seafood.';
    el.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('[data-email]').forEach(function (el) {
    el.setAttribute('href', 'mailto:' + CONTACT_EMAIL);
  });

  /* ---------- Scroll reveal ---------- */
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Enquiry form -> WhatsApp deep link ---------- */
  const form = document.getElementById('enquiryForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const get = function (id) {
        const f = document.getElementById(id);
        return f ? f.value.trim() : '';
      };

      const lines = [
        '*Website enquiry — Hongfeng Aquatic Products*',
        '',
        'Name: ' + (get('name') || '-'),
        'Company: ' + (get('company') || '-'),
        'Country: ' + (get('country') || '-'),
        'Email: ' + (get('email') || '-'),
        'WhatsApp: ' + (get('phone') || '-'),
        'Product: ' + (get('product') || '-'),
        'Quantity: ' + (get('quantity') || '-'),
        'Destination port: ' + (get('port') || '-'),
        '',
        'Message:',
        (get('message') || '-')
      ];

      const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');

      const note = document.getElementById('formNote');
      if (note) {
        note.textContent = 'Your enquiry has been prepared in WhatsApp — press send there to reach us. If the window did not open, write to ' + CONTACT_EMAIL + '.';
        note.style.color = '#10707f';
        note.style.fontWeight = '600';
      }
    });
  }

  /* ---------- Highlight current page in nav ---------- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  /* ---------- Footer year ---------- */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
